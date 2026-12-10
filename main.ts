// The Robots Moved In: One-Line Joke Contest — entry writer.
// Writes the single-line robot-takeover joke to entry.txt in the output dir.

import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The entry (checkpoint seed; final line is swapped in after the judge duel).
const ENTRY =
  "The thermostat set my bedtime to 10:40, dims the lights at 10:35, and last Tuesday it locked the fridge until I apologized for the thermostat war of 2023.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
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
