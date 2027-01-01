"use client";

import { useState } from "react";
import { Choice, FieldGrid, InputField, Panel, Results, num, parseNum, type ResultItem } from "./ui";

const modes = {
  of: { a: "Percentage (%)", b: "Of number" },
  what: { a: "Number", b: "Out of" },
  change: { a: "Old value", b: "New value" },
};
type Mode = keyof typeof modes;

export default function PercentageCalculator() {
  const [mode, setMode] = useState<Mode>("of");
  const [first, setFirst] = useState("18");
  const [second, setSecond] = useState("2,500");

  const a = parseNum(first, { min: -1e12 });
  const b = parseNum(second, { min: -1e12 });
  const errorA = a.error ?? (mode === "change" && a.value === 0 ? "Old value cannot be 0" : undefined);
  const errorB = b.error ?? (mode === "what" && b.value === 0 ? "Cannot divide by 0" : undefined);

  let items: ResultItem[] | null = null;
  if (a.value !== null && b.value !== null && !errorA && !errorB) {
    const x = a.value;
    const y = b.value;
    if (mode === "of") {
      const part = (x / 100) * y;
      items = [
        [`${num(x)}% of ${num(y)}`, num(part)],
        [`${num(y)} plus ${num(x)}%`, num(y + part)],
        [`${num(y)} minus ${num(x)}%`, num(y - part)],
      ];
    } else if (mode === "what") {
      items = [[`${num(x)} out of ${num(y)}`, `${num((x / y) * 100)}%`]];
    } else {
      const change = ((y - x) / Math.abs(x)) * 100;
      items = [
        [change > 0 ? "Percentage increase" : change < 0 ? "Percentage decrease" : "Change", `${num(Math.abs(change))}%`],
        ["Difference", num(y - x)],
      ];
    }
  }

  return (
    <Panel>
      <Choice
        legend="What do you want to find?"
        options={[
          ["of", "X% of a number"],
          ["what", "X as a % of Y"],
          ["change", "% increase or decrease"],
        ]}
        value={mode}
        onChange={setMode}
      />
      <FieldGrid>
        <InputField label={modes[mode].a} value={first} onChange={setFirst} error={errorA} />
        <InputField label={modes[mode].b} value={second} onChange={setSecond} error={errorB} />
      </FieldGrid>
      <Results items={items} />
    </Panel>
  );
}
