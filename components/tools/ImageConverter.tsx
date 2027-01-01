"use client";

import { useId, useState } from "react";
import { DropZone, ImageList, RunButton, useImageBatch } from "./image-ui";
import { Choice, Panel } from "./ui";

export default function ImageConverter() {
  const batch = useImageBatch();
  const sliderId = useId();
  const [type, setType] = useState<"image/jpeg" | "image/png" | "image/webp">("image/jpeg");
  const [quality, setQuality] = useState(90);

  return (
    <Panel>
      <DropZone multiple onFiles={batch.add} />
      <Choice
        legend="Convert to"
        options={[
          ["image/jpeg", "JPG"],
          ["image/png", "PNG"],
          ["image/webp", "WebP"],
        ]}
        value={type}
        onChange={(value) => {
          setType(value);
          batch.reset();
        }}
      />
      {type === "image/png" ? (
        <p className="text-xs text-muted">PNG keeps every pixel, so there is no quality setting. Files can be large.</p>
      ) : (
        <div>
          <label htmlFor={sliderId} className="block text-xs font-mono font-bold text-muted uppercase mb-2">
            Quality: {quality}%
          </label>
          <input
            id={sliderId}
            type="range"
            min={10}
            max={100}
            step={5}
            value={quality}
            onChange={(e) => {
              setQuality(Number(e.target.value));
              batch.reset();
            }}
            className="w-full h-8 accent-primary cursor-pointer"
          />
          {type === "image/jpeg" && (
            <p className="mt-1 text-xs text-muted">JPG has no transparency, so transparent areas turn white.</p>
          )}
        </div>
      )}
      <RunButton
        batch={batch}
        verb="Convert"
        onRun={() => batch.run({ kind: "convert", type, quality: quality / 100 }, "")}
      />
      <ImageList batch={batch} zipName="converted-images.zip" />
    </Panel>
  );
}
