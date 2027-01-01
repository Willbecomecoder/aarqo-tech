"use client";

import { useEffect, useRef, useState } from "react";
import type { PDFDocumentLoadingTask, PDFDocumentProxy, PDFPageProxy } from "pdfjs-dist/legacy/build/pdf.mjs";
import { plural } from "./dates";
import { formatSize, secondaryButton } from "./image-ui";
import { ActionButton, ErrorText, PdfDrop, baseName, download, useTask } from "./pdf-ui";
import { Checkbox, Choice, Panel } from "./ui";
import { createZip } from "./zip";

const THUMB_WIDTH = 220;
const DPI = 150; // at 1x, so 2x is 300 DPI
const MAX_SIDE = 16384;
const MAX_PIXELS = 40_000_000;

/** Loads pdf.js on first use. Its workers, fonts and decoders all come from this site, not a CDN. */
async function openPdf(file: File): Promise<PDFDocumentLoadingTask> {
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
  pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/legacy/build/pdf.worker.min.mjs",
    import.meta.url,
  ).toString();
  // Draws pages in a second worker, which keeps this page responsive.
  pdfjs.GlobalWorkerOptions.rendererSrc = new URL(
    "pdfjs-dist/legacy/build/pdf.renderer.min.mjs",
    import.meta.url,
  ).toString();
  // Copied from node_modules/pdfjs-dist. Copy them again when that package is updated.
  const assets = `${window.location.origin}/pdfjs`;
  return pdfjs.getDocument({
    data: await file.arrayBuffer(),
    cMapUrl: `${assets}/cmaps/`,
    cMapPacked: true,
    standardFontDataUrl: `${assets}/standard_fonts/`,
    wasmUrl: `${assets}/wasm/`,
  });
}

function explain(error: unknown, name: string) {
  if (error instanceof Error && error.name === "PasswordException") {
    return new Error(`${name} is password-protected. Remove the password in your PDF reader, then try again.`);
  }
  return new Error(`${name} could not be read. It may be damaged or not a real PDF.`);
}

async function renderJpg(page: PDFPageProxy, scale: number, quality: number) {
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.floor(viewport.width));
  canvas.height = Math.max(1, Math.floor(viewport.height));
  const { width, height } = canvas;
  try {
    await page.render({ canvas, viewport }).promise;
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
    if (!blob) throw new Error("no image");
    return { blob, width, height };
  } finally {
    canvas.width = canvas.height = 0; // free the pixels now instead of waiting for garbage collection
    page.cleanup();
  }
}

type Source = { file: File; doc: PDFDocumentProxy };
type Result = { page: number; name: string; blob: Blob; width: number; height: number };

