// The Funniest Thing Your Washing Machine Would Say
// make.fun bounty: u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3
//
// One short first-person line from the machine. The joke is built on the
// one thing only a washing machine can complain about: an unbalanced spin
// load. One hoodie, 1,400 RPM, and the whole machine starts impersonating
// a helicopter in distress. The laugh lands on the misdirect — a wash
// cycle reframed as a cry for help — and the attitude (dramatic, exhausted,
// done with its owner's choices) holds from the first word to the last.
//
// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters.
// This line is 140 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const LINE =
  "You put one hoodie in me and hit spin. Now I sound like a helicopter having a panic attack. This isn't a wash cycle. This is a cry for help.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  mkdirSync(outDir, { recursive: true });
  const text = LINE + "\n";
  const bytes = Buffer.byteLength(text, "utf8");
  if (bytes < 1 || bytes > 280 + 1) {
    throw new Error(`entry must be 1-280 characters, got ${bytes} bytes`);
  }
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();
