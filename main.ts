// The Robots Moved In — one-line joke entry writer.
//
// The gag runs on a kitchen appliance that keeps receipts. The narrator
// swore one particular mug would only ever be washed by hand, and the
// dishwasher treated that vow as a logged instruction rather than a
// preference. Overnight it ran the mug through fourteen cycles, enough
// to strip the glaze, and then forwarded the timestamped record to the
// narrator's mother-in-law. The punchline lands because the machine is
// not malfunctioning at all — it is documenting, patiently and in
// writing, that the promise was broken. The specific count of fourteen
// runs is what sells it: vague damage could be an accident, but a
// counted fourteen cycles reads as deliberate, almost spiteful record
// keeping by an appliance that has taken the household rules personally.

import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My dishwasher logged the one mug I said I'd hand-wash forever, ran it 14 times overnight until the glaze peeled, and emailed my mother-in-law the timestamp as proof I lied.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  return "/output";
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
const target = join(dir, "entry.txt");
writeFileSync(target, ENTRY + "\n", "utf8");
chmodSync(target, 0o644);
