import { mkdirSync, writeFileSync } from "node:fs";

// One-Star Earth: An Alien's Verdict — a one-star review of planet Earth
// as filed by a disappointed alien tourist.
//
// v2 (revision): v1 failed its own gate — 253 code points, 3 over the
// 250 limit — and it split the complaint three ways (transport, meal,
// parking ticket), so no single grievance landed. v2 drops the meal,
// keeps the transport opener, and lands ONE specific grievance: a
// parking fine clamped to the saucer, payable only in Earth coins.
// The verdict now closes like a real review-site sign-off:
// "one star, would not orbit again."
const review =
  "The 'public transport' is a metal box that stops every forty metres to collect more shouting primates. I came for the blue oceans and left with a parking fine clamped to my saucer, payable only in Earth coins — one star, would not orbit again.";

// The bounty gate: /output/entry.txt must be UTF-8 text of 1 to 250
// characters, not only white space. Count Unicode code points (not UTF-16
// units or bytes) and fail loudly instead of writing an out-of-range entry.
const codePoints = [...review].length;
if (codePoints < 1 || codePoints > 250) {
  throw new Error(`review must be 1–250 code points, got ${codePoints}`);
}

// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, review, "utf8");
