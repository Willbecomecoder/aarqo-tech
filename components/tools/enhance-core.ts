/** Photo adjustments with Canvas only. Runs in enhance.worker.ts, or on the page in browsers without OffscreenCanvas. */

export type Settings = {
  /** Fits brightness and contrast to each photo, on top of the sliders. */
  auto: boolean;
  brightness: number; // -100 to 100
  contrast: number; // -100 to 100
  saturation: number; // -100 to 100
  sharpness: number; // 0 to 100
  noise: number; // 0 to 100
};

export type PreviewRequest = { kind: "preview"; key: number; file: Blob; settings: Settings };
export type ExportRequest = {
  kind: "export";
  file: Blob;
  settings: Settings;
  scale: number;
  type: string;
  quality: number;
};
export type Preview = { before: ImageBitmap; after: ImageBitmap; width: number; height: number };
export type Exported = { blob: Blob; width: number; height: number };

const PREVIEW_SIDE = 1200;
export const MAX_SIDE = 16384;
export const MAX_PIXELS = 64_000_000;

type AnyCanvas = OffscreenCanvas | HTMLCanvasElement;
type Context = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;

const TOO_LARGE = "This photo is too large for your browser at this size. Try a smaller enlargement.";

function createCanvas(width: number, height: number): [AnyCanvas, Context] {
  const canvas =
    typeof OffscreenCanvas !== "undefined"
      ? new OffscreenCanvas(width, height)
      : Object.assign(document.createElement("canvas"), { width, height });
  const ctx = canvas.getContext("2d", { willReadFrequently: true }) as Context | null;
  if (!ctx) throw new Error(TOO_LARGE);
  ctx.imageSmoothingQuality = "high";
  return [canvas, ctx];
}

/** Frees the pixels now. Waiting for garbage collection can exhaust memory on large photos. */
function release(canvas: AnyCanvas) {
  canvas.width = canvas.height = 0;
}

async function open(file: Blob) {
  try {
    return await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    throw new Error("This file could not be opened. It may be damaged or too large.");
  }
}

function shrink(bitmap: ImageBitmap): AnyCanvas {
  const scale = Math.min(1, PREVIEW_SIDE / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));
  let source: ImageBitmap | AnyCanvas = bitmap;
  // Halve repeatedly first: one big jump looks jagged in some browsers.
  for (;;) {
    const last = source.width / 2 <= width || source.height / 2 <= height;
    const [w, h]: [number, number] = last
      ? [width, height]
      : [Math.ceil(source.width / 2), Math.ceil(source.height / 2)];
    const [canvas, ctx] = createCanvas(w, h);
    ctx.drawImage(source, 0, 0, w, h);
    if (source !== bitmap) release(source as AnyCanvas);
    if (last) return canvas;
    source = canvas;
  }
}

/* ---------- tone ---------- */

type Levels = { low: number; high: number; gamma: number };

/** Finds the darkest and brightest tones in use, with limits so that night or foggy photos keep their mood. */
function findLevels(sample: AnyCanvas): Levels {
  const { data } = (sample.getContext("2d") as Context).getImageData(0, 0, sample.width, sample.height);
  const counts = new Uint32Array(256);
  let total = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 128) continue;
    counts[Math.round(0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2])]++;
    total++;
  }
  if (!total) return { low: 0, high: 255, gamma: 1 };
  const at = (share: number) => {
    let seen = 0;
    for (let v = 0; v < 256; v++) if ((seen += counts[v]) >= total * share) return v;
    return 255;
  };
  const low = Math.min(at(0.005), 50);
  const high = Math.max(at(0.995), 170);
  const middle = Math.min(0.95, Math.max(0.05, (at(0.5) - low) / (high - low)));
  // Moves the middle tone part of the way towards mid-grey.
  const gamma = Math.min(1.15, Math.max(0.75, Math.log(0.47) / Math.log(middle)));
  return { low, high, gamma };
}

function toneTable(settings: Settings, { low, high, gamma }: Levels) {
  const power = gamma * 2 ** (-settings.brightness / 100);
  const contrast = 1 + (settings.contrast / 100) * (settings.contrast > 0 ? 1 : 0.7);
  return Float32Array.from({ length: 256 }, (_, v) => {
    const level = Math.min(1, Math.max(0, (v - low) / (high - low))) ** power;
    return ((level - 0.5) * contrast + 0.5) * 255;
  });
}

/* ---------- detail ---------- */

/** One box blur pass over the colour channels. `step` moves along a line, `lineStep` moves to the next line. */
function blurLines(
  from: Uint8ClampedArray,
  to: Uint8ClampedArray,
  lines: number,
  length: number,
  step: number,
  lineStep: number,
  radius: number,
) {
  const size = radius * 2 + 1;
  const end = length - 1;
  for (let line = 0; line < lines; line++) {
    for (let channel = 0; channel < 3; channel++) {
      const start = line * lineStep + channel;
      let sum = 0;
      for (let k = -radius; k <= radius; k++) sum += from[start + Math.min(end, Math.max(0, k)) * step];
      for (let i = 0; i < length; i++) {
        to[start + i * step] = sum / size;
        sum += from[start + Math.min(end, i + radius + 1) * step] - from[start + Math.max(0, i - radius) * step];
      }
    }
  }
}

