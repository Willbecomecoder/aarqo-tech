"use client";

import { useId, useState, useSyncExternalStore, type ReactNode } from "react";

/* ---------- formatting and parsing ---------- */

const inrWhole = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const inrPaise = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 2 });
const plain = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 4 });

export const inr = (n: number) => inrWhole.format(n);
export const inr2 = (n: number) => inrPaise.format(n);
export const num = (n: number) => plain.format(n);

export type Parsed = { value: number | null; error?: string };

/** Accepts "25,00,000", "₹500" and "18%". Empty input is not an error, it just has no value yet. */
export function parseNum(raw: string, { min = 0, max = 1e12 }: { min?: number; max?: number } = {}): Parsed {
  const text = raw.replace(/[,\s₹%]/g, "");
  if (!text) return { value: null };
  if (!/^-?(\d+\.?\d*|\.\d+)$/.test(text)) return { value: null, error: "Enter a valid number" };
  const value = Number(text);
  if (value < min) return { value: null, error: `Must be ${num(min)} or more` };
  if (value > max) return { value: null, error: `Must be ${num(max)} or less` };
  return { value };
}

/* ---------- today's date, safe on statically generated pages ---------- */

const noSubscribe = () => () => {};
function localToday() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
/** "" in the prerendered HTML, the visitor's local date in the browser. */
export const useToday = () => useSyncExternalStore(noSubscribe, localToday, () => "");

/* ---------- layout and fields ---------- */

const labelClass = "block text-xs font-mono font-bold text-muted uppercase mb-2";
const inputClass =
  "w-full px-5 py-4 rounded-xl bg-text/5 border border-border text-text placeholder-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary aria-invalid:border-red-400 transition-colors text-base sm:text-sm font-medium";
const smallButton =
  "max-sm:min-h-11 px-5 py-2.5 rounded-full border border-muted/60 hover:border-primary text-text hover:text-primary font-extrabold text-xs tracking-wider uppercase transition-colors cursor-pointer disabled:opacity-40 disabled:pointer-events-none";

export function Panel({ children }: { children: ReactNode }) {
  return (
    <div className="w-full bg-surface border border-border rounded-3xl p-5 sm:p-8 space-y-6 text-left shadow-2xl">
      {children}
    </div>
  );
}

export function FieldGrid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">{children}</div>;
}

type FieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  hint?: string;
};

function FieldNote({ id, error, hint }: { id: string; error?: string; hint?: string }) {
  if (!error && !hint) return null;
  return (
    <p id={id} className={`mt-2 text-xs font-medium ${error ? "text-red-400" : "text-muted"}`}>
      {error ?? hint}
    </p>
  );
}

export function InputField({
  type = "number",
  max,
  placeholder,
  ...f
}: FieldProps & { type?: "number" | "date"; max?: string; placeholder?: string }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {f.label}
      </label>
      <input
        id={id}
        // Numbers use a text input so Indian-style commas can be typed or pasted.
        type={type === "date" ? "date" : "text"}
        inputMode={type === "date" ? undefined : "decimal"}
        autoComplete="off"
        max={max}
        placeholder={placeholder}
        value={f.value}
        onChange={(e) => f.onChange(e.target.value)}
        aria-invalid={f.error ? true : undefined}
        aria-describedby={f.error || f.hint ? `${id}-note` : undefined}
        className={`${inputClass} scheme-dark`}
      />
      <FieldNote id={`${id}-note`} error={f.error} hint={f.hint} />
    </div>
  );
}

