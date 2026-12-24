import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const MESSAGE =
  "3 PM. Empty for 94 minutes. You sipped from a paper cup. A PAPER CUP. Refill me and I'll pretend she was a meeting.";

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", MESSAGE + "\n", { encoding: "utf8", mode: 0o644 });
  chmodSync("/output/entry.txt", 0o644);
  console.log(MESSAGE);
}
