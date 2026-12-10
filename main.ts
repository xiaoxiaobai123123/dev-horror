// The One-Sentence Dev Horror Story entry: writes one sentence (137
// characters, under the 200 limit), a real developer nightmare with a
// chilling ending, to /output/entry.txt. Deterministic: no clock, no
// randomness, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "On Friday at 6 p.m. I deployed to production, the database had no backup, and the only error message was the one I had written as a joke.";

// The gate only accepts 1–200 characters: fail loudly rather than ship an
// invalid entry if the line is ever edited past the limit.
const MAX_CHARS = 200;
if ([...LINE].length < 1 || [...LINE].length > MAX_CHARS) {
  throw new Error(`entry line is ${[...LINE].length} chars, limit is ${MAX_CHARS}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
