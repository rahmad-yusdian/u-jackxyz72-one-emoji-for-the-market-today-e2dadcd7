// One emoji for the market today.
//
// Entry for the make.fun bounty "One Emoji for the Market Today".
// The market on 6 December 2026 is a bloodbath: ETH down about
// five percent on the day, hundreds of millions in liquidations,
// the tape red from open to close. One glyph says all of that
// at a glance, with no caption needed: a single drop of blood.
//
// Contract: `node main.ts` on Node 22+ writes /output/entry.txt
// holding exactly one emoji and nothing else — no words, no
// trailing newline — inside the 1 to 280 character gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The pick: 🩸 — the market is bleeding, and everyone watching
// the charts today knows it the moment they see this glyph.
const pick = "\u{1FA78}";

// Grapheme segmentation, so a multi-code-unit emoji still
// counts as one visible character.
const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
const glyphs = [...segmenter.segment(pick)].map((part) => part.segment);
if (glyphs.length !== 1) {
  throw new Error(`entry must be exactly one emoji, got ${glyphs.length} glyphs`);
}

// The single glyph must actually be an emoji, not a letter or digit.
const emojiPattern = /^\p{Extended_Pictographic}$/u;
if (!emojiPattern.test(glyphs[0])) {
  throw new Error("entry is not a single emoji");
}

// The sealed scorer only judges entries of 1 to 280 characters;
// one glyph is comfortably inside that gate by construction.
if ([...pick].length > 280) {
  throw new Error("entry exceeds the 280 character gate");
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
// Written byte for byte with no trailing newline: any extra
// character would break the "one emoji and nothing else" rule.
writeFileSync(outPath, pick, "utf8");
console.log(`wrote 1 emoji to ${outPath}: ${pick}`);
console.log("graphemes:", glyphs.length, "| code points:", [...pick].length);
