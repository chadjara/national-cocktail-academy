#!/usr/bin/env node
/**
 * Turns finished renders into the app's drink pictures:
 *
 *   node scripts/images/finish-drinks.mjs <folder of PNGs>
 *
 * Each <id>.png becomes a 1200px WebP and a 480px one in public/images/drinks/.
 */
import { mkdir, readdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const [folder] = process.argv.slice(2);
if (!folder) {
  console.error("Usage: node scripts/images/finish-drinks.mjs <folder of PNGs>");
  process.exit(1);
}
const outDir = fileURLToPath(new URL("../../public/images/drinks/", import.meta.url));
await mkdir(outDir, { recursive: true });

const files = (await readdir(folder)).filter((file) => file.endsWith(".png"));
for (const file of files) {
  const id = file.slice(0, -".png".length);
  const source = sharp(join(folder, file)).removeAlpha();
  await source
    .clone()
    .resize(1200)
    .webp({ quality: 80, effort: 6 })
    .toFile(join(outDir, `${id}.webp`));
  await source
    .clone()
    .resize(480)
    .webp({ quality: 76, effort: 6 })
    .toFile(join(outDir, `${id}-small.webp`));
}
console.log(`Wrote ${String(files.length)} drinks.`);
