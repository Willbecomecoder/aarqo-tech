"use client";

import { useId, useState, type DragEvent, type ReactNode } from "react";
import type { PDFDocument } from "pdf-lib";
import { formatSize, primaryButton, secondaryButton } from "./image-ui";

/* ---------- reading and saving ---------- */

/** pdf-lib is loaded on first use, so it does not slow down the page. */
export const loadPdfLib = () => import("pdf-lib");

/** Opens a PDF or throws an error that is ready to show to the user. */
export async function openPdf(file: File): Promise<PDFDocument> {
  const { PDFDocument } = await loadPdfLib();
  try {
    const doc = await PDFDocument.load(await file.arrayBuffer());
    if (doc.getPageCount() > 0) return doc;
  } catch (error) {
    if (/encrypted/i.test(String(error))) {
      throw new Error(
        `${file.name} is password-protected or locked against editing. Remove the protection in your PDF reader, then try again.`,
      );
    }
  }
  throw new Error(`${file.name} could not be read. It may be damaged or not a real PDF.`);
}

export const toPdfBlob = async (doc: PDFDocument) =>
  new Blob([(await doc.save()) as Uint8Array<ArrayBuffer>], { type: "application/pdf" });

export const baseName = (file: File) => file.name.replace(/\.[^.]+$/, "");

