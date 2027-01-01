"use client";

import { useRef, useState } from "react";
import type { Job } from "./image-core";
import { DropZone, ImageList, RunButton, useImageBatch } from "./image-ui";
import { Checkbox, Choice, FieldGrid, InputField, Panel, parseNum } from "./ui";

const MAX_SIDE = 16384;

async function readSize(file: File) {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = reject;
      image.src = url;
    });
    return { width: image.naturalWidth, height: image.naturalHeight };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export default function ImageResizer() {
  const batch = useImageBatch();
  const latest = useRef<File | null>(null);
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);
  const [loadError, setLoadError] = useState("");
  const [mode, setMode] = useState<"pixels" | "percent" | "kb">("pixels");
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [locked, setLocked] = useState(true);
  const [percent, setPercent] = useState("50");
  const [kb, setKb] = useState("100");

  /** Wraps a setter so that changing any setting drops the outdated result. */
  const setting =
    <T,>(set: (value: T) => void) =>
    (value: T) => {
      set(value);
      batch.reset();
    };

  /** The other side at the original aspect ratio, or "" while the typed side is not usable. */
  function matching(raw: string, from: "width" | "height") {
    const side = parseNum(raw, { min: 1 }).value;
    if (!size || side === null) return "";
    const ratio = from === "width" ? size.height / size.width : size.width / size.height;
    return String(Math.max(1, Math.round(side * ratio)));
  }

  async function load([file]: File[]) {
    latest.current = file;
    setLoadError("");
    try {
      const next = await readSize(file);
      if (latest.current !== file) return;
      setSize(next);
      setWidth(String(next.width));
      setHeight(String(next.height));
      batch.replace(file);
    } catch {
      if (latest.current === file) setLoadError(`${file.name} could not be opened. It may be damaged.`);
    }
  }

  const w = parseNum(width, { min: 1, max: MAX_SIDE });
  const h = parseNum(height, { min: 1, max: MAX_SIDE });
  const p = parseNum(percent, { min: 1, max: 500 });
  const k = parseNum(kb, { min: 5, max: 50_000 });

  let job: Job | null = null;
  let tooLarge = false;
  if (mode === "kb") {
    if (k.value !== null) job = { kind: "target", bytes: k.value * 1000 };
  } else if (size) {
    const scaled = (side: number) => (p.value === null ? null : Math.max(1, Math.round((side * p.value) / 100)));
    const outWidth = mode === "pixels" ? w.value && Math.round(w.value) : scaled(size.width);
    const outHeight = mode === "pixels" ? h.value && Math.round(h.value) : scaled(size.height);
    if (outWidth && outHeight) {
      tooLarge = outWidth > MAX_SIDE || outHeight > MAX_SIDE;
      if (!tooLarge) job = { kind: "resize", width: outWidth, height: outHeight };
    }
  }

  return (
    <Panel>
      <DropZone onFiles={load} />
      {loadError && (
        <p role="alert" className="text-xs font-medium text-red-400 wrap-anywhere">
          {loadError}
        </p>
      )}
      {size && batch.items.length > 0 && (
        <p className="text-sm font-bold text-muted">
          Original: {size.width} × {size.height} px
        </p>
      )}
      <Choice
        legend="Resize by"
        options={[
          ["pixels", "Pixels"],
          ["percent", "Percentage"],
          ["kb", "File size (KB)"],
        ]}
        value={mode}
        onChange={setting(setMode)}
      />
      {mode === "pixels" && (
        <>
          <FieldGrid>
            <InputField
              label="Width (px)"
              value={width}
              onChange={setting((value: string) => {
                setWidth(value);
                if (locked && size) setHeight(matching(value, "width"));
              })}
              error={w.error}
            />
            <InputField
              label="Height (px)"
              value={height}
              onChange={setting((value: string) => {
                setHeight(value);
                if (locked && size) setWidth(matching(value, "height"));
              })}
              error={h.error}
            />
          </FieldGrid>
          <Checkbox
            label="Lock aspect ratio"
            checked={locked}
            onChange={setting((value: boolean) => {
              setLocked(value);
              if (value && size) setHeight(matching(width, "width"));
            })}
          />
        </>
      )}
      {mode === "percent" && (
        <InputField
          label="Scale (%)"
          value={percent}
          onChange={setting(setPercent)}
          error={p.error ?? (tooLarge ? `The result would be over ${MAX_SIDE} px on one side` : undefined)}
          hint={job?.kind === "resize" ? `New size: ${job.width} × ${job.height} px` : undefined}
        />
      )}
      {mode === "kb" && (
        <InputField
          label="Target size (KB, at most)"
          value={kb}
          onChange={setting(setKb)}
          error={k.error}
          hint="Saved as JPG. The width and height only shrink if lower quality is not enough."
        />
      )}
      <RunButton
        batch={batch}
        verb="Resize"
        disabled={!job}
        onRun={() => {
          if (job) batch.run(job, job.kind === "resize" ? `-${job.width}x${job.height}` : `-${job.kind === "target" ? job.bytes / 1000 : ""}kb`);
        }}
      />
      <ImageList batch={batch} zipName="resized-images.zip" />
    </Panel>
  );
}
