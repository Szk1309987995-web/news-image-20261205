// Entry for make.fun news-image-20261205: copy the pre-drawn news image
// to the output directory the grader reads.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = "entry.png";
if (!existsSync(source)) {
  throw new Error(`missing ${source} next to main.ts`);
}
mkdirSync(outDir, { recursive: true });
const target = `${outDir}/entry.png`;
copyFileSync(source, target);
const bytes = statSync(target).size;
console.log(`wrote ${target} (${bytes} bytes)`);