export function download(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  Object.assign(document.createElement("a"), { href: url, download: name }).click();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

/* ---------- state ---------- */

/** Tracks one running job with its progress text and error. */
export function useTask() {
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");

  async function run(label: string, job: (progress: (label: string) => void) => Promise<void>) {
    setBusy(label);
    setError("");
    try {
      await job(setBusy);
    } catch (e) {
      setError(e instanceof Error && e.message ? e.message : "Something went wrong. Please try again.");
    } finally {
      setBusy("");
    }
  }
  return { busy, error, run };
}

export type Entry<T> = { id: number; file: File; data?: T; error?: string };

let nextId = 0;

/** An ordered list of files. Each one is checked as it is added, so bad files show up straight away. */
export function useFileList<T>(inspect: (file: File) => Promise<T>, onChange: () => void) {
  const [entries, setEntries] = useState<Entry<T>[]>([]);

  return {
    entries,
    ready: entries.length > 0 && entries.every((entry) => entry.data),
    hasError: entries.some((entry) => entry.error),
    async add(files: File[]) {
      const added = files.map((file): Entry<T> => ({ id: nextId++, file }));
      onChange();
      setEntries((all) => [...all, ...added]);
      for (const { id, file } of added) {
        let result: Partial<Entry<T>>;
        try {
          result = { data: await inspect(file) };
        } catch (e) {
          result = { error: (e as Error).message };
        }
        setEntries((all) => all.map((entry) => (entry.id === id ? { ...entry, ...result } : entry)));
      }
    },
    move(index: number, by: -1 | 1) {
      onChange();
      setEntries((all) => {
        const next = [...all];
        [next[index], next[index + by]] = [next[index + by], next[index]];
        return next;
      });
    },
    remove(id: number) {
      onChange();
      setEntries((all) => all.filter((entry) => entry.id !== id));
    },
  };
}

/* ---------- UI ---------- */

export function PdfDrop({
  multiple,
  disabled,
  onFiles,
}: {
  multiple?: boolean;
  disabled?: boolean;
  onFiles: (files: File[]) => void;
}) {
  const id = useId();
  const [over, setOver] = useState(false);
  const [skipped, setSkipped] = useState("");

  function accept(list: FileList | null) {
    const files = [...(list ?? [])];
    if (disabled || !files.length) return;
    const isPdf = (file: File) => file.type === "application/pdf" || /\.pdf$/i.test(file.name);
    const valid = files.filter(isPdf);
    setSkipped(files.filter((file) => !isPdf(file)).map((file) => file.name).join(", "));
    if (valid.length) onFiles(multiple ? valid : valid.slice(0, 1));
  }

  const drag = (active: boolean) => (e: DragEvent) => {
    e.preventDefault();
    setOver(active && !disabled);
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
        className={`block rounded-2xl border-2 border-dashed px-5 py-10 text-center cursor-pointer transition-colors hover:border-primary has-disabled:opacity-50 has-focus-visible:border-primary has-focus-visible:ring-2 has-focus-visible:ring-primary ${
          over ? "border-primary bg-primary/10" : "border-muted/60 bg-text/5"
        }`}
      >
        <input
          id={id}
          type="file"
          accept="application/pdf,.pdf"
          multiple={multiple}
          disabled={disabled}
          onChange={(e) => {
            accept(e.target.files);
            e.target.value = ""; // allow choosing the same file again
          }}
          className="sr-only"
        />
        <span className="block text-base font-black text-text">
          {multiple ? "Choose PDFs or drop them here" : "Choose a PDF or drop it here"}
        </span>
      </label>
      {skipped && <ErrorText>Skipped {skipped}. Only PDF files work here.</ErrorText>}
      <p className="text-xs font-medium text-muted text-center">
        Your files never leave your browser. All the work happens on your device.
      </p>
    </div>
  );
}

export function ErrorText({ children }: { children: ReactNode }) {
  if (!children) return null;
  return (
    <p role="alert" className="text-sm font-medium text-red-400 wrap-anywhere">
      {children}
    </p>
  );
}

const iconButton =
  "w-10 h-10 max-sm:w-11 max-sm:h-11 rounded-full border border-muted/60 hover:border-primary text-text hover:text-primary font-bold transition-colors cursor-pointer disabled:opacity-30 disabled:pointer-events-none";

export function FileList<T>({
  list,
  disabled,
  detail,
  thumb,
}: {
  list: ReturnType<typeof useFileList<T>>;
  disabled: boolean;
  detail: (data: T) => string;
  thumb?: (data: T) => string;
}) {
  if (!list.entries.length) return null;
  return (
    <ol className="space-y-3">
      {list.entries.map(({ id, file, data, error }, i) => (
        <li key={id} className="flex flex-wrap items-center gap-3 rounded-2xl bg-text/5 border border-border p-4">
          <span className="w-6 text-center text-sm font-black text-accent">{i + 1}</span>
          {thumb && (
            <span className="w-14 h-14 rounded-lg bg-text/5 overflow-hidden shrink-0">
              {data && (
                // eslint-disable-next-line @next/next/no-img-element -- local data URL, nothing to optimise
                <img src={thumb(data)} alt="" className="w-full h-full object-cover" />
              )}
            </span>
          )}
          <div className="flex-1 basis-40 min-w-0 text-sm">
            <p className="font-bold text-text truncate" title={file.name}>
              {file.name}
            </p>
            {error ? (
              <ErrorText>{error}</ErrorText>
            ) : (
              <p className="text-muted">{data ? `${detail(data)}, ${formatSize(file.size)}` : "Checking…"}</p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className={iconButton}
              disabled={disabled || i === 0}
              onClick={() => list.move(i, -1)}
              aria-label={`Move ${file.name} up`}
            >
              ↑
            </button>
            <button
              type="button"
              className={iconButton}
              disabled={disabled || i === list.entries.length - 1}
              onClick={() => list.move(i, 1)}
              aria-label={`Move ${file.name} down`}
            >
              ↓
            </button>
            <button
              type="button"
              className={iconButton}
              disabled={disabled}
              onClick={() => list.remove(id)}
              aria-label={`Remove ${file.name}`}
            >
              ×
            </button>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function ActionButton({
  busy,
  disabled,
  onClick,
  children,
}: {
  busy: string;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button type="button" onClick={onClick} disabled={disabled || !!busy} className={primaryButton}>
      <span aria-live="polite">{busy || children}</span>
    </button>
  );
}

export type ResultFile = { name: string; blob: Blob; detail: string };

export function ResultFiles({ files }: { files: ResultFile[] }) {
  const [sending, setSending] = useState(false);
  if (!files.length) return null;

  async function downloadEach() {
    setSending(true);
    for (const file of files) {
      download(file.blob, file.name);
      await new Promise((resolve) => setTimeout(resolve, 400)); // browsers drop downloads that start together
    }
    setSending(false);
  }

  return (
    <div className="border-t border-border pt-6 space-y-4">
      <p role="status" className="text-sm font-bold text-muted">
        {files.length === 1 ? "Your PDF is ready" : `${files.length} PDFs are ready`}
      </p>
      {files.length > 1 && (
        <div className="space-y-2">
          <button type="button" onClick={downloadEach} disabled={sending} className={secondaryButton}>
            {sending ? "Downloading…" : "Download all, one by one"}
          </button>
          <p className="text-xs text-muted">Your browser may ask you to allow multiple downloads.</p>
        </div>
      )}
      <ul className="space-y-3 max-h-112 overflow-y-auto">
        {files.map((file) => (
          <li
            key={file.name}
            className="flex flex-wrap items-center gap-3 rounded-2xl bg-primary/10 border border-primary/30 p-4"
          >
            <div className="flex-1 basis-40 min-w-0 text-sm">
              <p className="font-bold text-text truncate" title={file.name}>
                {file.name}
              </p>
              <p className="text-muted">
                {file.detail}, {formatSize(file.blob.size)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => download(file.blob, file.name)}
              aria-label={`Download ${file.name}`}
              className={secondaryButton}
            >
              Download
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
