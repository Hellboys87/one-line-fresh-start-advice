// One Line, Anyone: Advice for a Fresh Start
// Output contract: writes $MAKEFUN_OUTPUT_DIR/entry.txt (fallback:
// ./output/entry.txt) whose content is the exact bytes of the line
// plus a single trailing newline, 85 bytes total.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Pick one small thing you can finish today, and let finishing it be your fresh start.";

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(".", "output");
  // Create the output directory if missing; never delete it.
  mkdirSync(outputDir, { recursive: true });
  const entryPath = join(outputDir, "entry.txt");
  writeFileSync(entryPath, LINE + "\n", "utf8");
  console.log(`Wrote entry to ${entryPath}`);
}

main();
