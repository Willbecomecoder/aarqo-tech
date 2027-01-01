"use client";

import { useId, useState } from "react";
import { plural } from "./dates";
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
import { Checkbox, Choice, Panel } from "./ui";

type Part = { label: string; pages: number[] };

/** "1-3,5" becomes pages 1 to 3 and page 5. Page numbers start at 1. */
function parseRanges(text: string, count: number): { parts: Part[]; error?: string } {
  const parts: Part[] = [];
  const fail = (error: string) => ({ parts: [], error });
  for (const raw of text.split(",")) {
    const piece = raw.trim();
    if (!piece) continue;
    const match = /^(\d+)(?:\s*[-–]\s*(\d+))?$/.exec(piece);
    if (!match) return fail(`"${piece}" is not a page or range. Use a format like 1-3,5`);
    const from = Number(match[1]);
    const to = Number(match[2] ?? match[1]);
    if (from > to) return fail(`"${piece}" is backwards. Write ${to}-${from} instead`);
    if (from < 1) return fail("Page numbers start at 1");
    if (to > count) return fail(`Page ${to} does not exist. This PDF has ${plural(count, "page")}`);
    parts.push({
      label: from === to ? `page-${from}` : `pages-${from}-${to}`,
      pages: Array.from({ length: to - from + 1 }, (_, i) => from + i),
    });
  }
  return { parts };
}

export default function SplitPdf() {
  const id = useId();
  const task = useTask();
  const [source, setSource] = useState<{ file: File; pages: number } | null>(null);
  const [mode, setMode] = useState<"ranges" | "each">("ranges");
  const [ranges, setRanges] = useState("");
  const [combine, setCombine] = useState(false);
  const [results, setResults] = useState<ResultFile[]>([]);

  const parsed = source ? parseRanges(ranges, source.pages) : { parts: [] as Part[] };

  const load = ([file]: File[]) =>
    task.run("Opening PDF…", async () => {
      setResults([]);
      setSource(null);
      setSource({ file, pages: (await openPdf(file)).getPageCount() });
    });

  const split = () =>
    task.run("Splitting…", async (progress) => {
      if (!source) return;
      setResults([]);
      let parts = mode === "each" ? parseRanges(`1-${source.pages}`, source.pages).parts : parsed.parts;
      if (mode === "each") parts = parts[0].pages.map((page) => ({ label: `page-${page}`, pages: [page] }));
      else if (combine) parts = [{ label: "selected-pages", pages: parts.flatMap((part) => part.pages) }];

      const { PDFDocument } = await loadPdfLib();
      const doc = await openPdf(source.file);
      const files: ResultFile[] = [];
      const used = new Set<string>();
      for (const [i, { label, pages }] of parts.entries()) {
        progress(`Creating file ${i + 1} of ${parts.length}…`);
        const out = await PDFDocument.create();
        for (const page of await out.copyPages(doc, pages.map((page) => page - 1))) out.addPage(page);
        let name = `${baseName(source.file)}-${label}.pdf`;
        for (let n = 2; used.has(name); n++) name = `${baseName(source.file)}-${label} (${n}).pdf`;
        used.add(name);
        files.push({ name, blob: await toPdfBlob(out), detail: plural(pages.length, "page") });
      }
      setResults(files);
    });

  return (
    <Panel>
      <PdfDrop disabled={!!task.busy} onFiles={load} />
      {source && (
        <p className="text-sm font-bold text-muted wrap-anywhere">
          {source.file.name}: {plural(source.pages, "page")}
        </p>
      )}
      <fieldset disabled={!!task.busy} className="min-w-0 space-y-6">
        <legend className="sr-only">Split settings</legend>
        <Choice
          legend="Split by"
          options={[
            ["ranges", "Page ranges"],
            ["each", "Extract each page"],
          ]}
          value={mode}
          onChange={(value) => {
            setMode(value);
            setResults([]);
          }}
        />
        {mode === "ranges" && (
          <div className="space-y-4">
            <div>
              <label htmlFor={id} className="block text-xs font-mono font-bold text-muted uppercase mb-2">
                Pages
              </label>
              <input
                id={id}
                type="text"
                autoComplete="off"
                placeholder="1-3,5"
                value={ranges}
                onChange={(e) => {
                  setRanges(e.target.value);
                  setResults([]);
                }}
                aria-invalid={parsed.error ? true : undefined}
                aria-describedby={`${id}-note`}
                className="w-full px-5 py-4 rounded-xl bg-text/5 border border-border text-text placeholder-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary aria-invalid:border-red-400 transition-colors text-base sm:text-sm font-medium"
              />
              <p
                id={`${id}-note`}
                className={`mt-2 text-xs font-medium ${parsed.error ? "text-red-400" : "text-muted"}`}
              >
                {parsed.error ?? "1-3,5 gives you one PDF with pages 1 to 3 and another with page 5."}
              </p>
            </div>
            <Checkbox
              label="Put all selected pages in one PDF"
              checked={combine}
              onChange={(value) => {
                setCombine(value);
                setResults([]);
              }}
            />
          </div>
        )}
      </fieldset>
      <ActionButton
        busy={task.busy}
        disabled={!source || (mode === "ranges" && !parsed.parts.length)}
        onClick={split}
      >
        Split PDF
      </ActionButton>
      <ErrorText>{task.error}</ErrorText>
      <ResultFiles files={results} />
    </Panel>
  );
}
