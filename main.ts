// Placard from 3026 — the hand-in program (Node 22, standard library only).
//
// The competition asks for one deadpan museum wall card: a single sentence
// explaining an ordinary 2026 household object to future archaeologists.
// This program writes exactly that sentence to /output/entry.txt — nothing
// else, no network, no clock, no randomness. The text is fixed in this file,
// so every run produces byte-identical output.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The placard. One sentence, 148 characters, plain ASCII.
// Object: the air fryer — the countertop appliance that defined 2020s home
// cooking. Specifics a 3026 reader would need: it is a basket, it cooks with
// blasted hot air, it turns frozen food crisp. The joke is the human habit
// around it: praised at every meal, cleaned by nobody — stated flat, the way
// a real museum label states a fact, with no wink and no second sentence.
const PLACARD =
  'Air fryer, 2026: a countertop basket that blasted frozen food with hot air until it was crisp, praised daily by its owners, cleaned by none of them.';

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only white space. Refuse loudly here rather than hand the
// grader an invalid file.
if (PLACARD.length < 1 || PLACARD.length > 280 || PLACARD.trim().length === 0) {
  console.error(
    `main.ts: placard fails the gate: ${PLACARD.length} characters (must be 1-280, non-blank)`,
  );
  process.exitCode = 1;
} else {
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, 'entry.txt'), PLACARD, 'utf8');
  console.log(`main.ts: wrote entry.txt (${PLACARD.length} characters)`);
}
