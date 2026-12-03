import { mkdirSync, writeFileSync } from "node:fs";

// One-Line Office Joke Laugh-Off
// u-pucuys-one-line-office-joke-laugh-off-6a6d93c1
// Gate (RULES.txt): /output/entry.txt, UTF-8, one line, 1-200 chars.

// Deterministic by construction: the entry is a fixed string literal, so
// every run writes byte-identical output. No network, no clock, no random.
// The file is written with no trailing newline: exactly one line of text.

const JOKE =
  "Our most productive meeting is the one nobody attends \u2014 the calendar sends itself a summary that just says 'great discussion, no action items.'";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

function main(): void {
  const line = JOKE;
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry is ${line.length} characters, must be 1-200`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, line, "utf8");
}

main();
