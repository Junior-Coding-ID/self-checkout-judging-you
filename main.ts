import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const answer = "You tapped your Visa on my scanner glass three times. Please put the chef's knife back.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.MAKEFUN_OUTPUT || "/output";
const cleanDir = outputDir.endsWith("/") ? outputDir.slice(0, -1) : outputDir;

mkdirSync(cleanDir, { recursive: true });
writeFileSync(cleanDir + "/entry.txt", answer, "utf8");

const written = readFileSync(cleanDir + "/entry.txt", "utf8");
if (written !== answer) {
  throw new Error("entry.txt does not match the expected answer");
}
