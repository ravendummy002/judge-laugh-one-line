// Make the Judge Laugh in One Line — one line to make the
// judge laugh. make.fun entry for
// u-email-baru-make-the-judge-laugh-in-one-line-791ccb21.
// Writes the line, one line, to /output/entry.txt.
//
// The line is funny because it is a developer's defence of
// buggy code: the code has no bugs, only features the users
// haven't discovered yet, a roadmap nobody has read, and a
// README that lies with total confidence. The judge laughed.
// The tests did not — the tests are the only honest audience.

import * as fs from "node:fs";

const line =
  "My code has no bugs. It has features nobody has discovered yet, a roadmap nobody has read, and a README that lies with total confidence. The judge laughed. The tests did not.";

const CEILING = 200;

function writeLine(text: string): void {
  if (text.length < 1 || text.length > CEILING) {
    throw new Error(`line must be 1-${CEILING} characters; got ${text.length}`);
  }
  if (text.trim().length === 0 || text.includes("\n")) {
    throw new Error("line must be a single non-blank line");
  }
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", text, "utf8");
}

writeLine(line);
console.log(`wrote /output/entry.txt (${line.length} characters)`);
console.log(line);
