"use client";

import { useId, useState, useSyncExternalStore } from "react";
import { primaryButton, secondaryButton } from "./image-ui";
import { Checkbox, CopyButton, Panel } from "./ui";

const sets = {
  upper: { label: "Uppercase (A-Z)", characters: "ABCDEFGHIJKLMNOPQRSTUVWXYZ" },
  lower: { label: "Lowercase (a-z)", characters: "abcdefghijklmnopqrstuvwxyz" },
  numbers: { label: "Numbers (0-9)", characters: "0123456789" },
  symbols: { label: "Symbols (!@#$)", characters: "!@#$%^&*()-_=+[]{};:,.?/|" },
};
type SetName = keyof typeof sets;
const names = Object.keys(sets) as SetName[];
const LOOK_ALIKES = /[Il1|O0o]/g;

const defaults = { length: 16, upper: true, lower: true, numbers: true, symbols: true, noLookAlikes: false };
type Options = typeof defaults;

const pools = (o: Options) =>
  names
    .filter((name) => o[name])
    .map((name) => (o.noLookAlikes ? sets[name].characters.replace(LOOK_ALIKES, "") : sets[name].characters));

/** Unbiased random integer below `max`. A plain remainder would favour the first characters. */
function randomBelow(max: number) {
  const limit = 2 ** 32 - (2 ** 32 % max);
  const buffer = new Uint32Array(1);
  do crypto.getRandomValues(buffer);
  while (buffer[0] >= limit);
  return buffer[0] % max;
}

/** Includes at least one character of every chosen type, in random positions. */
function generate(o: Options) {
  const groups = pools(o);
  if (!groups.length) return "";
  const all = groups.join("");
  const characters = Array.from({ length: o.length }, (_, i) => {
    const from = groups[i] ?? all;
    return from[randomBelow(from.length)];
  });
  for (let i = characters.length - 1; i > 0; i--) {
    const j = randomBelow(i + 1);
    [characters[i], characters[j]] = [characters[j], characters[i]];
  }
  return characters.join("");
}

const levels = [
  { from: 0, label: "Weak", color: "bg-red-400" },
  { from: 50, label: "Fair", color: "bg-primary" },
  { from: 75, label: "Strong", color: "bg-accent" },
  { from: 100, label: "Very strong", color: "bg-emerald-400" },
];

function Generator({ live }: { live: boolean }) {
  const sliderId = useId();
  const [options, setOptions] = useState(defaults);
  const [passwords, setPasswords] = useState(() => [live ? generate(defaults) : ""]);

  const change = (next: Partial<Options>) => {
    const merged = { ...options, ...next };
    setOptions(merged);
    setPasswords((all) => all.map(() => generate(merged)));
  };
  const make = (count: number) => setPasswords(Array.from({ length: count }, () => generate(options)));

  const poolSize = pools(options).join("").length;
  const bits = poolSize ? Math.round(options.length * Math.log2(poolSize)) : 0;
  const strength = levels.filter((level) => bits >= level.from).length;
  const { label, color } = levels[strength - 1];

  return (
    <Panel>
      <ul className="space-y-3">
        {passwords.map((password, i) => (
          <li
            key={i}
            aria-label={`Password ${i + 1}`}
            className="flex flex-wrap items-center gap-3 rounded-2xl bg-primary/10 border border-primary/30 p-4"
          >
            <code className="flex-1 basis-48 min-w-0 min-h-7 text-lg font-bold text-text wrap-anywhere select-all">
              {password}
            </code>
            <CopyButton text={password} />
          </li>
        ))}
      </ul>

      <div>
        <div className="flex justify-between text-xs font-mono font-bold text-muted uppercase mb-2">
          <span>Strength</span>
          <span aria-live="polite">{poolSize ? label : "None"}</span>
        </div>
        <div
          role="meter"
          aria-label="Password strength"
          aria-valuemin={0}
          aria-valuemax={4}
          aria-valuenow={poolSize ? strength : 0}
          aria-valuetext={poolSize ? `${label}, about ${bits} bits` : "None"}
          className="grid grid-cols-4 gap-2"
        >
          {levels.map((level, i) => (
            <span
              key={level.label}
              className={`h-2 rounded-full transition-colors ${poolSize && i < strength ? color : "bg-text/10"}`}
            />
          ))}
        </div>
      </div>

      <div>
        <label htmlFor={sliderId} className="block text-xs font-mono font-bold text-muted uppercase mb-2">
          Length: {options.length} characters
        </label>
        <input
          id={sliderId}
          type="range"
          min={8}
          max={64}
          value={options.length}
          onChange={(e) => change({ length: Number(e.target.value) })}
          className="w-full h-8 accent-primary cursor-pointer"
        />
      </div>

      <fieldset className="min-w-0">
        <legend className="block text-xs font-mono font-bold text-muted uppercase mb-2">Include</legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {names.map((name) => (
            <Checkbox
              key={name}
              label={sets[name].label}
              checked={options[name]}
              onChange={(value) => change({ [name]: value })}
            />
          ))}
          <Checkbox
            label="Exclude look-alikes (I l 1 | O 0 o)"
            checked={options.noLookAlikes}
            onChange={(noLookAlikes) => change({ noLookAlikes })}
          />
        </div>
      </fieldset>
      {!poolSize && (
        <p role="alert" className="text-sm font-medium text-red-400">
          Choose at least one type of character.
        </p>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <button type="button" onClick={() => make(1)} disabled={!poolSize} className={primaryButton}>
          Generate password
        </button>
        <button type="button" onClick={() => make(5)} disabled={!poolSize} className={secondaryButton}>
          Generate 5 at once
        </button>
      </div>
      <p className="text-xs text-muted leading-relaxed">
        Made on your device with your browser&rsquo;s secure random generator. Passwords are never sent or saved, so
        copy yours before you leave.
      </p>
    </Panel>
  );
}

const noSubscribe = () => () => {};

/** The prerendered HTML must not contain a password, so the first one is made once the page is live. */
export default function PasswordGenerator() {
  const live = useSyncExternalStore(noSubscribe, () => true, () => false);
  return <Generator key={String(live)} live={live} />;
}
