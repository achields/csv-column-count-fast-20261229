// CSV column count, first-to-pass entry (Node 22, zero dependencies).
//
// The scanner the brief seals, in one byte pass: a double-quote toggles
// the quoted state, a doubled quote inside a quoted stretch is one
// literal quote and keeps the state, and a comma is a field boundary
// only outside quotes. Fields on a line = outside commas + 1, so an
// empty line counts one. Lines end at LF and nowhere else; the quoted
// state resets at every LF, and CR is an ordinary byte.
//
// That is the whole algorithm, which is the point: no recursion, no
// per-character strings, one Buffer in and one string of counts out.
// A 12 MB file, 500,000 lines, or a line carrying tens of thousands of
// commas and quotes all finish in a fraction of the 3-12 s caps.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const QUOTE = 34; // "
const COMMA = 44; // ,
const NEWLINE = 10; // LF

function countFieldsPerLine(data: Buffer): string {
  const counts: number[] = [];
  let boundaries = 0;
  let quoted = false;
  let lineHasBytes = false;

  for (let at = 0; at < data.length; at++) {
    const byte = data[at];
    if (byte === NEWLINE) {
      counts.push(boundaries + 1);
      boundaries = 0;
      quoted = false;
      lineHasBytes = false;
    } else if (byte === QUOTE) {
      lineHasBytes = true;
      if (quoted && data[at + 1] === QUOTE) {
        at++; // doubled quote: literal, state unchanged
      } else {
        quoted = !quoted;
      }
    } else {
      lineHasBytes = true;
      if (byte === COMMA && !quoted) boundaries++;
    }
  }
  // Sealed inputs end with a trailing LF; a final unterminated line
  // still gets its count rather than vanishing.
  if (lineHasBytes) counts.push(boundaries + 1);
  return counts.length ? counts.join("\n") + "\n" : "";
}

const inDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const names = readdirSync(inDir).filter((name) => !name.startsWith("."));
if (names.length !== 1) {
  throw new Error(`expected one input file, found ${names.length}`);
}
const stem = names[0].replace(/\.in$/, "");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, `${stem}.out`), countFieldsPerLine(readFileSync(join(inDir, names[0]))));
