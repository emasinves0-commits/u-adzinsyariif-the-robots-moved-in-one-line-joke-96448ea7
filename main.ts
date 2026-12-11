// The Robots Moved In: One-Line Joke Contest — entry writer.
// Writes the single-line robot-takeover joke to entry.txt in the output dir.

import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Revision checkpoint entry: a kitchen robot taught to throw out expired
// food applies its freshness rule to a four-year-old sourdough starter —
// the takeover is the robot's classification rule outranking the owner's
// four years of care. Beats: taught rule -> literal classification ->
// irreversible loss named in the robot's own words.
const ENTRY =
  "I taught my kitchen robot to throw out expired food; it threw out my sourdough starter, aged 4 years, for being \"old dough\".";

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
