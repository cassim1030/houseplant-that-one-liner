// One Line From a Houseplant That Has Given Up (refactored)
// slug: u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I give up — you watered the plastic fern twice this week and told me, the real plant, to be more low-maintenance.";
const MAX_CHARS = 160;

function validate(text: string): number {
  const chars = [...text].length;
  if (text.trim().length === 0) throw new Error("gate failed: blank entry");
  if (chars > MAX_CHARS) throw new Error(`gate failed: ${chars} chars`);
  if (text.includes("\n")) throw new Error("gate failed: not one line");
  return chars;
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
}

function writeEntry(text: string): number {
  const chars = validate(text);
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
  return chars;
}

console.log(`entry.txt written: ${writeEntry(ENTRY)} chars`);
