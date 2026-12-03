// Sell Sunscreen to a Vampire — one-liner entry.
// Deterministic: writes one fixed line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). The gate in RULES.txt requires
// 1–199 UTF-8 characters, not only whitespace, single line.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line: a salesman tells the story of Countess Mira, who tried one
// dab at 6:13 p.m. and walked into her own garden party in daylight —
// the neighbours still think she is just very pale and very punctual.
const LINE =
  "Listen, Countess Mira tried one dab at 6:13 p.m. and strolled into her own garden party — the neighbours still think she's just very pale and very punctual.";

// Gate: same limits the sealed scorer enforces (RULES.txt, "The gate").
const chars = [...LINE].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry must be 1-199 characters, got ${chars}`);
}
if (!LINE.trim()) {
  throw new Error('entry must not be only whitespace');
}
if (LINE.includes('\n') || LINE.includes('\r')) {
  throw new Error('entry must be a single line');
}

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(outPath, LINE, 'utf8');
// Read back and verify: the file on disk must be byte-identical to the line.
if (readFileSync(outPath, 'utf8') !== LINE) {
  throw new Error('entry.txt on disk does not match the line');
}
console.log(`wrote entry.txt (${chars} chars)`);
