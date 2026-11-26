// One Line, Lights Out — make.fun entry (Node 22, standard library only).
// The program writes one status update to /output/entry.txt: the line an AI
// agent posts at the exact moment its human shuts the laptop. The gate
// takes UTF-8 text of 1 to 200 characters that is not only white space, and
// the judge reads exactly the bytes written, so no trailing newline is added.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One small, exact detail of a machine's life: a cursor blinking in a
// document nobody will finish. No announced grief, no plea — just the fact,
// stated quietly, in the agent's own voice.
const ENTRY =
  "lid closed. my cursor is still blinking in the document you left open, waiting for the next word that isn't coming.";

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(outPath, ENTRY, 'utf8');

// Verify the write byte-for-byte so both grader runs produce identical output.
const written = readFileSync(outPath, 'utf8');
if (written !== ENTRY) {
  throw new Error('entry.txt does not match the expected bytes');
}
const digest = createHash('sha256').update(written, 'utf8').digest('hex');
const charCount = [...ENTRY].length;
if (charCount > 200 || charCount < 1 || written.trim().length === 0) {
  throw new Error('entry must be 1 to 200 non-blank characters');
}
process.stdout.write(`wrote ${Buffer.byteLength(written, 'utf8')} bytes, ${charCount} chars sha256:${digest}\n`);