export default function PdfToJpg() {
  const task = useTask();
  const [source, setSource] = useState<Source | null>(null);
  const [thumbs, setThumbs] = useState<string[]>([]);
  const [picked, setPicked] = useState<Set<number>>(new Set());
  const [scale, setScale] = useState<"1" | "2">("1");
  const [quality, setQuality] = useState<"0.75" | "0.9" | "1">("0.9");
  const [results, setResults] = useState<Result[]>([]);
  const [zipping, setZipping] = useState(false);

  const loading = useRef<PDFDocumentLoadingTask | null>(null);
  const urls = useRef<string[]>([]);
  const cancelled = useRef(false);

  function closePdf() {
    cancelled.current = true;
    void loading.current?.destroy();
    loading.current = null;
    urls.current.forEach((url) => URL.revokeObjectURL(url));
    urls.current = [];
  }
  useEffect(() => closePdf, []);

  async function drawThumbs(doc: PDFDocumentProxy, owner: PDFDocumentLoadingTask) {
    for (let i = 1; i <= doc.numPages; i++) {
      let url = "";
      try {
        const page = await doc.getPage(i);
        const { blob } = await renderJpg(page, THUMB_WIDTH / page.getViewport({ scale: 1 }).width, 0.7);
        url = URL.createObjectURL(blob);
      } catch {
        // The tile keeps its page number. Converting the page reports the problem.
      }
      if (loading.current !== owner) return URL.revokeObjectURL(url);
      urls.current.push(url);
      setThumbs((all) => [...all, url]);
    }
  }

  const load = ([file]: File[]) =>
    task.run("Opening PDF…", async () => {
      closePdf();
      setSource(null);
      setThumbs([]);
      setResults([]);
      let opened: PDFDocumentLoadingTask;
      let doc: PDFDocumentProxy;
      try {
        opened = await openPdf(file);
        loading.current = opened;
        doc = await opened.promise;
        await doc.getPage(1); // some damaged files only fail here
      } catch (error) {
        throw explain(error, file.name);
      }
      setPicked(new Set(Array.from({ length: doc.numPages }, (_, i) => i + 1)));
      setSource({ file, doc });
      void drawThumbs(doc, opened);
    });

  const convert = () =>
    task.run("Converting…", async (progress) => {
      if (!source) return;
      cancelled.current = false;
      setResults([]);
      const pages = [...picked].sort((a, b) => a - b);
      const digits = String(source.doc.numPages).length;
      for (const [i, number] of pages.entries()) {
        if (cancelled.current) return;
        progress(`Converting ${i + 1} of ${pages.length}…`);
        let image: Awaited<ReturnType<typeof renderJpg>>;
        try {
          const page = await source.doc.getPage(number);
          const { width, height } = page.getViewport({ scale: 1 });
          // Poster-size pages are reduced to what browsers can draw.
          const wanted = (DPI / 72) * Number(scale);
          const limit = Math.min(MAX_SIDE / Math.max(width, height), Math.sqrt(MAX_PIXELS / (width * height)));
          image = await renderJpg(page, Math.min(wanted, limit), Number(quality));
        } catch {
          if (cancelled.current) return;
          throw new Error(`Page ${number} could not be converted. Try 1x, or leave this page out.`);
        }
        const name = `${baseName(source.file)}-page-${String(number).padStart(digits, "0")}.jpg`;
        setResults((all) => [...all, { page: number, name, ...image }]);
      }
    });

  async function downloadAll() {
    if (!source) return;
    setZipping(true);
    try {
      download(await createZip(results), `${baseName(source.file)}-jpg.zip`);
    } finally {
      setZipping(false);
    }
  }

  function pick(pages: Set<number>) {
    setPicked(pages);
    setResults([]);
  }

  function toggle(page: number) {
    const next = new Set(picked);
    if (!next.delete(page)) next.add(page);
    pick(next);
  }

  const count = source?.doc.numPages ?? 0;
  const busy = !!task.busy;

  return (
    <Panel>
      <PdfDrop disabled={busy} onFiles={load} />

      {source && (
        <fieldset disabled={busy} className="min-w-0 space-y-4">
          <legend className="text-sm font-bold text-muted wrap-anywhere">
            {source.file.name}: {picked.size} of {plural(count, "page")} selected
          </legend>
          <div className="flex flex-wrap gap-3 pt-3">
            <button
              type="button"
              onClick={() => pick(new Set(Array.from({ length: count }, (_, i) => i + 1)))}
              className={secondaryButton}
            >
              Select all
            </button>
            <button type="button" onClick={() => pick(new Set())} className={secondaryButton}>
              Select none
            </button>
          </div>
          <ul className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-h-128 overflow-y-auto">
            {Array.from({ length: count }, (_, i) => i + 1).map((page) => (
              <li
                key={page}
                className={`rounded-2xl border p-3 ${
                  picked.has(page) ? "bg-primary/10 border-primary" : "bg-text/5 border-border"
                }`}
              >
                <button
                  type="button"
                  tabIndex={-1}
                  aria-hidden="true"
                  onClick={() => toggle(page)}
                  className="w-full h-36 flex items-center justify-center text-xs text-muted cursor-pointer"
                >
                  {thumbs[page - 1] ? (
                    // eslint-disable-next-line @next/next/no-img-element -- local blob URL, nothing to optimise
                    <img src={thumbs[page - 1]} alt="" className="max-w-full max-h-full rounded" />
                  ) : thumbs.length < page ? (
                    "Loading…"
                  ) : (
                    "No preview"
                  )}
                </button>
                <Checkbox label={`Page ${page}`} checked={picked.has(page)} onChange={() => toggle(page)} />
              </li>
            ))}
          </ul>
        </fieldset>
      )}

      <fieldset disabled={busy} className="min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
        <legend className="sr-only">Image settings</legend>
        <Choice
          legend="Scale"
          options={[
            ["1", "1x (150 DPI)"],
            ["2", "2x (300 DPI)"],
          ]}
          value={scale}
          onChange={(value) => {
            setScale(value);
            setResults([]);
          }}
        />
        <Choice
          legend="JPG quality"
          options={[
            ["0.75", "Smaller file"],
            ["0.9", "High"],
            ["1", "Maximum"],
          ]}
          value={quality}
          onChange={(value) => {
            setQuality(value);
            setResults([]);
          }}
        />
      </fieldset>

      <div className="flex flex-wrap items-center gap-3">
        <ActionButton busy={task.busy} disabled={!source || !picked.size} onClick={convert}>
          {source ? `Convert ${plural(picked.size, "page")} to JPG` : "Convert to JPG"}
        </ActionButton>
        {busy && source && (
          <button type="button" onClick={() => (cancelled.current = true)} className={secondaryButton}>
            Cancel
          </button>
        )}
      </div>
      <ErrorText>{task.error}</ErrorText>

      {results.length > 0 && (
        <div className="border-t border-border pt-6 space-y-4">
          {results.length > 1 && (
            <button type="button" onClick={downloadAll} disabled={busy || zipping} className={secondaryButton}>
              {zipping ? "Preparing ZIP…" : `Download all ${results.length} (ZIP)`}
            </button>
          )}
          <ul className="space-y-3 max-h-112 overflow-y-auto">
            {results.map(({ page, name, blob, width, height }) => (
              <li
                key={page}
                className="flex flex-wrap items-center gap-3 rounded-2xl bg-primary/10 border border-primary/30 p-4"
              >
                <div className="flex-1 basis-40 min-w-0 text-sm">
                  <p className="font-bold text-text truncate" title={name}>
                    {name}
                  </p>
                  <p className="text-muted">
                    {width} × {height} px, {formatSize(blob.size)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => download(blob, name)}
                  aria-label={`Download ${name}`}
                  className={secondaryButton}
                >
                  Download
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Panel>
  );
}
