"use client";

import { useState } from "react";
import { DAY, addMonths, calendarDiff, formatDate, formatDiff, parseDate, plural } from "./dates";
import { FieldGrid, InputField, Panel, Results, useToday, type ResultItem } from "./ui";

export default function AgeCalculator() {
  const today = useToday();
  const [dob, setDob] = useState("");
  const [customDate, setCustomDate] = useState<string | null>(null);
  const onDate = customDate ?? today;

  const from = parseDate(dob, 1900);
  const to = parseDate(onDate, 1900);
  const order =
    from.value !== null && to.value !== null && from.value > to.value
      ? "Date of birth must be on or before the age date"
      : undefined;

  let items: ResultItem[] | null = null;
  if (from.value !== null && to.value !== null && !order) {
    const age = calendarDiff(from.value, to.value);
    const isBirthday = age.years > 0 && age.months === 0 && age.days === 0;
    const next = addMonths(from.value, (age.years + 1) * 12);
    const days = Math.round((to.value - from.value) / DAY);
    items = [
      ["Age", formatDiff(age)],
      ["Total months", plural(age.years * 12 + age.months, "month")],
      ["Total weeks", plural(Math.floor(days / 7), "week")],
      ["Total days", plural(days, "day")],
      ["Born on", formatDate(from.value)],
      [
        "Next birthday",
        `${isBirthday ? "Birthday on this date! Next: " : ""}${formatDate(next)} (in ${plural(Math.round((next - to.value) / DAY), "day")})`,
      ],
    ];
  }

  return (
    <Panel>
      <FieldGrid>
        <InputField
          type="date"
          label="Date of birth"
          value={dob}
          onChange={setDob}
          max={onDate || undefined}
          error={from.error ?? order}
        />
        <InputField
          type="date"
          label="Age on this date"
          value={onDate}
          onChange={setCustomDate}
          error={to.error}
          hint="Set to today. Change it for exam or job cut-off dates."
        />
      </FieldGrid>
      <Results
        items={items}
        note={dob.endsWith("-02-29") ? "In non-leap years, a 29 February birthday is counted on 28 February." : undefined}
      />
    </Panel>
  );
}
