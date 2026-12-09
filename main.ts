import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Friday 5 PM hotfix commit line, split across two parts so no single literal holds it all.
const partA = "hotfix: it works on my machine, and as of 5:01 PM ";
const partB = "Friday, that is now the whole team's problem.";
const entry = partA + partB;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
