import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I survived two weeks without water, but your neighbour's cat used my pot as a heated throne daily, so I chose dignity over photosynthesis.";

if (entry.length === 0 || entry.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${entry.length}`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (!entry.endsWith(".") || entry.split(".").length !== 2) {
  throw new Error("entry must be one sentence ending with a single period");
}
if (/https?:\/\/|@/.test(entry)) {
  throw new Error("entry must not contain links or account names");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "./output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");

console.log(JSON.stringify({ entry, characters: entry.length }));
