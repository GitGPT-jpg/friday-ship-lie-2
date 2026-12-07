// SPDX-License-Identifier: MIT
// The Friday Ship Lie-Off — one line, 140 characters or fewer.
// Writes the entry line to entry.txt inside the harness output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The lie has three beats: the diff is tiny, the tests pass, and any
// fallout belongs to a future self who is rested and caffeinated.
const LINE =
  "It's only six lines, the tests are green, and if it breaks, Monday-me is a whole different person with a fresh coffee.";

// The gate accepts UTF-8 text of 1 to 140 characters, not only white
// space, and the judge reads it as a single line. Guard both here so a
// bad edit to LINE fails loudly instead of shipping an invalid entry.
const MAX_CHARS = 140;

function validate(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("entry line is empty");
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("entry line must be a single line");
  }
  if (/[\u0000-\u0008\u000B-\u001F\u007F]/.test(trimmed)) {
    throw new Error("entry line contains control characters");
  }
  const chars = [...trimmed].length;
  if (chars > MAX_CHARS) {
    throw new Error(`entry line is ${chars} characters, over the ${MAX_CHARS} cap`);
  }
  return trimmed;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), validate(LINE), "utf8");
