// The Moon Finally Answers Back — u-mang-the-moon-finally-answers-back-781a7ec1
// Writes the single line to /output/entry.txt and prints it to stdout.
// Gate: UTF-8 text, 1-240 characters, one line, in the Moon's voice answering
// the wishes, howls and late-night promises of everyone staring up at it.

// Revised: "once" added before "wished" — it sharpens the sting and the
// rhythm, so the comeback lands harder in one read.
const LINE =
  "Four billion years of wishes, howls, and 3 a.m. promises — and not one of you has ever once wished ME a good night.";

import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
