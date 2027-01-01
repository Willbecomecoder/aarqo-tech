"use client";

import { useEffect, useId, useRef, useState, type DragEvent } from "react";
import { EXTENSIONS, type Job, type Output } from "./image-core";
import { createZip } from "./zip";

export const formatSize = (bytes: number) =>
  bytes < 1e6 ? `${(bytes / 1000).toFixed(bytes < 1e5 ? 1 : 0)} KB` : `${(bytes / 1e6).toFixed(2)} MB`;

/* ---------- running jobs off the main thread ---------- */

function createProcessor() {
  let worker: Worker | null = null;
  let cancel: (() => void) | null = null;

  function stop() {
    worker?.terminate();
    worker = null;
    cancel?.();
    cancel = null;
  }

  async function run(file: File, job: Job): Promise<Output> {
    if (typeof OffscreenCanvas === "undefined" || !("convertToBlob" in OffscreenCanvas.prototype)) {
      return (await import("./image-core")).processImage(file, job);
    }
    const active = (worker ??= new Worker(new URL("./image.worker.ts", import.meta.url), { type: "module" }));
    return new Promise((resolve, reject) => {
      cancel = () => reject(new Error("Cancelled"));
      active.onmessage = ({ data }: MessageEvent<{ output?: Output; error?: string }>) =>
        data.output ? resolve(data.output) : reject(new Error(data.error));
      active.onerror = () => {
        reject(new Error("Your browser ran out of memory on this image."));
        stop(); // the next image gets a fresh worker
      };
      active.postMessage({ file, job });
    });
  }
  return { run, stop };
}

export type Item = {
  id: number;
  file: File;
  status: "idle" | "working" | "done" | "error";
  result?: Output & { name: string };
  error?: string;
};

let nextId = 0;

export function useImageBatch() {
  const [items, setItems] = useState<Item[]>([]);
  const [busy, setBusy] = useState(false);
  const [processor] = useState(createProcessor);
  const runId = useRef(0);

  useEffect(
    () => () => {
      runId.current++;
      processor.stop();
    },
    [processor],
  );

  const patch = (id: number, change: Partial<Item>) =>
    setItems((all) => all.map((item) => (item.id === id ? { ...item, ...change } : item)));

  function cancel() {
    runId.current++;
    processor.stop();
    setBusy(false);
    setItems((all) => all.map((item) => (item.status === "working" ? { ...item, status: "idle" } : item)));
  }

  return {
    items,
    busy,
    cancel,
    add: (files: File[]) =>
      setItems((all) => [...all, ...files.map((file): Item => ({ id: nextId++, file, status: "idle" }))]),
    replace: (file: File) => {
      cancel();
      setItems([{ id: nextId++, file, status: "idle" }]);
    },
    remove: (id: number) => setItems((all) => all.filter((item) => item.id !== id)),
    clear: () => {
      cancel();
      setItems([]);
    },
    /** Drops results that no longer match the chosen settings. */
    reset: () => {
      cancel();
      setItems((all) => all.map(({ id, file }) => ({ id, file, status: "idle" })));
    },
    /** One image at a time, so a large batch does not fill the memory. */
    run: async (job: Job, suffix: string) => {
      const current = ++runId.current;
      setBusy(true);
      for (const { id, file, status } of items) {
        if (status !== "idle") continue;
        patch(id, { status: "working" });
        try {
          const output = await processor.run(file, job);
          if (runId.current !== current) return;
          const base = file.name.replace(/\.[^.]+$/, "");
          const name = output.unchanged ? file.name : `${base}${suffix}.${EXTENSIONS[output.blob.type]}`;
          patch(id, { status: "done", result: { ...output, name } });
        } catch (error) {
          if (runId.current !== current) return;
          patch(id, { status: "error", error: (error as Error).message });
        }
      }
      setBusy(false);
    },
  };
}

/* ---------- UI ---------- */

export const primaryButton =
  "w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-primary to-accent text-bg font-extrabold text-xs sm:text-sm tracking-wider uppercase shadow-glow hover:shadow-glow-lg transition-all duration-300 cursor-pointer disabled:opacity-40 disabled:pointer-events-none";
export const secondaryButton =
  "max-sm:min-h-11 px-5 py-2.5 rounded-full border border-muted/60 hover:border-primary text-text hover:text-primary font-extrabold text-xs tracking-wider uppercase transition-colors cursor-pointer disabled:opacity-40 disabled:pointer-events-none";

