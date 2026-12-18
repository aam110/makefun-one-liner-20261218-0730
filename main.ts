// Umbrella Excuse — a one-line entry for the make.fun bounty.
// Writes the entry line to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "I didn't vanish — after you used me to fish your keys from under the sofa, poke the elevator button, and threaten a goose, I realized I was hired for rain, not whatever that was.";

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), ENTRY_LINE + "\n", "utf8");
}

main();
