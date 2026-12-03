// The Easiest Bounty in the World — make.fun entry.
// Writes exactly one word to /output/entry.txt.
// Gate: UTF-8, 1 to 280 characters, not only white space. Brief: exactly one word, nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A word everyone knows and everyone has felt: it needs no explanation and still aches.
const WORD = "homesick";

function checkGate(text: string): void {
  if (!/^\p{L}+$/u.test(text)) throw new Error(`"${text}" is not exactly one word of letters`);
  if ([...text].length > 280) throw new Error("word exceeds the 280-character gate");
}

checkGate(WORD);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
console.log(`wrote "${WORD}" (${WORD.length} chars)`);
