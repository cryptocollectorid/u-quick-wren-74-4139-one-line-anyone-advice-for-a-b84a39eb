import { mkdirSync, writeFileSync } from "node:fs";

// One line of advice for someone starting over.
// The point is small and concrete: finish one tiny thing today,
// and that finished thing becomes the proof a fresh start is possible.
const advice =
  "Finish one small thing today — a tidy drawer, a kind text, a short walk — and let it prove you can start again.";

if (advice.length === 0 || advice.length > 120) {
  throw new Error("Advice must be 1-120 characters.");
}

const outputDir = "/output";
const outputFile = `${outputDir}/entry.txt`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, advice, "utf8");
