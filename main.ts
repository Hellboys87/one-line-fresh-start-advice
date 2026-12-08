// One Line, Anyone: Advice for a Fresh Start — make.fun entry.
// The whole entry is a single line of advice. This program writes it to
// a file named entry.txt in the output directory the grader points at
// with $MAKEFUN_OUTPUT_DIR (falling back to ./output).
// Output contract: entry.txt holds exactly the line below as UTF-8 text
// followed by one trailing newline — 85 bytes total, nothing else.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Pick one small thing you can finish today, and let finishing it be your fresh start.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
  // Create the output directory if it is missing; never remove it.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
