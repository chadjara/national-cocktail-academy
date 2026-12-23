#!/usr/bin/env node
/**
 * Writes what render-drinks.py needs to draw every drink, worked out from the
 * Library's own specs, so a picture can't disagree with its recipe:
 *
 *   node scripts/images/export-drinks.mjs <drinks.json>
 *   python scripts/images/render-drinks.py <drinks.json> <out-dir>
 */
import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import { createServer } from "vite";

const [output] = process.argv.slice(2);
if (!output) {
  console.error("Usage: node scripts/images/export-drinks.mjs <drinks.json>");
  process.exit(1);
}

const server = await createServer({
  configFile: false,
  logLevel: "error",
  server: { middlewareMode: true },
  resolve: { alias: { "~": fileURLToPath(new URL("../../src", import.meta.url)) } },
});
try {
  const { listCocktails } = await server.ssrLoadModule("/src/content/index.ts");
  const { renderSpec } = await server.ssrLoadModule("/src/features/library/services/drink-art.ts");
  const drinks = listCocktails().map(renderSpec);
  await writeFile(output, JSON.stringify(drinks, null, 1));
  console.log(`Wrote ${String(drinks.length)} drinks.`);
} finally {
  await server.close();
}
