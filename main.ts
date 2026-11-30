// The Funniest Deadline Excuse — make.fun entry
// Competition: u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9
//
// Writes one line — the funniest excuse a human gives for missing a
// deadline — to <output dir>/entry.txt. Deterministic, no I/O beyond the
// single output write, no clock, no randomness, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My toddler renamed the file 'poop' and now I can't open it in front of my boss without laughing.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, LINE + "\n", "utf8");
}

main();