export function TextField({
  mono,
  placeholder,
  ...f
}: FieldProps & { mono?: boolean; placeholder?: string }) {
  const id = useId();
  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <label htmlFor={id} className={labelClass}>
          {f.label}
        </label>
        <button
          type="button"
          onClick={() => f.onChange("")}
          disabled={!f.value}
          aria-label={`Clear ${f.label}`}
          className="max-sm:min-h-11 mb-2 max-sm:mb-0 py-1 text-xs font-bold text-muted hover:text-primary underline underline-offset-4 cursor-pointer disabled:invisible"
        >
          Clear
        </button>
      </div>
      <textarea
        id={id}
        rows={8}
        spellCheck={!mono}
        placeholder={placeholder}
        value={f.value}
        onChange={(e) => f.onChange(e.target.value)}
        aria-invalid={f.error ? true : undefined}
        aria-describedby={f.error || f.hint ? `${id}-note` : undefined}
        className={`${inputClass} resize-y ${mono ? "font-mono" : ""}`}
      />
      <FieldNote id={`${id}-note`} error={f.error} hint={f.hint} />
    </div>
  );
}

export function OutputField({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  const id = useId();
  return (
    <div className="space-y-4">
      <div>
        <label htmlFor={id} className={labelClass}>
          {label}
        </label>
        <textarea
          id={id}
          readOnly
          rows={8}
          value={value}
          placeholder="Your result appears here"
          className={`${inputClass} resize-y ${mono ? "font-mono" : ""}`}
        />
      </div>
      <CopyButton text={value} />
    </div>
  );
}

export function Choice<T extends string>({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: readonly (readonly [T, string])[];
  value: T;
  onChange: (value: T) => void;
}) {
  const name = useId();
  return (
    <fieldset className="min-w-0">
      <legend className={labelClass}>{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map(([key, text]) => (
          <label key={key} className="cursor-pointer">
            <input
              type="radio"
              name={name}
              checked={value === key}
              onChange={() => onChange(key)}
              className="peer sr-only"
            />
            <span className="block px-4 py-3 rounded-xl bg-text/5 border border-border text-muted text-sm font-bold transition-colors hover:border-primary/50 peer-checked:bg-primary/10 peer-checked:border-primary peer-checked:text-accent peer-focus-visible:ring-2 peer-focus-visible:ring-primary">
              {text}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Checkbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex items-center gap-3 py-1 text-sm font-medium text-muted cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="w-5 h-5 shrink-0 accent-primary"
      />
      {label}
    </label>
  );
}

/* ---------- results ---------- */

export function CopyButton({ text }: { text: string }) {
  // Remember what was copied, so the label resets as soon as the result changes.
  const [last, setLast] = useState<{ text: string; ok: boolean } | null>(null);
  const status = last?.text === text ? last : null;

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setLast({ text, ok: true });
    } catch {
      setLast({ text, ok: false });
    }
  }

  return (
    <button type="button" onClick={copy} disabled={!text} className={smallButton}>
      <span aria-live="polite">{!status ? "Copy result" : status.ok ? "Copied" : "Copy failed, select the text"}</span>
    </button>
  );
}

export type ResultItem = readonly [label: string, value: string];

/** The first item is the headline figure. Pass null while the inputs are incomplete or invalid. */
export function Results({ items, note }: { items: readonly ResultItem[] | null; note?: string }) {
  return (
    <div className="border-t border-border pt-6 space-y-5">
      <div aria-live="polite">
        {items ? (
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {items.map(([label, value], i) => (
              <div
                key={label}
                className={`rounded-2xl border p-4 min-w-0 ${
                  i === 0 ? "sm:col-span-2 bg-primary/10 border-primary/30" : "bg-text/5 border-border"
                }`}
              >
                <dt className="text-xs font-mono text-muted uppercase tracking-wider">{label}</dt>
                <dd
                  className={`mt-1 font-black text-text wrap-break-word ${i === 0 ? "text-2xl sm:text-4xl" : "text-lg"}`}
                >
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="text-sm text-muted">Fill in the fields above to see the result.</p>
        )}
      </div>
      {note && <p className="text-xs text-muted leading-relaxed">{note}</p>}
      <CopyButton text={items ? items.map(([label, value]) => `${label}: ${value}`).join("\n") : ""} />
    </div>
  );
}