export function DropZone({ multiple, onFiles }: { multiple?: boolean; onFiles: (files: File[]) => void }) {
  const id = useId();
  const [over, setOver] = useState(false);
  const [error, setError] = useState("");

  function accept(list: FileList | null) {
    const files = [...(list ?? [])];
    if (!files.length) return;
    const valid = files.filter((file) => file.type in EXTENSIONS);
    const skipped = files.filter((file) => !(file.type in EXTENSIONS)).map((file) => file.name);
    setError(skipped.length ? `Skipped ${skipped.join(", ")}. Only JPG, PNG and WebP images work here.` : "");
    if (valid.length) onFiles(multiple ? valid : valid.slice(0, 1));
  }

  const drag = (active: boolean) => (e: DragEvent) => {
    e.preventDefault();
    setOver(active);
  };

  return (
    <div className="space-y-3">
      <label
        htmlFor={id}
        onDragOver={drag(true)}
        onDragLeave={drag(false)}
        onDrop={(e) => {
          drag(false)(e);
          accept(e.dataTransfer.files);
        }}
        className={`block rounded-2xl border-2 border-dashed px-5 py-10 text-center cursor-pointer transition-colors hover:border-primary has-focus-visible:border-primary has-focus-visible:ring-2 has-focus-visible:ring-primary ${
          over ? "border-primary bg-primary/10" : "border-muted/60 bg-text/5"
        }`}
      >
        <input
          id={id}
          type="file"
          accept={Object.keys(EXTENSIONS).join(",")}
          multiple={multiple}
          onChange={(e) => {
            accept(e.target.files);
            e.target.value = ""; // allow choosing the same file again
          }}
          className="sr-only"
        />
        <span className="block text-base font-black text-text">
          {multiple ? "Choose images or drop them here" : "Choose an image or drop it here"}
        </span>
        <span className="block mt-2 text-sm text-muted">JPG, PNG or WebP</span>
      </label>
      {error && (
        <p role="alert" className="text-xs font-medium text-red-400 wrap-anywhere">
          {error}
        </p>
      )}
      <p className="text-xs font-medium text-muted text-center">
        Your files never leave your browser. All the work happens on your device.
      </p>
    </div>
  );
}

function save(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  Object.assign(document.createElement("a"), { href: url, download: name }).click();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

function change(before: number, after: number) {
  const percent = Math.round((1 - after / before) * 100);
  if (percent === 0) return "same size";
  return percent > 0 ? `${percent}% smaller` : `${-percent}% larger`;
}

export function ImageList({ batch, zipName }: { batch: ReturnType<typeof useImageBatch>; zipName: string }) {
  const [zipping, setZipping] = useState(false);
  const { items, busy } = batch;
  if (!items.length) return null;

  const results = items.flatMap((item) => (item.result ? [item.result] : []));
  const failed = items.filter((item) => item.status === "error").length;

  async function downloadAll() {
    setZipping(true);
    try {
      save(await createZip(results), zipName);
    } finally {
      setZipping(false);
    }
  }

  return (
    <div className="border-t border-border pt-6 space-y-4">
      <p aria-live="polite" className="text-sm font-bold text-muted">
        {results.length || failed
          ? `${results.length} of ${items.length} done${failed ? `, ${failed} failed` : ""}`
          : `${items.length} image${items.length === 1 ? "" : "s"} added`}
      </p>
      <ul className="space-y-3">
        {items.map(({ id, file, status, result, error }) => (
          <li key={id} className="flex flex-wrap items-center gap-4 rounded-2xl bg-text/5 border border-border p-4">
            {result?.thumb && (
              // eslint-disable-next-line @next/next/no-img-element -- local data URL, nothing to optimise
              <img src={result.thumb} alt="" className="w-14 h-14 rounded-lg object-cover shrink-0" />
            )}
            <div className="flex-1 basis-40 min-w-0 text-sm">
              <p className="font-bold text-text truncate" title={file.name}>
                {file.name}
              </p>
              {result ? (
                <>
                  <p className="text-muted">
                    {formatSize(file.size)} → <strong className="text-accent">{formatSize(result.blob.size)}</strong>{" "}
                    ({result.unchanged ? "already small enough" : change(file.size, result.blob.size)})
                  </p>
                  <p className="text-xs text-muted">
                    {result.width} × {result.height} px, {EXTENSIONS[result.blob.type].toUpperCase()}
                  </p>
                </>
              ) : (
                <p className={status === "error" ? "text-red-400" : "text-muted"}>
                  {status === "error" ? error : status === "working" ? "Working…" : formatSize(file.size)}
                </p>
              )}
            </div>
            {result && (
              <button
                type="button"
                onClick={() => save(result.blob, result.name)}
                aria-label={`Download ${result.name}`}
                className={secondaryButton}
              >
                Download
              </button>
            )}
            <button
              type="button"
              onClick={() => batch.remove(id)}
              disabled={busy}
              aria-label={`Remove ${file.name}`}
              className="max-sm:min-h-11 p-2 text-xs font-bold text-muted hover:text-primary underline underline-offset-4 cursor-pointer disabled:opacity-40"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-3">
        {results.length > 1 && (
          <button type="button" onClick={downloadAll} disabled={busy || zipping} className={secondaryButton}>
            {zipping ? "Preparing ZIP…" : "Download all (ZIP)"}
          </button>
        )}
        <button type="button" onClick={busy ? batch.cancel : batch.clear} className={secondaryButton}>
          {busy ? "Cancel" : "Clear all"}
        </button>
      </div>
    </div>
  );
}

export function RunButton({
  batch,
  verb,
  disabled,
  onRun,
}: {
  batch: ReturnType<typeof useImageBatch>;
  verb: string;
  disabled?: boolean;
  onRun: () => void;
}) {
  const waiting = batch.items.filter((item) => item.status === "idle").length;
  return (
    <button type="button" onClick={onRun} disabled={disabled || batch.busy || !waiting} className={primaryButton}>
      {batch.busy ? "Working…" : waiting ? `${verb} ${waiting} image${waiting === 1 ? "" : "s"}` : verb}
    </button>
  );
}
