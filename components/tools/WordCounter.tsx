"use client";

import { useState } from "react";
import { Panel, Results, TextField, num } from "./ui";

const hasText = (s: string) => /[\p{L}\p{N}]/u.test(s);

function readTime(words: number, perMinute: number) {
  if (!words) return "0 sec";
  const seconds = Math.ceil((words / perMinute) * 60);
  return seconds < 60 ? `${seconds} sec` : `${Math.floor(seconds / 60)} min ${seconds % 60} sec`;
}

export default function WordCounter() {
  const [text, setText] = useState("");

  const words = text.split(/\s+/).filter(hasText).length;
  // "।" ends a sentence in Hindi and other Indian languages.
  const sentences = text.split(/[.!?।]+(?=\s|$)|\n+/).filter(hasText).length;
  const paragraphs = text.split(/\n\s*\n/).filter(hasText).length;

  return (
    <Panel>
      <TextField label="Your text" value={text} onChange={setText} placeholder="Type or paste your text here" />
      <Results
        items={[
          ["Words", num(words)],
          ["Characters", num([...text].length)],
          ["Characters without spaces", num([...text.replace(/\s/g, "")].length)],
          ["Sentences", num(sentences)],
          ["Paragraphs", num(paragraphs)],
          ["Reading time", readTime(words, 200)],
          ["Speaking time", readTime(words, 130)],
        ]}
        note="Based on reading 200 words and speaking 130 words per minute. A blank line starts a new paragraph."
      />
    </Panel>
  );
}
