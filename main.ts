import { mkdirSync, writeFileSync } from "node:fs";

const LAUGH_OFF_LINE =
  "My bank account and I are in a long-distance relationship: we barely talk, and it's always bad news.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LAUGH_OFF_LINE + "\n", "utf8");
