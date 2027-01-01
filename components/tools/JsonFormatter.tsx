"use client";

import { useMemo, useState } from "react";
import { Checkbox, Choice, OutputField, Panel, TextField } from "./ui";

/** Removes commas that sit directly before } or ], ignoring any inside strings. */
function removeTrailingCommas(text: string) {
  let removed = 0;
  const clean = text.replace(/"[^"\\]*(?:\\[\s\S][^"\\]*)*"|,(?=\s*[}\]])/g, (match, offset: number) => {
    if (match !== ",") return match;
    let i = offset - 1;
    while (i >= 0 && /\s/.test(text[i])) i--;
    if (i < 0 || "[{,:".includes(text[i])) return match; // "[,]" is a real error, not a trailing comma
    removed++;
    return " "; // same length, so error positions still match the input
  });
  return { clean, removed };
}

/**
 * Re-indents already validated JSON token by token. JSON.stringify(JSON.parse()) would silently
 * round long numbers such as 16+ digit IDs and drop duplicate keys.
 */
function layout(json: string, indent: string) {
  const tokens = json.match(/"[^"\\]*(?:\\[\s\S][^"\\]*)*"|[{}[\]:,]|[^\s{}[\]:,"]+/g) ?? [];
  if (!indent) return tokens.join("");
  const out: string[] = [];
  let depth = 0;
  const newline = () => out.push("\n", indent.repeat(depth));
  tokens.forEach((token, i) => {
    if (token === "{" || token === "[") {
      out.push(token);
      depth++;
      if (tokens[i + 1] !== "}" && tokens[i + 1] !== "]") newline();
    } else if (token === "}" || token === "]") {
      depth--;
      if (tokens[i - 1] !== "{" && tokens[i - 1] !== "[") newline();
      out.push(token);
    } else if (token === ",") {
      out.push(token);
      newline();
    } else {
      out.push(token === ":" ? ": " : token);
    }
  });
  return out.join("");
}

/** Finds the first offending character, because browsers often leave the position out of the error. */
function errorOffset(text: string) {
  const token =
    /[ \t\r\n]*("[^"\\\x00-\x1f]*(?:\\(?:["\\/bfnrt]|u[\da-fA-F]{4})[^"\\\x00-\x1f]*)*"|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?(?![\w.])|true|false|null|[{}[\]:,])/y;
  const stack: string[] = [];
  let expect: "value" | "first" | "key" | "colon" | "next" = "value";
  let end = 0;
  for (let match = token.exec(text); match; match = token.exec(text)) {
    const t = match[1];
    const parent = stack[stack.length - 1];
    const isClose = t === (parent === "{" ? "}" : "]") && stack.length > 0;
    if (isClose && (expect === "first" || expect === "next")) {
      stack.pop();
      expect = "next";
    } else if (expect === "next") {
      if (t !== "," || !parent) break;
      expect = parent === "{" ? "key" : "value";
    } else if (expect === "colon") {
      if (t !== ":") break;
      expect = "value";
    } else if (expect === "key" || (expect === "first" && parent === "{")) {
      if (t[0] !== '"') break;
      expect = "colon";
    } else if (t === "{" || t === "[") {
      stack.push(t);
      expect = "first";
    } else if ("}]:,".includes(t)) {
      break;
    } else {
      expect = "next";
    }
    end = token.lastIndex;
  }
  while (end < text.length && /\s/.test(text[end])) end++;
  return end;
}

function describeError(error: unknown, text: string) {
  const message = (error instanceof Error ? error.message : "syntax error").replace(/ (?:in JSON )?at position .*$/, "");
  const before = text.slice(0, errorOffset(text)).split("\n");
  return `Invalid JSON at line ${before.length}, column ${before[before.length - 1].length + 1}: ${message}`;
}

const indents = { "2": "  ", "4": "    ", tab: "\t", min: "" };

export default function JsonFormatter() {
  const [input, setInput] = useState("");
  const [format, setFormat] = useState<keyof typeof indents>("2");
  const [fixCommas, setFixCommas] = useState(true);

  const result = useMemo<{ output: string; error?: string; hint?: string }>(() => {
    if (!input.trim()) return { output: "" };
    const { clean, removed } = fixCommas ? removeTrailingCommas(input) : { clean: input, removed: 0 };
    try {
      JSON.parse(clean);
    } catch (error) {
      return { output: "", error: describeError(error, clean) };
    }
    return {
      output: layout(clean, indents[format]),
      hint: removed ? `Valid JSON after removing ${removed} trailing comma${removed === 1 ? "" : "s"}` : "Valid JSON",
    };
  }, [input, format, fixCommas]);

  return (
    <Panel>
      <TextField
        mono
        label="JSON input"
        value={input}
        onChange={setInput}
        error={result.error}
        hint={result.hint}
        placeholder={'{"name": "Asha", "city": "Pune",}'}
      />
      <Choice
        legend="Output format"
        options={[
          ["2", "2 spaces"],
          ["4", "4 spaces"],
          ["tab", "Tabs"],
          ["min", "Minify"],
        ]}
        value={format}
        onChange={setFormat}
      />
      <Checkbox label="Remove trailing commas" checked={fixCommas} onChange={setFixCommas} />
      <OutputField mono label={format === "min" ? "Minified JSON" : "Formatted JSON"} value={result.output} />
    </Panel>
  );
}
