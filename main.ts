// Bitcoin Prediction Price Tomorrow — entry program (Node 22, stdlib only, no network).
// Writes one short forecast for the close of 6 Dec 2026 (the day after entries
// close on 5 Dec 2026) to /output/entry.txt, as RULES.txt requires.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin closes 6 Dec at $49,800. The quantum-warning panic cut $59,415 to $52,033 (-11.6%) in a day; thin weekend liquidity, ETF outflows and Fed uncertainty into 9 Dec keep sellers in charge, breaking $52,000 then $50,000. Wrong if BTC reclaims $55,000.";

// Gate check (RULES.txt): entry must be UTF-8 text of 1 to 280 characters,
// not only white space. Fail loudly instead of writing an invalid entry.
const entryLength = [...ENTRY].length;
if (entryLength < 1 || entryLength > 280 || ENTRY.trim().length === 0) {
  console.error(
    `Invalid entry: ${entryLength} characters, must be 1 to 280 and not only white space.`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
