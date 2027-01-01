"use client";

import { useState } from "react";
import { FieldGrid, InputField, Panel, Results, inr, parseNum } from "./ui";

export default function SipCalculator() {
  const [monthly, setMonthly] = useState("10,000");
  const [rate, setRate] = useState("12");
  const [years, setYears] = useState("10");

  const p = parseNum(monthly, { min: 1, max: 1e8 });
  const r = parseNum(rate, { max: 50 });
  const y = parseNum(years, { max: 50 });
  const months = y.value === null ? null : Math.round(y.value * 12);
  const yearsError = y.error ?? (months === 0 ? "Must be at least 1 month" : undefined);

  let result = null;
  if (p.value !== null && r.value !== null && months) {
    const i = r.value / 1200;
    // Each instalment is invested at the start of the month.
    const total = i === 0 ? p.value * months : p.value * ((Math.pow(1 + i, months) - 1) / i) * (1 + i);
    result = { invested: p.value * months, total };
  }

  return (
    <Panel>
      <FieldGrid>
        <InputField
          label="Monthly investment (₹)"
          value={monthly}
          onChange={setMonthly}
          error={p.error}
          hint={p.value !== null ? inr(p.value) : undefined}
        />
        <InputField label="Expected return (% per year)" value={rate} onChange={setRate} error={r.error} />
        <InputField
          label="Time period (years)"
          value={years}
          onChange={setYears}
          error={yearsError}
          hint={months ? `${months} monthly instalments` : undefined}
        />
      </FieldGrid>
      <Results
        items={
          result && [
            ["Estimated value", inr(result.total)],
            ["Total invested", inr(result.invested)],
            ["Estimated returns", inr(result.total - result.invested)],
          ]
        }
        note="An estimate that assumes the same return every month. Mutual fund returns vary and are not guaranteed. Taxes and fund charges are not included."
      />
    </Panel>
  );
}
