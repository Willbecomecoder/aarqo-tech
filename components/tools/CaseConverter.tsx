"use client";

import { useState } from "react";
import { Choice, OutputField, Panel, TextField } from "./ui";

const capitalize = (w: string) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();

/** Joins each line's words separately, so a pasted list stays a list. */
function joinWords(text: string, separator: string, format: (word: string, index: number) => string) {
  return text
    .split("\n")
    .map((line) =>
      (
        line
          .replace(/['’]/g, "")
          .replace(/([\p{Ll}\p{N}])(\p{Lu})/gu, "$1 $2")
          .replace(/(\p{Lu})(\p{Lu}\p{Ll})/gu, "$1 $2")
          .match(/[\p{L}\p{M}\p{N}]+/gu) ?? []
      )
        .map(format)
        .join(separator),
    )
    .join("\n");
}

const converters = {
  upper: (t: string) => t.toUpperCase(),
  lower: (t: string) => t.toLowerCase(),
  title: (t: string) =>
    t.toLowerCase().replace(/(^|[\s\-–—/(["“])(\p{L})/gu, (_, before, letter) => before + letter.toUpperCase()),
  sentence: (t: string) =>
    t
      .toLowerCase()
      .replace(/(^\s*|[.!?]\s+|\n\s*)(["“(]?)(\p{L})/gu, (_, before, quote, letter) => before + quote + letter.toUpperCase())
      .replace(/\bi\b(?!\.\w)/g, "I"),
  camel: (t: string) => joinWords(t, "", (w, i) => (i ? capitalize(w) : w.toLowerCase())),
  pascal: (t: string) => joinWords(t, "", capitalize),
  snake: (t: string) => joinWords(t, "_", (w) => w.toLowerCase()),
  kebab: (t: string) => joinWords(t, "-", (w) => w.toLowerCase()),
  constant: (t: string) => joinWords(t, "_", (w) => w.toUpperCase()),
};
type Case = keyof typeof converters;

const options: [Case, string][] = [
  ["upper", "UPPERCASE"],
  ["lower", "lowercase"],
  ["title", "Title Case"],
  ["sentence", "Sentence case"],
  ["camel", "camelCase"],
  ["pascal", "PascalCase"],
  ["snake", "snake_case"],
  ["kebab", "kebab-case"],
  ["constant", "CONSTANT_CASE"],
];

export default function CaseConverter() {
  const [text, setText] = useState("");
  const [target, setTarget] = useState<Case>("upper");

  return (
    <Panel>
      <TextField label="Your text" value={text} onChange={setText} placeholder="Type or paste your text here" />
      <Choice legend="Convert to" options={options} value={target} onChange={setTarget} />
      <OutputField label="Converted text" value={converters[target](text)} />
    </Panel>
  );
}
