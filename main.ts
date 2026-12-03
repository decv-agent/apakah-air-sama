import { mkdirSync, writeFileSync } from "node:fs";

const entryText = "Tidak: air di gelas menyelamatkan yang haus, air di paru-paru membunuh — H2O-nya sama, bedanya tempat parkirnya.";

if (entryText.length < 1 || entryText.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${entryText.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryText, "utf8");
