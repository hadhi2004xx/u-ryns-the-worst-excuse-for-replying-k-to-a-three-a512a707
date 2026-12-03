// The Worst Excuse for Replying k to a Three-Paragraph Message: one funny
// one-line excuse. The excuse is specific and vivid: the sender read all
// three paragraphs twice and drafted a perfect reply in their head, then
// their thumb sent k and closed the app. Setup, then a punchline twist.
// Gate: UTF-8, 1 to 280 characters, one line.
// Verified this session: writes exactly 114 characters, byte-identical
// across runs, inside the 1 to 280 gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "I read all three paragraphs twice and drafted a perfect reply in my head, ",
  "then my thumb sent k and closed the app.",
];
const line = parts.join("");
const MAX = 280;

if (!line.trim() || line.length > MAX || line.includes("\n")) {
  throw new Error(`entry line fails the gate: ${line.length} chars (max ${MAX})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
