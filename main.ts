// The One-Sentence Dev Horror Story entry: writes one sentence (117
// characters, under the 200 limit), a real developer nightmare with a
// chilling ending, to /output/entry.txt. Deterministic: no clock, no
// randomness, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_LINE =
  "At 6 p.m. on Friday I typed rm -rf in the wrong terminal, and the only backup was a sticky note that said 'backups?'.";

// The gate only accepts 1–200 characters: fail loudly rather than ship an
// invalid entry if the line is ever edited past the limit.
function validateEntry(line: string): void {
  const chars = Array.from(line).length;
  const limits = { min: 1, max: 200 };
  if (chars < limits.min || chars > limits.max || line.trim().length === 0) {
    throw new Error(`entry line is ${chars} chars, limit is ${limits.max}`);
  }
}

validateEntry(ENTRY_LINE);

const outputDirectory = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(`${outputDirectory}/entry.txt`, ENTRY_LINE, "utf8");
