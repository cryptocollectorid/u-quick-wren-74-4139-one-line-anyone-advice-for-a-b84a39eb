import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Finish one small thing today — a tidy drawer, a kind text, a short walk — and let that small win be your beginning.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
