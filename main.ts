// Placard from 3026 — a museum wall label for a 2026 household object.
//
// The program writes one fixed sentence to the output file: a deadpan label
// explaining the air fryer to archaeologists a thousand years from now.
// Deterministic: no network, no clock, no randomness. Every run is
// byte-identical.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The placard text: exactly one sentence, 148 characters, plain ASCII.
const TEXT =
  "Air fryer, 2026: a countertop basket that blasted frozen food with hot air until it was crisp, praised daily by its owners, cleaned by none of them.";

// The sealed gate: an entry must be 1-280 characters, valid UTF-8, and
// more than whitespace.
const MAX_CHARS = 280;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    fail(`text must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    fail("text must not be only whitespace");
  }
  // The placard is one line on the wall: no line breaks inside the text.
  if (text.includes("\n") || text.includes("\r")) {
    fail("text must be a single line with no line breaks");
  }
  // A JS string can hold lone surrogates, which are not valid UTF-8.
  // Encoding and decoding must round-trip exactly.
  const encoded = Buffer.from(text, "utf8");
  if (encoded.toString("utf8") !== text) {
    fail("text must be valid UTF-8");
  }
}

function main(): void {
  validate(TEXT);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, TEXT, "utf8");

  // Verify the write: the bytes on disk must be exactly the validated text.
  // A partial write or a stray newline would silently corrupt the entry.
  const written = readFileSync(outPath, "utf8");
  if (written !== TEXT) {
    fail(`verification failed: ${outPath} does not match the placard text`);
  }

  console.log(`Wrote ${TEXT.length} characters to ${outPath}`);
}

main();
