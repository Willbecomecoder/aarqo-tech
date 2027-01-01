"use client";

import { useState } from "react";
import { plural } from "./dates";
import {
  ActionButton,
  ErrorText,
  FileList,
  PdfDrop,
  ResultFiles,
  loadPdfLib,
  openPdf,
  toPdfBlob,
  useFileList,
  useTask,
  type ResultFile,
} from "./pdf-ui";
import { Panel } from "./ui";

export default function MergePdf() {
  const [results, setResults] = useState<ResultFile[]>([]);
  const task = useTask();
  const list = useFileList(
    async (file) => ({ pages: (await openPdf(file)).getPageCount() }),
    () => setResults([]),
  );
  const count = list.entries.length;

  const merge = () =>
    task.run("Merging…", async (progress) => {
      const { PDFDocument } = await loadPdfLib();
      const merged = await PDFDocument.create();
      for (const [i, { file }] of list.entries.entries()) {
        progress(`Merging ${i + 1} of ${count}…`);
        const source = await openPdf(file);
        for (const page of await merged.copyPages(source, source.getPageIndices())) merged.addPage(page);
      }
      progress("Saving…");
      const detail = plural(merged.getPageCount(), "page");
      setResults([{ name: "merged.pdf", blob: await toPdfBlob(merged), detail }]);
    });

  return (
    <Panel>
      <PdfDrop multiple disabled={!!task.busy} onFiles={list.add} />
      <FileList list={list} disabled={!!task.busy} detail={(data) => plural(data.pages, "page")} />
      {list.hasError && <ErrorText>Remove the files that could not be read to continue.</ErrorText>}
      <ActionButton busy={task.busy} disabled={count < 2 || !list.ready} onClick={merge}>
        {count < 2 ? "Add at least 2 PDFs" : `Merge ${count} PDFs`}
      </ActionButton>
      <ErrorText>{task.error}</ErrorText>
      <ResultFiles files={results} />
      <p className="text-xs text-muted leading-relaxed">
        Files are joined in the order shown. Fillable form fields and bookmarks may not work in the merged file.
      </p>
    </Panel>
  );
}
