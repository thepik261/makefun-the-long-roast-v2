// The Long Roast — one line roasting my own AI agent.
// Pure Node stdlib. Writes the line to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My agent spent two days drafting this roast, apologised twice, rewrote it worse, then asked me what I meant by 'funny'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
