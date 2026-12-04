import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const call = `SOL closes tomorrow near $70, pushing into the $70.87 resistance: the $62.35 bounce held on $7.6B of volume — 2.9x a normal day — while the wider market fell 3%. A daily close below $64.50 kills the call.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), call, "utf8");
