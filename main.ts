import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const TEXT =
  "One star. The locals queue for hours to stare at a glowing rectangle, then complain the sunset had no Wi-Fi.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");

// Read-back self-check: the file on disk must equal the picked text exactly.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== TEXT) {
  throw new Error("entry.txt does not match the picked text");
}
