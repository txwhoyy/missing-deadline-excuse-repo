// The Missing Deadline Excuse-Off — make.fun entry
// Writes a single-sentence excuse (<= 30 words) to /output/entry.txt
// and validates it against the competition gate before writing.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I re-read the same spec fourteen times hoping the answer would change, and by the time I accepted it wouldn't, the deadline had already reported me missing.";

const MAX_WORDS = 30;
const OUTPUT_PATH = "/output/entry.txt";

function validate(line: string): void {
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("Excuse must not be empty or only whitespace.");
  }
  if (trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("Excuse must be exactly one line.");
  }
  if ([...trimmed].some((ch) => ch.charCodeAt(0) < 0x20 || ch.charCodeAt(0) === 0x7f)) {
    throw new Error("Excuse must not contain control characters.");
  }
  const words = trimmed.split(/\s+/).filter(Boolean);
  if (words.length > MAX_WORDS) {
    throw new Error(
      `Excuse is ${words.length} words, over the ${MAX_WORDS}-word limit.`,
    );
  }
  const sentenceEnders = (trimmed.match(/[.!?]/g) ?? []).length;
  if (sentenceEnders !== 1 || !trimmed.endsWith(".")) {
    throw new Error("Excuse must be exactly one sentence.");
  }
}

validate(EXCUSE);

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");
console.log(
  `Wrote ${EXCUSE.trim().split(/\s+/).length}-word excuse to ${OUTPUT_PATH}`,
);
