"use client";

import { useState } from "react";
import { plural } from "./dates";
import { secondaryButton } from "./image-ui";
import {
  ActionButton,
  ErrorText,
  PdfDrop,
  ResultFiles,
  baseName,
  loadPdfLib,
  openPdf,
  toPdfBlob,
  useTask,
  type ResultFile,
} from "./pdf-ui";
import { Panel } from "./ui";

const turn = (angle: number) => ((angle % 360) + 360) % 360;

type Page = { wide: boolean; angle: number };

export default function RotatePdf() {
  const task = useTask();
  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState<Page[]>([]);
  const [results, setResults] = useState<ResultFile[]>([]);

  const load = ([next]: File[]) =>
    task.run("Opening PDF…", async () => {
      setResults([]);
      setFile(null);
      setPages([]);
      const doc = await openPdf(next);
      setPages(
        doc.getPages().map((page) => {
          const { width, height } = page.getSize();
          const sideways = turn(page.getRotation().angle) % 180 !== 0;
          return { wide: sideways ? height > width : width > height, angle: 0 };
        }),
      );
      setFile(next);
    });

  /** Sets the added rotation of one page, or of every page. */
  function rotate(angle: number, only?: number) {
    setResults([]);
    setPages((all) => all.map((page, i) => (only === undefined || only === i ? { ...page, angle } : page)));
  }

  const save = () =>
    task.run("Rotating…", async () => {
      if (!file) return;
      const { degrees } = await loadPdfLib();
      const doc = await openPdf(file);
      doc.getPages().forEach((page, i) => {
        if (pages[i].angle) page.setRotation(degrees(turn(page.getRotation().angle + pages[i].angle)));
      });
      const changed = pages.filter((page) => page.angle).length;
      setResults([
        { name: `${baseName(file)}-rotated.pdf`, blob: await toPdfBlob(doc), detail: `${plural(changed, "page")} rotated` },
      ]);
    });

  return (
    <Panel>
      <PdfDrop disabled={!!task.busy} onFiles={load} />
      {file && (
        <fieldset disabled={!!task.busy} className="min-w-0 space-y-5">
          <legend className="text-sm font-bold text-muted wrap-anywhere">
            {file.name}: {plural(pages.length, "page")}
          </legend>
          <div role="group" aria-label="Rotate all pages clockwise" className="flex flex-wrap items-center gap-2 pt-4">
            <span className="w-full sm:w-auto text-xs font-mono font-bold text-muted uppercase">
              All pages, clockwise
            </span>
            {[90, 180, 270].map((angle) => (
              <button key={angle} type="button" onClick={() => rotate(angle)} className={secondaryButton}>
                {angle}°
              </button>
            ))}
            <button type="button" onClick={() => rotate(0)} className={secondaryButton}>
              Reset
            </button>
          </div>
          <ul className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-h-128 overflow-y-auto">
            {pages.map((page, i) => (
              <li key={i} className="rounded-2xl bg-text/5 border border-border p-3 space-y-3">
                <div className="h-24 flex items-center justify-center" aria-hidden="true">
                  <div
                    style={{ transform: `rotate(${page.angle}deg)` }}
                    className={`${page.wide ? "w-20 h-14" : "w-14 h-20"} rounded border-2 border-t-8 flex items-center justify-center font-black transition-transform duration-300 ${
                      page.angle ? "border-primary text-accent" : "border-muted/60 text-muted"
                    }`}
                  >
                    {i + 1}
                  </div>
                </div>
                <select
                  aria-label={`Rotate page ${i + 1} clockwise`}
                  value={page.angle}
                  onChange={(e) => rotate(Number(e.target.value), i)}
                  className="w-full px-3 py-3 rounded-xl bg-surface border border-border text-text focus:outline-none focus:border-primary text-base sm:text-sm font-medium"
                >
                  <option value={0}>0°</option>
                  <option value={90}>90°</option>
                  <option value={180}>180°</option>
                  <option value={270}>270°</option>
                </select>
              </li>
            ))}
          </ul>
          <p className="text-xs text-muted">
            The boxes show how each page will turn, not its contents. The thick edge is the current top of the page.
          </p>
        </fieldset>
      )}
      <ActionButton busy={task.busy} disabled={!pages.some((page) => page.angle)} onClick={save}>
        Rotate PDF
      </ActionButton>
      <ErrorText>{task.error}</ErrorText>
      <ResultFiles files={results} />
    </Panel>
  );
}
