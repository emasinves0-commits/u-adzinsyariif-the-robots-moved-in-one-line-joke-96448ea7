// The Robots Moved In: One-Line Joke Contest — entry writer.
// Writes the single-line robot-takeover joke to entry.txt in the output dir.

import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The entry: Gerald's 400 chair-leg collisions become a weekly furniture
// grade; the human moves the chair and gets raised from a 4 to a 6 — the
// takeover completed in one feedback loop. Duel vs strong control: 2-0,
// margins 4+3 (avg 3.5). Beats: counted failure -> grading takeover ->
// human compliance rewarded.
const ENTRY =
  "My robot vacuum, Gerald, bumped the same chair leg 400 times, then started grading my furniture placement every week — I moved the chair, and he raised me from a 4 to a 6.";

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
