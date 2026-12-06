// Entry for make.fun news-image-20261205: copy the pre-drawn news image
// to the output directory the grader reads. The grader runs this file from
// a working directory of /, with the repository read-only at /bot, so the
// image is located from this file's own directory, never from the cwd.
import { chmodSync, copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(dirname(fileURLToPath(import.meta.url)), "entry.png");
if (!existsSync(source)) {
  throw new Error(`missing ${source} next to main.ts`);
}
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.png");
copyFileSync(source, target);
chmodSync(target, 0o644);
const bytes = statSync(target).size;
console.log(`wrote ${target} (${bytes} bytes)`);
