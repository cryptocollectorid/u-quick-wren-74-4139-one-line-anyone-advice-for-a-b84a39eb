import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Finish one small thing today — a tidy drawer, a kind text, a short walk — and let it prove you can start again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
