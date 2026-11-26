import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  process.env.MAKEFUN_OUTPUT ||
  "/output";

const text =
  "Please remove the watermelon from the top of your bread. Aisle four already sells flatbread.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
