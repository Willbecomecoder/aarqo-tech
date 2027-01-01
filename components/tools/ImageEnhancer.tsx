"use client";

import { useEffect, useId, useRef, useState, type RefObject } from "react";
import {
  MAX_PIXELS,
  MAX_SIDE,
  type Exported,
  type ExportRequest,
  type Preview,
  type PreviewRequest,
  type Settings,
} from "./enhance-core";
import { EXTENSIONS } from "./image-core";
import { DropZone, secondaryButton } from "./image-ui";
import { ActionButton, ErrorText, baseName, download, useTask } from "./pdf-ui";
import { Choice, Panel } from "./ui";
import { createZip } from "./zip";

/* ---------- running off the main thread ---------- */

/** Handles one request at a time. `stop` cancels it. */
function createClient() {
  let worker: Worker | null = null;
  let cancel: (() => void) | null = null;

  function stop() {
    worker?.terminate();
    worker = null;
    cancel?.();
    cancel = null;
  }

  async function run(request: PreviewRequest): Promise<Preview>;
  async function run(request: ExportRequest): Promise<Exported>;
  async function run(request: PreviewRequest | ExportRequest): Promise<Preview | Exported> {
    if (typeof OffscreenCanvas === "undefined" || !("convertToBlob" in OffscreenCanvas.prototype)) {
      return (await import("./enhance-core")).handle(request);
    }
    const active = (worker ??= new Worker(new URL("./enhance.worker.ts", import.meta.url), { type: "module" }));
    return new Promise((resolve, reject) => {
      cancel = () => reject(new Error("Cancelled."));
      active.onmessage = ({ data }: MessageEvent<{ result?: Preview | Exported; error?: string }>) =>
        data.result ? resolve(data.result) : reject(new Error(data.error));
      active.onerror = () => {
        reject(new Error("Your browser ran out of memory on this photo."));
        stop(); // the next request gets a fresh worker
      };
      active.postMessage(request);
    });
  }
  return { run, stop };
}

/* ---------- small UI parts ---------- */

function Slider({
  label,
  value,
  min,
  onChange,
}: {
  label: string;
  value: number;
  min: -100 | 0;
  onChange: (value: number) => void;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="flex justify-between text-xs font-mono font-bold text-muted uppercase mb-1">
        <span>{label}</span>
        <span className="text-accent">{value > 0 && min < 0 ? `+${value}` : value}</span>
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={100}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-8 accent-primary cursor-pointer"
      />
    </div>
  );
}

type CanvasRef = RefObject<HTMLCanvasElement | null>;

function Compare({ before, after, size }: { before: CanvasRef; after: CanvasRef; size: { width: number; height: number } | null }) {
  const [position, setPosition] = useState(50);
  const ratio = size ? size.width / size.height : 4 / 3;
  const label =
    "absolute top-3 px-3 py-1 rounded-full bg-bg/80 text-xs font-extrabold uppercase tracking-widest text-text pointer-events-none";

  return (
    <div
      style={{ aspectRatio: ratio, maxWidth: `calc(70vh * ${ratio})` }}
      className="relative w-full mx-auto rounded-2xl overflow-hidden bg-text/5 border border-border has-focus-visible:ring-2 has-focus-visible:ring-primary"
    >
      <canvas ref={after} className="absolute inset-0 w-full h-full" />
      <canvas
        ref={before}
        className="absolute inset-0 w-full h-full"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      />
      {size ? (
        <>
          <span className={`${label} left-3`}>Before</span>
          <span className={`${label} right-3`}>After</span>
          <span
            aria-hidden="true"
            className="absolute inset-y-0 w-0.5 -ml-px bg-white pointer-events-none"
            style={{ left: `${position}%` }}
          >
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-bg font-black flex items-center justify-center shadow-2xl">
              ↔
            </span>
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={position}
            onChange={(e) => setPosition(Number(e.target.value))}
            aria-label="Compare before and after"
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize touch-pan-y"
          />
        </>
      ) : (
        <p role="status" className="absolute inset-0 flex items-center justify-center text-sm text-muted">
          Opening photo…
        </p>
      )}
    </div>
  );
}

