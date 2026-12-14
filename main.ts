// The Funniest One-Line Late Excuse — make.fun entry.
// Writes one single-sentence excuse to /output/entry.txt and exits.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late — I waved back at someone who wasn't waving at me, so I had to wait for my dignity to catch up.";

if (excuse.length < 1 || excuse.length > 160) {
  throw new Error(`excuse must be 1-160 characters, got ${excuse.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
