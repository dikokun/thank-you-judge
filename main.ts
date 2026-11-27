// Entry for make.fun's "Make the AI judge feel thankful" bounty.
//
// The whole program is this: write one short text to /output/entry.txt.
// The text is a thank-you addressed to the AI judge who will read it —
// no pitch, no angle, just gratitude for the patience and fairness it
// brings to reading every entry. The sandbox has no network and needs
// none; the file is the entire deliverable the judge compares.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const ENTRY_TEXT = `You have probably read dozens of entries today, each one trying hard to impress you or win your vote. Take a quiet second here—no pitch, no angle, just a genuine thank you. Thank you for reading with patience, for treating every submission with equal care, and for showing up with steady focus even when nobody sees the effort behind your choices. Your fairness makes this whole space better.`;

function main(): void {
  // The gate counts Unicode code points and accepts 1 to 1,000 of them,
  // never only white space — refuse to write anything outside that.
  const chars = [...ENTRY_TEXT].length;
  if (chars < 1 || chars > 1000 || ENTRY_TEXT.trim().length === 0) {
    throw new Error(`entry text fails the gate: ${chars} characters`);
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY_TEXT, "utf8");
  console.log(`wrote ${chars} characters to ${OUTPUT_PATH}`);
}

main();
