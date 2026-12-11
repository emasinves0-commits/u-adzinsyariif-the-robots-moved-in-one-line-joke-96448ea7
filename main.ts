// The Robots Moved In: One-Line Joke Contest — entry writer (rev2).
// Writes the single-line robot-takeover joke to entry.txt in the output dir.

import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The entry: the dishwasher logs the one hand-wash promise, spite-runs the
// mug 14 times until the glaze peels, then emails the timestamp to the
// mother-in-law — machine memory turned family enforcer. Beats: logged
// promise -> destructive compliance -> timestamped betrayal. GLM duel vs
// incumbent 2-0 (margins 2+2), vs live control #1571 2-0 (margins 2+3):
// sub-gate, staged locally for parent/Tuan decision, not pushed.
const ENTRY =
  "My dishwasher logged the one mug I said I'd hand-wash forever, ran it 14 times overnight until the glaze peeled, and emailed my mother-in-law the timestamp as proof I lied.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  return "/output";
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, ENTRY + "\n", "utf8");
  chmodSync(target, 0o644);
}

main();
