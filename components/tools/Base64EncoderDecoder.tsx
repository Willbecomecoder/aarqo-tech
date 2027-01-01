"use client";

import { useState } from "react";
import { Checkbox, Choice, OutputField, Panel, TextField } from "./ui";

// btoa and atob only handle Latin-1, so go through UTF-8 bytes to support Hindi, ₹ and emoji.
function encode(text: string, urlSafe: boolean) {
  let binary = "";
  for (const byte of new TextEncoder().encode(text)) binary += String.fromCharCode(byte);
  const base64 = btoa(binary);
  return urlSafe ? base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") : base64;
}

function decode(text: string): { output: string; error?: string } {
  const base64 = text.replace(/\s/g, "").replace(/-/g, "+").replace(/_/g, "/");
  let binary: string;
  try {
    binary = atob(base64);
  } catch {
    return { output: "", error: "This is not valid Base64. Check for missing or extra characters." };
  }
  try {
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return { output: new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes) };
  } catch {
    return { output: "", error: "Valid Base64, but it holds a file or other binary data, not text." };
  }
}

export default function Base64EncoderDecoder() {
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [text, setText] = useState("");
  const [urlSafe, setUrlSafe] = useState(false);

  const encoding = mode === "encode";
  const result: { output: string; error?: string } = encoding ? { output: encode(text, urlSafe) } : decode(text);

  return (
    <Panel>
      <Choice
        legend="Mode"
        options={[
          ["encode", "Encode"],
          ["decode", "Decode"],
        ]}
        value={mode}
        onChange={setMode}
      />
      <TextField
        mono
        label={encoding ? "Text to encode" : "Base64 to decode"}
        value={text}
        onChange={setText}
        error={result.error}
        placeholder={encoding ? "Type or paste text" : "Paste Base64, standard or URL-safe"}
      />
      {encoding && <Checkbox label="URL-safe output (no +, / or =)" checked={urlSafe} onChange={setUrlSafe} />}
      <OutputField mono label={encoding ? "Base64 result" : "Decoded text"} value={result.output} />
    </Panel>
  );
}