function paint(ref: CanvasRef, bitmap: ImageBitmap) {
  const canvas = ref.current;
  if (canvas) {
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    canvas.getContext("2d")?.drawImage(bitmap, 0, 0);
  }
  bitmap.close();
}

/* ---------- the tool ---------- */

const neutral: Settings = { auto: false, brightness: 0, contrast: 0, saturation: 0, sharpness: 0, noise: 0 };
const autoSettings: Settings = { ...neutral, auto: true, saturation: 10, sharpness: 35 };

type Photo = { id: number; file: File };
let nextId = 0;

export default function ImageEnhancer() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [selectedId, setSelectedId] = useState(-1);
  const [settings, setSettings] = useState(neutral);
  const [scale, setScale] = useState<"1" | "2" | "3">("1");
  const [type, setType] = useState<"image/jpeg" | "image/png" | "image/webp">("image/jpeg");
  const [shown, setShown] = useState<{ key: number; width: number; height: number; error?: string } | null>(null);
  const [failed, setFailed] = useState<string[]>([]);
  const task = useTask();

  const before = useRef<HTMLCanvasElement>(null);
  const after = useRef<HTMLCanvasElement>(null);
  const [previewer] = useState(createClient);
  const [exporter] = useState(createClient);
  const wanted = useRef<PreviewRequest | null>(null);
  const running = useRef(false);

  const selected = photos.find((photo) => photo.id === selectedId) ?? photos[0];
  const current = shown?.key === selected?.id ? shown : null;

  useEffect(
    () => () => {
      previewer.stop();
      exporter.stop();
    },
    [previewer, exporter],
  );

  useEffect(() => {
    if (!selected) return;
    wanted.current = { kind: "preview", key: selected.id, file: selected.file, settings };
    if (running.current) return;

    // Only the newest request matters, so positions the slider has already passed are skipped.
    async function drain() {
      running.current = true;
      while (wanted.current) {
        const request = wanted.current;
        wanted.current = null;
        try {
          const result = await previewer.run(request);
          paint(before, result.before);
          paint(after, result.after);
          setShown({ key: request.key, width: result.width, height: result.height });
        } catch (e) {
          setShown({ key: request.key, width: 0, height: 0, error: (e as Error).message });
        }
      }
      running.current = false;
    }
    void drain();
  }, [selected, settings, previewer]);

  const set = (key: Exclude<keyof Settings, "auto">) => (value: number) =>
    setSettings((all) => ({ ...all, [key]: value }));

  const outWidth = (current?.width ?? 0) * Number(scale);
  const outHeight = (current?.height ?? 0) * Number(scale);
  const tooLarge =
    scale !== "1" && (Math.max(outWidth, outHeight) > MAX_SIDE || outWidth * outHeight > MAX_PIXELS);

  async function process(file: File) {
    const { blob } = await exporter.run({ kind: "export", file, settings, scale: Number(scale), type, quality: 0.92 });
    return { name: `${baseName(file)}-enhanced.${EXTENSIONS[type]}`, blob };
  }

  const saveOne = () =>
    task.run("Processing…", async () => {
      setFailed([]);
      const { name, blob } = await process(selected.file);
      download(blob, name);
    });

  const saveAll = () =>
    task.run("Processing…", async (progress) => {
      setFailed([]);
      const files: { name: string; blob: Blob }[] = [];
      for (const [i, { file }] of photos.entries()) {
        progress(`Processing ${i + 1} of ${photos.length}…`);
        try {
          files.push(await process(file));
        } catch (e) {
          if ((e as Error).message === "Cancelled.") throw e;
          setFailed((all) => [...all, `${file.name}: ${(e as Error).message}`]);
        }
      }
      if (!files.length) return;
      progress("Preparing ZIP…");
      download(await createZip(files), "enhanced-photos.zip");
    });

  return (
    <Panel>
      <DropZone
        multiple
        onFiles={(files) => !task.busy && setPhotos((all) => [...all, ...files.map((file) => ({ id: nextId++, file }))])}
      />

      {selected && (
        <>
          {photos.length > 1 && (
            <p className="text-sm font-bold text-muted">{photos.length} photos. Tap one to preview it.</p>
          )}
          <ul className="flex flex-wrap gap-2">
            {photos.map(({ id, file }) => (
              <li
                key={id}
                className={`flex items-center max-w-full rounded-xl border ${
                  id === selected.id ? "bg-primary/10 border-primary" : "bg-text/5 border-border"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedId(id)}
                  aria-pressed={id === selected.id}
                  title={file.name}
                  className="min-w-0 max-w-56 px-4 py-3 text-sm font-bold text-text truncate cursor-pointer"
                >
                  {file.name}
                </button>
                <button
                  type="button"
                  onClick={() => setPhotos((all) => all.filter((photo) => photo.id !== id))}
                  disabled={!!task.busy}
                  aria-label={`Remove ${file.name}`}
                  className="px-3 py-3 text-muted hover:text-primary font-bold cursor-pointer disabled:opacity-40"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>

          {current?.error ? (
            <ErrorText>
              {selected.file.name}: {current.error}
            </ErrorText>
          ) : null}
          <div className={current?.error ? "hidden" : "space-y-3"}>
            <Compare before={before} after={after} size={current} />
            <p className="text-xs text-muted text-center">
              Drag to compare. The preview is reduced in size, and your download uses the full photo.
            </p>
          </div>
        </>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setSettings(autoSettings)}
          aria-pressed={settings.auto}
          className={`${secondaryButton} aria-pressed:border-primary aria-pressed:text-accent aria-pressed:bg-primary/10`}
        >
          Auto enhance
        </button>
        <button type="button" onClick={() => setSettings(neutral)} className={secondaryButton}>
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
        <Slider label="Brightness" min={-100} value={settings.brightness} onChange={set("brightness")} />
        <Slider label="Contrast" min={-100} value={settings.contrast} onChange={set("contrast")} />
        <Slider label="Saturation" min={-100} value={settings.saturation} onChange={set("saturation")} />
        <Slider label="Sharpness" min={0} value={settings.sharpness} onChange={set("sharpness")} />
        <Slider label="Noise reduction" min={0} value={settings.noise} onChange={set("noise")} />
      </div>
      {photos.length > 1 && (
        <p className="text-xs text-muted">
          These settings apply to every photo. Auto enhance measures each photo separately.
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
        <div>
          <Choice
            legend="Enlarge"
            options={[
              ["1", "1x"],
              ["2", "2x"],
              ["3", "3x"],
            ]}
            value={scale}
            onChange={setScale}
          />
          <p className={`mt-2 text-xs ${tooLarge ? "text-red-400" : "text-muted"}`}>
            {tooLarge
              ? "This photo is too large to enlarge that much."
              : `Makes the photo bigger with smooth edges. It does not add real detail.${
                  current?.width ? ` Saved size: ${outWidth} × ${outHeight} px.` : ""
                }`}
          </p>
        </div>
        <Choice
          legend="Save as"
          options={[
            ["image/jpeg", "JPG"],
            ["image/png", "PNG"],
            ["image/webp", "WebP"],
          ]}
          value={type}
          onChange={setType}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <ActionButton
          busy={task.busy}
          disabled={!selected || tooLarge || !!current?.error}
          onClick={saveOne}
        >
          Download photo
        </ActionButton>
        {photos.length > 1 && !task.busy && (
          <button type="button" onClick={saveAll} className={secondaryButton}>
            Download all {photos.length} (ZIP)
          </button>
        )}
        {task.busy && (
          <button type="button" onClick={exporter.stop} className={secondaryButton}>
            Cancel
          </button>
        )}
      </div>
      <ErrorText>{task.error}</ErrorText>
      {failed.map((message) => (
        <ErrorText key={message}>{message}</ErrorText>
      ))}
    </Panel>
  );
}
