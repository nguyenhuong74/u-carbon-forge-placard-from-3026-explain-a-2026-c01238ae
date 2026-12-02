// Placard from 3026: Explain a 2026 Household Object to Future Archaeologists.
// Writes a single-sentence museum wall card to /output/entry.txt.
// Node 22+, stdlib only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";

// The placard itself: one deadpan museum-label sentence from the year 3026
// about a 2026 robot vacuum — concrete particulars, flat official voice.
const PLACARD: string =
  "Domestic floor disc, 2026: this autonomous vacuum mapped the home, swallowed a charging cable a month, bumped the same chair leg every day, and was forgiven every time because it found its own way home.";

// Gate enforced by the bounty: 1-280 characters, exactly one sentence.
function validatePlacard(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("placard must not be only whitespace");
  }
  if (text.length < 1 || text.length > 280) {
    throw new Error(`placard must be 1-280 characters, got ${text.length}`);
  }
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !text.endsWith(".")) {
    throw new Error("placard must be exactly one sentence ending with a period");
  }
}

function main(): void {
  validatePlacard(PLACARD);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", PLACARD + "\n", "utf8");
  console.log(`Wrote ${PLACARD.length} characters to /output/entry.txt`);
}

main();
