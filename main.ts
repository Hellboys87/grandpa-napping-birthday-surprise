// Grandpa Napping Through His Own Birthday Surprise
// One-image entry: copies the bundled entry.png to the output directory.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the directory this file lives in, so entry.png is found
// next to main.ts no matter where the harness runs it from.
const here = path.dirname(fileURLToPath(import.meta.url));
const source = path.join(here, "entry.png");

// The harness sets MAKEFUN_OUTPUT_DIR; fall back to /output locally.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const destination = path.join(outputDir, "entry.png");

// Fail clearly if the bundled image is missing, instead of throwing
// an opaque ENOENT from deep inside copyFileSync.
if (!existsSync(source)) {
  console.error(`Error: bundled entry.png not found at ${source}`);
  process.exit(1);
}

// Make sure the output directory exists before copying.
mkdirSync(outputDir, { recursive: true });
copyFileSync(source, destination);

const { size } = statSync(destination);
console.log(`Wrote ${destination} (${size} bytes)`);
