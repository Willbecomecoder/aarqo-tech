"use client";

import { useState } from "react";
import { DropZone, ImageList, RunButton, useImageBatch } from "./image-ui";
import { Choice, Panel } from "./ui";

export default function ImageCompressor() {
  const batch = useImageBatch();
  const [target, setTarget] = useState<"20" | "50" | "100" | "200">("50");

  return (
    <Panel>
      <DropZone multiple onFiles={batch.add} />
      <Choice
        legend="Target size (at most)"
        options={[
          ["20", "20 KB"],
          ["50", "50 KB"],
          ["100", "100 KB"],
          ["200", "200 KB"],
        ]}
        value={target}
        onChange={(value) => {
          setTarget(value);
          batch.reset();
        }}
      />
      <p className="text-xs text-muted leading-relaxed">
        Compressed images are saved as JPG, and transparent areas turn white. Small targets may also reduce the width
        and height. Images already under the target are left as they are.
      </p>
      <RunButton
        batch={batch}
        verb="Compress"
        onRun={() => batch.run({ kind: "target", bytes: Number(target) * 1000 }, `-${target}kb`)}
      />
      <ImageList batch={batch} zipName="compressed-images.zip" />
    </Panel>
  );
}
