/** Canvas image processing. Runs in image.worker.ts, or on the page in browsers without OffscreenCanvas. */

export const EXTENSIONS: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

export type Job =
  | { kind: "target"; bytes: number }
  | { kind: "convert"; type: string; quality: number }
  | { kind: "resize"; width: number; height: number };

export type Output = { blob: Blob; width: number; height: number; thumb: string; unchanged: boolean };

type AnyCanvas = OffscreenCanvas | HTMLCanvasElement;
type Source = ImageBitmap | AnyCanvas;

function createCanvas(width: number, height: number): AnyCanvas {
  if (typeof OffscreenCanvas !== "undefined") return new OffscreenCanvas(width, height);
  return Object.assign(document.createElement("canvas"), { width, height });
}

/** Null when the browser cannot encode the canvas, usually because it is too large. */
async function encode(canvas: AnyCanvas, type: string, quality?: number): Promise<Blob | null> {
  try {
    if ("convertToBlob" in canvas) return await canvas.convertToBlob({ type, quality });
    return await new Promise((resolve) => canvas.toBlob(resolve, type, quality));
  } catch {
    return null;
  }
}

/** Frees the pixels now. Waiting for garbage collection can exhaust memory on large photos. */
function release(canvas: AnyCanvas) {
  canvas.width = canvas.height = 0;
}

function draw(original: Source, width: number, height: number, type: string): AnyCanvas {
  let source = original;
  // Halve repeatedly first: one big jump looks jagged in some browsers.
  while (source.width / 2 > width && source.height / 2 > height) {
    const half = createCanvas(Math.ceil(source.width / 2), Math.ceil(source.height / 2));
    paint(half, source);
    if (source !== original) release(source as AnyCanvas);
    source = half;
  }
  const canvas = createCanvas(width, height);
  paint(canvas, source, type === "image/jpeg"); // JPG has no transparency, so use white instead of black
  if (source !== original) release(source as AnyCanvas);
  return canvas;
}

function paint(canvas: AnyCanvas, source: CanvasImageSource, white = false) {
  // Every result is read back for encoding, so stay on the CPU and skip extra copies on the GPU.
  const ctx = canvas.getContext("2d", { willReadFrequently: true }) as CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D | null;
  if (!ctx) throw new Error("This image is too large for your browser to process.");
  if (white) {
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
}

const LOW = 0.5;
const HIGH = 0.95;

/** Largest JPG that fits: shrink until the lowest acceptable quality fits, then raise quality again. */
async function fitToSize(source: Source, bytes: number) {
  const type = "image/jpeg";
  let scale = 1;

  for (let attempt = 0; attempt < 12; attempt++) {
    const width = Math.max(1, Math.round(source.width * scale));
    const height = Math.max(1, Math.round(source.height * scale));
    const canvas = draw(source, width, height, type);
    let best = await encode(canvas, type, LOW);
    if (best && best.size <= bytes) {
      let low = LOW;
      let high = HIGH;
      for (let i = 0; i < 6; i++) {
        const quality = i === 0 ? HIGH : (low + high) / 2;
        const blob = await encode(canvas, type, quality);
        if (blob && blob.size <= bytes) {
          best = blob;
          low = quality;
          if (i === 0) break;
        } else {
          high = quality;
        }
      }
      release(canvas);
      return { blob: best, width, height };
    }
    release(canvas);
    scale *= best ? Math.min(0.9, Math.sqrt(bytes / best.size) * 0.97) : 0.7;
  }
  throw new Error("Could not reach this size. Try a larger target.");
}

async function thumbnail(source: Source) {
  const scale = Math.min(1, 112 / Math.max(source.width, source.height));
  const size = (n: number) => Math.max(1, Math.round(n * scale));
  const canvas = draw(source, size(source.width), size(source.height), "image/jpeg");
  const blob = await encode(canvas, "image/jpeg", 0.7);
  if (!blob) return "";
  return `data:image/jpeg;base64,${btoa(String.fromCharCode(...new Uint8Array(await blob.arrayBuffer())))}`;
}

export async function processImage(file: Blob, job: Job): Promise<Output> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    throw new Error("This file could not be opened. It may be damaged or too large.");
  }

  try {
    const original = { width: bitmap.width, height: bitmap.height };

    if (job.kind === "target") {
      if (file.size <= job.bytes) return { blob: file, ...original, thumb: await thumbnail(bitmap), unchanged: true };
      // More pixels than this will not fit anyway, so shrink once and drop the full-size original.
      const scale = Math.sqrt(Math.max(2_000_000, job.bytes * 50) / (bitmap.width * bitmap.height));
      const side = (n: number) => Math.max(1, Math.round(n * scale));
      const source = scale < 1 ? draw(bitmap, side(bitmap.width), side(bitmap.height), "image/jpeg") : bitmap;
      if (source !== bitmap) bitmap.close();
      return { ...(await fitToSize(source, job.bytes)), thumb: await thumbnail(source), unchanged: false };
    }

    const { width, height } = job.kind === "resize" ? job : original;
    const type = job.kind === "convert" ? job.type : file.type;
    const canvas = draw(bitmap, width, height, type);
    const blob = await encode(canvas, type, job.kind === "convert" ? job.quality : 0.92);
    const thumb = await thumbnail(canvas);
    release(canvas);
    if (!blob) throw new Error("This image is too large for your browser to process.");
    // Browsers that cannot write a format return PNG instead. Resizing accepts that, converting must not.
    if (job.kind === "convert" && blob.type !== type) {
      throw new Error("Your browser cannot save WebP images. Choose JPG or PNG.");
    }
    return { blob, width, height, thumb, unchanged: false };
  } finally {
    bitmap.close();
  }
}
