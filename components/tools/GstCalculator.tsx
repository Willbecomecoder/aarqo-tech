"use client";

import { useState } from "react";
import { Choice, InputField, Panel, Results, inr2, parseNum } from "./ui";

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

export default function GstCalculator() {
  const [amount, setAmount] = useState("1,000");
  const [mode, setMode] = useState<"add" | "remove">("add");
  const [slab, setSlab] = useState<"5" | "12" | "18" | "28">("18");

  const a = parseNum(amount);
  let result = null;
  if (a.value !== null) {
    const entered = round2(a.value);
    const rate = Number(slab);
    const gst = round2(mode === "add" ? (entered * rate) / 100 : (entered * rate) / (100 + rate));
    const base = mode === "add" ? entered : entered - gst;
    const cgst = round2(gst / 2);
    result = { base, gst, total: base + gst, cgst, sgst: gst - cgst };
  }

  return (
    <Panel>
      <Choice
        legend="Calculation"
        options={[
          ["add", "Add GST"],
          ["remove", "Remove GST"],
        ]}
        value={mode}
        onChange={setMode}
      />
      <InputField
        label={mode === "add" ? "Amount before GST (₹)" : "Amount including GST (₹)"}
        value={amount}
        onChange={setAmount}
        error={a.error}
        hint={a.value !== null ? inr2(a.value) : undefined}
      />
      <Choice
        legend="GST rate"
        options={[
          ["5", "5%"],
          ["12", "12%"],
          ["18", "18%"],
          ["28", "28%"],
        ]}
        value={slab}
        onChange={setSlab}
      />
      <Results
        items={
          result && [
            mode === "add"
              ? ["Total including GST", inr2(result.total)]
              : ["Amount before GST", inr2(result.base)],
            mode === "add"
              ? ["Amount before GST", inr2(result.base)]
              : ["Total including GST", inr2(result.total)],
            [`GST (${slab}%)`, inr2(result.gst)],
            [`CGST (${Number(slab) / 2}%)`, inr2(result.cgst)],
            [`SGST (${Number(slab) / 2}%)`, inr2(result.sgst)],
          ]
        }
        note="CGST and SGST apply to sales within a state. For inter-state sales, the full GST amount is charged as IGST."
      />
    </Panel>
  );
}