function adjust(image: ImageData, settings: Settings, tone: Float32Array, radius: number) {
  const { data, width, height } = image;
  const sharpen = 1 + (settings.sharpness / 100) * 1.5;
  const smooth = (settings.noise / 100) * 0.9;
  const threshold = 4 + settings.noise * 0.16;
  const saturation = 1 + settings.saturation / 100;

  let blurred: Uint8ClampedArray | null = null;
  if (settings.sharpness || settings.noise) {
    // Two passes in each direction come close to a Gaussian blur.
    const temp = new Uint8ClampedArray(data.length);
    blurred = new Uint8ClampedArray(data.length);
    blurLines(data, temp, height, width, 4, width * 4, radius);
    blurLines(temp, blurred, height, width, 4, width * 4, radius);
    blurLines(blurred, temp, width, height, width * 4, 4, radius);
    blurLines(temp, blurred, width, height, width * 4, 4, radius);
  }

  const rgb = [0, 0, 0];
  for (let i = 0; i < data.length; i += 4) {
    for (let c = 0; c < 3; c++) {
      let value = data[i + c];
      if (blurred) {
        // Detail is what the blur removed. Faint detail is mostly noise, and the rest gets stronger (unsharp mask).
        const base = blurred[i + c];
        const detail = value - base;
        const size = Math.abs(detail);
        const keep = size < threshold ? 1 - smooth * (1 - size / threshold) : 1;
        value = Math.min(255, Math.max(0, Math.round(base + detail * keep * sharpen)));
      }
      rgb[c] = tone[value];
    }
    const grey = 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
    data[i] = grey + (rgb[0] - grey) * saturation;
    data[i + 1] = grey + (rgb[1] - grey) * saturation;
    data[i + 2] = grey + (rgb[2] - grey) * saturation;
  }
}

/** Works in horizontal strips, so a large photo never needs several full-size copies in memory. */
async function render(source: ImageBitmap | AnyCanvas, settings: Settings, levels: Levels): Promise<AnyCanvas> {
  const { width, height } = source;
  const [canvas, ctx] = createCanvas(width, height);
  const changed = settings.auto || Object.values(settings).some((value) => typeof value === "number" && value !== 0);
  if (!changed) {
    ctx.drawImage(source, 0, 0);
    return canvas;
  }

  const tone = toneTable(settings, levels);
  // The radius grows with the photo, so the full-size result matches the preview.
  const radius = Math.max(1, Math.round(Math.max(width, height) / PREVIEW_SIDE));
  const pad = radius * 2;
  const rows = 512;
  const [strip, stripCtx] = createCanvas(width, Math.min(height, rows + pad * 2));
  for (let y = 0; y < height; y += rows) {
    const top = Math.max(0, y - pad);
    const used = Math.min(height, y + rows + pad) - top;
    stripCtx.clearRect(0, 0, strip.width, strip.height);
    stripCtx.drawImage(source, 0, top, width, used, 0, 0, width, used);
    const image = stripCtx.getImageData(0, 0, width, used);
    adjust(image, settings, tone, radius);
    ctx.putImageData(image, 0, top, 0, y - top, width, Math.min(rows, height - y));
    // Without a worker, let the page respond between strips.
    if (typeof document !== "undefined") await new Promise((resolve) => setTimeout(resolve));
  }
  release(strip);
  return canvas;
}

/* ---------- requests ---------- */

const noLevels: Levels = { low: 0, high: 255, gamma: 1 };

let cached: { key: number; canvas: AnyCanvas; levels: Levels; width: number; height: number } | null = null;

async function preview({ key, file, settings }: PreviewRequest): Promise<Preview> {
  if (cached?.key !== key) {
    const bitmap = await open(file);
    const canvas = shrink(bitmap);
    if (cached) release(cached.canvas);
    cached = { key, canvas, levels: findLevels(canvas), width: bitmap.width, height: bitmap.height };
    bitmap.close();
  }
  const { canvas, levels, width, height } = cached;
  const result = await render(canvas, settings, settings.auto ? levels : noLevels);
  const [before, after] = await Promise.all([createImageBitmap(canvas), createImageBitmap(result)]);
  release(result);
  return { before, after, width, height };
}

async function exportPhoto({ file, settings, scale, type, quality }: ExportRequest): Promise<Exported> {
  const bitmap = await open(file);
  try {
    const width = bitmap.width * scale;
    const height = bitmap.height * scale;
    if (scale > 1 && (Math.max(width, height) > MAX_SIDE || width * height > MAX_PIXELS)) throw new Error(TOO_LARGE);

    let levels = noLevels;
    if (settings.auto) {
      const sample = shrink(bitmap);
      levels = findLevels(sample);
      release(sample);
    }
    let canvas = await render(bitmap, settings, levels);
    if (scale > 1) {
      const [larger, ctx] = createCanvas(width, height);
      ctx.drawImage(canvas, 0, 0, width, height);
      release(canvas);
      canvas = larger;
    }
    if (type === "image/jpeg") {
      // JPG has no transparency, so put white behind the photo instead of black.
      const ctx = canvas.getContext("2d") as Context;
      ctx.globalCompositeOperation = "destination-over";
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, width, height);
    }

    const blob = await ("convertToBlob" in canvas
      ? canvas.convertToBlob({ type, quality }).catch(() => null)
      : new Promise<Blob | null>((resolve) => (canvas as HTMLCanvasElement).toBlob(resolve, type, quality)));
    release(canvas);
    if (!blob) throw new Error(TOO_LARGE);
    if (blob.type !== type) throw new Error("Your browser cannot save WebP images. Choose JPG or PNG.");
    return { blob, width, height };
  } finally {
    bitmap.close();
  }
}

export function handle(request: PreviewRequest): Promise<Preview>;
export function handle(request: ExportRequest): Promise<Exported>;
export function handle(request: PreviewRequest | ExportRequest): Promise<Preview | Exported>;
export function handle(request: PreviewRequest | ExportRequest) {
  return request.kind === "preview" ? preview(request) : exportPhoto(request);
}
