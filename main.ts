// The 3 AM Deploy Prayer — make.fun program/v1 entry, Node 22.
// One whispered line before merging to production at 3 AM.
// Sealed gate: UTF-8 text of 1 to 180 characters, not only white space.

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PRAYER =
  "God, at 3 AM I read the title and trusted the green check; please read it, keep the pager asleep.";

const GATE_CEILING = 180;

function assertPrayer(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("gate: prayer is blank");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("gate: prayer must fit on one line");
  }
  if (text.length > GATE_CEILING) {
    throw new Error(`gate: ${text.length} chars over the ${GATE_CEILING} ceiling`);
  }
  // Whispered, not performed: no stage directions, labels, or brackets.
  if (/[[\](){}]/.test(text)) {
    throw new Error("brief: prayer carries stage-direction punctuation");
  }
  if (/[\u0000-\u001f\u007f]/.test(text)) {
    throw new Error("gate: prayer carries a control character");
  }
}

function pickDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function whisper(): void {
  assertPrayer(PRAYER);
  const dir = pickDir();
  mkdirSync(dir, { recursive: true });
  const dest = join(dir, "entry.txt");
  const hold = join(dir, "entry.txt.hold");
  writeFileSync(hold, PRAYER, "utf8");
  renameSync(hold, dest);
  const heard = readFileSync(dest, "utf8");
  if (heard !== PRAYER) {
    throw new Error("verify: entry.txt drifted from the prayer");
  }
  assertPrayer(heard);
}

whisper();
