// Your Instant Noodles' One-Line Yelp Review of Your Life Choices
//
// Construction notes:
// - Voice: first person, a single pack of instant noodles reviewing its human.
// - Star rating folded into the voice up front: two stars — edible loyalty,
//   deducted for the hour, the sink, and the pattern.
// - Sharp detail from that particular night: third pack this week, boiled at
//   2:07 a.m., eaten over the sink to dodge washing a bowl, deadline at nine.
// - Landing turn: not a whine about being dinner, but a receipt — evidence
//   of every plan the human postponed, itemised in seasoning powder.
// - One line, 184 characters (limit 199), UTF-8, no trailing newline.
// - The receipt metaphor keeps it a review, not a complaint: the noodles
//   are rating the life choices, and the evidence is still warm.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "★★☆☆☆ Third pack this week, boiled at 2:07 a.m. and eaten over the sink to dodge washing a bowl, deadline glowing at nine. I'm not dinner; I'm the receipt for every plan you postponed.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");

console.log(`Wrote ${line.length} characters to ${join(outputDir, "entry.txt")}`);
