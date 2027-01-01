"use client";

import { useState } from "react";
import { DAY, calendarDiff, formatDiff, parseDate, plural } from "./dates";
import { Checkbox, FieldGrid, InputField, Panel, Results, useToday, type ResultItem } from "./ui";

/** Monday to Friday, counting `from` but not `to`. */
function weekdays(from: number, to: number) {
  const days = Math.round((to - from) / DAY);
  let count = Math.floor(days / 7) * 5;
  for (let i = 0; i < days % 7; i++) {
    const day = new Date(from + i * DAY).getUTCDay();
    if (day !== 0 && day !== 6) count++;
  }
  return count;
}

export default function DateDifferenceCalculator() {
  const today = useToday();
  const [customStart, setCustomStart] = useState<string | null>(null);
  const [end, setEnd] = useState("");
  const [includeEnd, setIncludeEnd] = useState(false);
  const start = customStart ?? today;

  const a = parseDate(start);
  const b = parseDate(end);

  let items: ResultItem[] | null = null;
  let swapped = false;
  if (a.value !== null && b.value !== null) {
    swapped = a.value > b.value;
    const from = Math.min(a.value, b.value);
    const to = Math.max(a.value, b.value) + (includeEnd ? DAY : 0);
    const days = Math.round((to - from) / DAY);
    items = [
      ["Difference", plural(days, "day")],
      ["Years, months, days", formatDiff(calendarDiff(from, to))],
      ["Weeks and days", `${plural(Math.floor(days / 7), "week")}, ${plural(days % 7, "day")}`],
      ["Weekdays (Mon to Fri)", plural(weekdays(from, to), "day")],
    ];
  }

  return (
    <Panel>
      <FieldGrid>
        <InputField type="date" label="Start date" value={start} onChange={setCustomStart} error={a.error} />
        <InputField
          type="date"
          label="End date"
          value={end}
          onChange={setEnd}
          error={b.error}
          hint={swapped ? "This is before the start date, so we counted backwards." : undefined}
        />
      </FieldGrid>
      <Checkbox label="Include the last day in the count" checked={includeEnd} onChange={setIncludeEnd} />
      <Results items={items} note="Weekdays do not exclude public holidays." />
    </Panel>
  );
}
