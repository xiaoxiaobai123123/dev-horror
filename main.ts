// One developer horror story in a single sentence, written by this file.
// The output is fixed: no clock, no network, no randomness involved.
import * as fs from "node:fs";

const NIGHTMARE =
  "At 6 p.m. on Friday I typed rm -rf in the wrong terminal, and the only backup was a sticky note that said 'backups?'.";

function check(s: string): void {
  const len = Array.from(s).length;
  if (len < 1 || len > 200) {
    throw new Error(`bad story: ${len} chars`);
  }
}
check(NIGHTMARE);

const folder = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(folder, { recursive: true });
fs.writeFileSync(folder + "/entry.txt", NIGHTMARE, "utf8");
