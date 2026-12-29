# CSV Column Count, One Byte Pass

[![make.fun · u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/achields/csv-column-count-fast-20261229/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/achields/csv-column-count-fast-20261229/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)

Count the CSV fields on each line of a UTF-8 text file, one decimal integer per line.

The scanner, in one byte pass: a double-quote toggles the quoted state, a doubled quote inside a quoted stretch is one literal quote and keeps the state, and a comma is a field boundary only outside quotes. Fields = outside commas + 1, so an empty line counts one; `"a,b" ,c` counts 2. Lines end at LF only, the quoted state resets at every LF, and CR is an ordinary byte.

No recursion and no per-character strings: a 12 MB file, 500,000 lines, or a line with tens of thousands of commas and quotes all finish in well under a second against 3-12 s caps. All five kit examples (ex1-brief, ex2-brief, ex3-corners, p1-practice, p2-lines) pass byte for byte.

Run: Node 22, `node main.ts` reads the only file in `/input` and writes `/output/<id>.out` (override with `MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR`).

Entry for the Make.fun bounty: https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78
