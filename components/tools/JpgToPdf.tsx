"use client";

import { useState } from "react";
import { plural } from "./dates";
import { processImage, type Job, type Output } from "./image-core";
import { DropZone } from "./image-ui";
import {
  ActionButton,
  ErrorText,
  FileList,
  ResultFiles,
  loadPdfLib,
  toPdfBlob,
  useFileList,
  useTask,
  type ResultFile,
} from "./pdf-ui";
import { Choice, FieldGrid, Panel } from "./ui";

const A4 = [595.28, 841.89] as const; // points
const MAX_PAGE = 14400; // largest page side that PDF readers support
const margins = { none: 0, small: 28.35, large: 56.7 }; // 0, 10 and 20 mm

/** Decodes in a worker where possible, so large photos do not freeze the page. */
function inWorker(file: File, job: Job): Promise<Output> {
  if (typeof OffscreenCanvas === "undefined" || !("convertToBlob" in OffscreenCanvas.prototype)) {
    return processImage(file, job);
  }
  const worker = new Worker(new URL("./image.worker.ts", import.meta.url), { type: "module" });
  return new Promise<Output>((resolve, reject) => {
    worker.onmessage = ({ data }: MessageEvent<{ output?: Output; error?: string }>) =>
      data.output ? resolve(data.output) : reject(new Error(data.error));
    worker.onerror = () => reject(new Error("Your browser ran out of memory on this image."));
    worker.postMessage({ file, job });
  }).finally(() => worker.terminate());
}

/** True for JPGs that are stored upright. PDF ignores the EXIF rotation that phone cameras rely on. */
function isUprightJpg(bytes: ArrayBuffer) {
  const view = new DataView(bytes);
  if (view.byteLength < 4 || view.getUint16(0) !== 0xffd8) return false;
  for (let at = 2; at + 4 < view.byteLength && view.getUint8(at) === 0xff; at += 2 + view.getUint16(at + 2)) {
    const marker = view.getUint8(at + 1);
    if (marker === 0xda) break; // image data starts, so there is no EXIF block
    if (marker !== 0xe1 || at + 18 > view.byteLength || view.getUint32(at + 4) !== 0x45786966) continue; // "Exif"
    const tiff = at + 10;
    const little = view.getUint16(tiff) === 0x4949;
    const directory = tiff + view.getUint32(tiff + 4, little);
    if (directory + 2 > view.byteLength) return false;
    for (let i = 0; i < view.getUint16(directory, little); i++) {
      const tag = directory + 2 + i * 12;
      if (tag + 12 > view.byteLength) return false;
      if (view.getUint16(tag, little) === 0x0112) return view.getUint16(tag + 8, little) <= 1;
    }
  }
  return true;
}

/** Upright JPGs go in untouched. Everything else is redrawn as a high-quality JPG first. */
async function toJpg(file: File) {
  const bytes = await file.arrayBuffer();
  if (isUprightJpg(bytes)) return bytes;
  const { blob } = await inWorker(file, { kind: "convert", type: "image/jpeg", quality: 0.95 });
  return blob.arrayBuffer();
}

export default function JpgToPdf() {
  const [pageSize, setPageSize] = useState<"a4" | "fit">("a4");
  const [margin, setMargin] = useState<keyof typeof margins>("small");
  const [results, setResults] = useState<ResultFile[]>([]);
  const task = useTask();
  const clear = () => setResults([]);
  // A target that is always met returns the original with its size and thumbnail.
  const list = useFileList((file) => inWorker(file, { kind: "target", bytes: Infinity }), clear);
  const count = list.entries.length;

  const create = () =>
    task.run("Creating PDF…", async (progress) => {
      const { PDFDocument } = await loadPdfLib();
      const doc = await PDFDocument.create();
      const gap = margins[margin];
      for (const [i, { file }] of list.entries.entries()) {
        progress(`Adding image ${i + 1} of ${count}…`);
        const jpg = await toJpg(file);
        const image = await doc.embedJpg(jpg).catch(() => {
          throw new Error(`${file.name} could not be added. It may be damaged.`);
        });
        let width: number, height: number, scale: number;
        if (pageSize === "a4") {
          [width, height] = image.width > image.height ? [A4[1], A4[0]] : A4;
          scale = Math.min((width - gap * 2) / image.width, (height - gap * 2) / image.height);
        } else {
          // 96 pixels per inch, the size the image has on screen
          scale = Math.min(0.75, (MAX_PAGE - gap * 2) / Math.max(image.width, image.height));
          width = image.width * scale + gap * 2;
          height = image.height * scale + gap * 2;
        }
        const drawn = { width: image.width * scale, height: image.height * scale };
        doc
          .addPage([width, height])
          .drawImage(image, { ...drawn, x: (width - drawn.width) / 2, y: (height - drawn.height) / 2 });
      }
      progress("Saving…");
      setResults([{ name: "images.pdf", blob: await toPdfBlob(doc), detail: plural(count, "page") }]);
    });

  return (
    <Panel>
      <DropZone multiple onFiles={(files) => !task.busy && list.add(files)} />
      <FileList
        list={list}
        disabled={!!task.busy}
        detail={(data) => `${data.width} × ${data.height} px`}
        thumb={(data) => data.thumb}
      />
      <fieldset disabled={!!task.busy} className="min-w-0">
        <legend className="sr-only">Page settings</legend>
        <FieldGrid>
          <Choice
            legend="Page size"
            options={[
              ["a4", "A4"],
              ["fit", "Fit to image"],
            ]}
            value={pageSize}
            onChange={(value) => {
              setPageSize(value);
              clear();
            }}
          />
          <Choice
            legend="Margin"
            options={[
              ["none", "None"],
              ["small", "Small (10 mm)"],
              ["large", "Large (20 mm)"],
            ]}
            value={margin}
            onChange={(value) => {
              setMargin(value);
              clear();
            }}
          />
        </FieldGrid>
      </fieldset>
      {list.hasError && <ErrorText>Remove the images that could not be read to continue.</ErrorText>}
      <ActionButton busy={task.busy} disabled={!list.ready} onClick={create}>
        {count ? `Create PDF from ${plural(count, "image")}` : "Create PDF"}
      </ActionButton>
      <ErrorText>{task.error}</ErrorText>
      <ResultFiles files={results} />
      <p className="text-xs text-muted leading-relaxed">
        Each image gets its own page, in the order shown. A4 pages turn sideways for wide images.
      </p>
    </Panel>
  );
}
