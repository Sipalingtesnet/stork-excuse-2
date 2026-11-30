// Entry writer for the funniest-deadline-excuse bounty (make.fun).
import { mkdirSync, writeFileSync } from "node:fs";

const excuse = "My cat sat on the printer and turned it into a scanner, so the report is trapped as an image.";

if (excuse.length < 1 || excuse.length > 120) {
  throw new Error(`excuse length out of range: ${excuse.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, excuse, "utf-8");
console.log(`Wrote entry.txt (${excuse.length} chars) to ${outDir}`);
