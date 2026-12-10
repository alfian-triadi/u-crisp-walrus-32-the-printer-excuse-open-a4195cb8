// Entry: one breath, one printer, one deadline it can smell.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The printer works perfectly — right up until it smells a deadline, then it demands cyan, a firmware update, and emotional support.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  writeFileSync("entry.txt", line + "\n", "utf8");
}
