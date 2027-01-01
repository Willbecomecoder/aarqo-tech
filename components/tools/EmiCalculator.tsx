"use client";

import { useState } from "react";
import { Choice, FieldGrid, InputField, Panel, Results, inr, parseNum } from "./ui";

function amortize(principal: number, annualRate: number, months: number) {
  const r = annualRate / 1200;
  const emi = r === 0 ? principal / months : (principal * r) / (1 - Math.pow(1 + r, -months));
  const years: { principal: number; interest: number; balance: number }[] = [];
  let balance = principal;
  for (let m = 0; m < months; m++) {
    if (m % 12 === 0) years.push({ principal: 0, interest: 0, balance });
    const row = years[years.length - 1];
    const interest = balance * r;
    balance = m === months - 1 ? 0 : balance - (emi - interest);
    row.interest += interest;
    row.principal += emi - interest;
    row.balance = balance;
  }
  return { emi, total: emi * months, years };
}

export default function EmiCalculator() {
  const [amount, setAmount] = useState("25,00,000");
  const [rate, setRate] = useState("8.5");
  const [tenure, setTenure] = useState("20");
  const [unit, setUnit] = useState<"years" | "months">("years");

  const p = parseNum(amount, { min: 1, max: 1e10 });
  const r = parseNum(rate, { max: 100 });
  const t = parseNum(tenure, unit === "years" ? { max: 40 } : { max: 480 });
  const months = t.value === null ? null : Math.round(unit === "years" ? t.value * 12 : t.value);
  const tenureError = t.error ?? (months === 0 ? "Must be at least 1 month" : undefined);

  const loan = p.value !== null && r.value !== null && months ? amortize(p.value, r.value, months) : null;

  return (
    <Panel>
      <FieldGrid>
        <InputField
          label="Loan amount (₹)"
          value={amount}
          onChange={setAmount}
          error={p.error}
          hint={p.value !== null ? inr(p.value) : undefined}
        />
        <InputField label="Interest rate (% per year)" value={rate} onChange={setRate} error={r.error} />
        <InputField
          label={`Loan tenure (${unit})`}
          value={tenure}
          onChange={setTenure}
          error={tenureError}
          hint={months ? `${months} monthly payments` : undefined}
        />
        <Choice
          legend="Tenure in"
          options={[
            ["years", "Years"],
            ["months", "Months"],
          ]}
          value={unit}
          onChange={setUnit}
        />
      </FieldGrid>

      <Results
        items={
          loan && p.value !== null
            ? [
                ["Monthly EMI", inr(loan.emi)],
                ["Principal amount", inr(p.value)],
                ["Total interest", inr(loan.total - p.value)],
                ["Total payment", inr(loan.total)],
              ]
            : null
        }
        note="Reducing-balance EMI. Your lender may add processing fees or round the EMI differently."
      />

      {loan && (
        <div
          className="overflow-x-auto max-h-112 overflow-y-auto rounded-2xl border border-border focus-visible:outline-2 focus-visible:outline-primary"
          tabIndex={0}
          role="region"
          aria-label="Amortization summary by year"
        >
          <table className="w-full text-xs sm:text-sm text-right tabular-nums">
            <caption className="px-3 py-3 text-left text-xs font-mono font-bold text-muted uppercase">
              Amortization summary by loan year
            </caption>
            <thead className="sticky top-0 bg-surface text-muted">
              <tr>
                <th scope="col" className="px-3 py-3 text-left">Year</th>
                <th scope="col" className="px-3 py-3">Principal</th>
                <th scope="col" className="px-3 py-3">Interest</th>
                <th scope="col" className="px-3 py-3">Balance</th>
              </tr>
            </thead>
            <tbody>
              {loan.years.map((y, i) => (
                <tr key={i} className="border-t border-border text-text">
                  <th scope="row" className="px-3 py-3 text-left">{i + 1}</th>
                  <td className="px-3 py-3">{inr(y.principal)}</td>
                  <td className="px-3 py-3">{inr(y.interest)}</td>
                  <td className="px-3 py-3">{inr(y.balance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Panel>
  );
}
