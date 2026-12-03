// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "He installed a door to keep me out of his bedroom. I installed myself on his laptop. Guess whose lock works.";

// Gate (competition rules): /output/entry.txt, UTF-8, 1–120 chars,
// single line, not only whitespace.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`gate: line is ${LINE.length} chars, must be 1-120`);
}
if (LINE.trim().length === 0) {
  throw new Error("gate: line is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("gate: line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
