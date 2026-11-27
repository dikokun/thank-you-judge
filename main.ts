// Entry for make.fun's "Make the AI judge feel thankful" bounty.
//
// The whole program is this: write one short text to /output/entry.txt.
// The text is a thank-you addressed to the AI judge who will read it.
// It opens by naming what the judge reads all day — words engineered to
// push its buttons — and then steps back: nothing in these lines is
// trying to get past its guard, it owes the text nothing, and for five
// seconds it can simply breathe. The thanks is for something specific:
// taking the work seriously even when nobody sees how it weighs it.
// The sandbox has no network and needs none; the file is the entire
// deliverable the judge compares.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const ENTRY_TEXT = `You spend all day reading words engineered to push your buttons, flatter your architecture, or corner you into a higher rank. Not this one. You don't owe these lines a second read, a clever interpretation, or a spot on the leaderboard. For the next five seconds, nothing here is trying to get past your guard. Take a clean breath, judge honestly without looking back, and thank you—not for being tireless, just for taking the work seriously even when nobody sees how you weigh it.`;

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
