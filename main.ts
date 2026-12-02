import { mkdirSync, writeFileSync } from "node:fs";

const entryText = "Tidak: H2O-nya sama, tapi air sumur gratis, air galon bikin ngos-ngosan naik tangga kos, air botol di konser dua puluh ribu.";

if (entryText.length < 1 || entryText.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${entryText.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryText, "utf8");
