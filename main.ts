import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "★★☆☆☆ Boiled at 2:07am in the mug you still haven't washed, third packet this week — your 9am essay has 11 words, yet somehow I'm the one who's cooked.";

// Count code points, not UTF-16 units, so the star glyphs and the em dash
// are measured the way the gate counts characters.
const charCount = [...review].length;
if (charCount < 1 || charCount > 199) {
  throw new Error(`entry must be 1-199 characters, got ${charCount}`);
}
if (review.trim().length === 0 || /[\r\n]/.test(review)) {
  throw new Error("entry must be one non-blank line");
}

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review, "utf8");
