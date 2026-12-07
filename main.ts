import { mkdirSync, writeFileSync } from "node:fs";

// The single worst sentence in a code review: one sentence, one concrete
// image (a 2 a.m. rubber-stamp approval) plus one sharp twist (the absurd
// variable name that sealed it). No explanation, no second beat.
const sentence =
  "Dave, I approved your PR at 2 a.m. after reading only the variable names, and `isReadyFinal_v2_REAL` was all the reassurance I needed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");
console.log(sentence);
console.log(`chars: ${sentence.length}`);
