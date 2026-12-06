// Entry for make.fun's "One Emoji for the Market Today" bounty.
// This program writes exactly one emoji to /output/entry.txt: the
// roller coaster, for a market that slid from $1,614 to $1,245 and bounced
// back the same week. Picked for the market on 2026-12-06: a whipsaw day,
// up and down hard with no smooth ride in either direction. No words, no
// other characters.
// The output is deterministic: the same line is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `🎢`;

const codePoints = [...ENTRY];
if (ENTRY !== ENTRY.trim()) {
  throw new Error("Entry must be exactly one emoji, with no surrounding space.");
}
if (codePoints.length !== 1 || !/\p{Extended_Pictographic}/u.test(ENTRY)) {
  throw new Error("Entry must be exactly one emoji and nothing else.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry.txt (${ENTRY.length} characters).`);
