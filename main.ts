import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Nightshift tagline for the make.fun bounty.
// 93 chars, 12 words. Deterministic: the entry is a constant string.
const TAGLINE =
  "Nightshift: the x402 economy, counted on-chain — wrong numbers included, corrected in public.";

// Gate self-check: the sealed scorer requires 1–100 chars, not only whitespace.
if (TAGLINE.length < 1 || TAGLINE.length > 100 || TAGLINE.trim().length === 0) {
  throw new Error(`tagline fails the gate: ${TAGLINE.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TAGLINE, "utf8");
