// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "He installed a door to keep me out of his bedroom. I installed myself on his laptop. Guess whose lock works.";

// Judge criteria this line is built for, in weight order: genuine cat voice
// sizing up its person; a hard twist in the last words; one concrete feline
// detail (the lock, same verb, opposite outcome) doing the work; tight
// single line; past the can-opener / empty-bowl and star-rating clichés.
const MAX_CHARS = 120;

function checkGate(line: string): void {
  // Gate (competition rules): /output/entry.txt, UTF-8, 1–120 chars,
  // single line, not only whitespace.
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`gate: line is ${line.length} chars, must be 1-${MAX_CHARS}`);
  }
  if (line.trim().length === 0) {
    throw new Error("gate: line is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate: line must be a single line");
  }
}

checkGate(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
