// Last Words at 1 Percent — entry program (program/v1, Node 22).
// Writes the phone's single last-words line to /output/entry.txt.
// The line is a fixed, hand-written constant: fully deterministic.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The chosen line: the phone dies mid-victory, mid-sentence, mid-scroll —
// a dramatic exit whose punchline is winning an argument in the group chat.
// No charger-begging, no promise to be good: a fresh angle, in the phone's
// own voice, with true phone details (scroll, group chat) and a tight
// three-beat escalation.
const LINE =
  "I always knew I'd go out at 1%: mid-sentence, mid-scroll, mid-argument I was winning in the group chat.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate self-check (mirrors the sealed scorer): 1–200 characters, a single
// line, not only white space. Fail loudly instead of writing a bad entry.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`entry is ${charCount} characters, must be 1-200`);
}
if (LINE.includes("\n") || LINE.includes("\r") || !/\S/.test(LINE)) {
  throw new Error("entry must be a single non-blank line");
}

// The grader always provides /output; only create it when it is missing
// (never chmod / mkdir / remove /output itself when it already exists).
if (!existsSync(outDir)) {
  mkdirSync(outDir, { recursive: true });
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
