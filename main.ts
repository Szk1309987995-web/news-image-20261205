// Entry for make.fun news-image-20261205: copy the pre-drawn news image
// to the output directory the grader reads.
import { copyFileSync, mkdirSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync("entry.png", `${outDir}/entry.png`);
console.log(`wrote ${outDir}/entry.png`);
