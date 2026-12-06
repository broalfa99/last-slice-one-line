// Last Slice, One Line — make.fun bounty entry
// Writes one line, in the voice of the last slice of pizza nobody took,
// to /output/entry.txt (gate: 1–140 characters of UTF-8 text, no trailing newline).
// The line: fridge light at 3 AM, false hope, then Dave — who takes the pickles, not the slice.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The fridge light came on at 3 AM and I, the last slice, braced for my moment. It was Dave. He took the pickles.";

// The gate requires 1–140 characters; fail loudly instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry is ${LINE.length} characters, outside the 1–140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
