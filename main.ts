import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — the lift stopped between floors and I had to be a reference for the stranger trapped in it with me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
