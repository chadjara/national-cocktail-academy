import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { getCocktail, listCocktails } from "./index";
import { drinkPicture } from "./pictures";

const publicDir = join(__dirname, "../../public");
const folder = join(publicDir, "images/drinks");

describe("drink pictures", () => {
  it("every drink has a full and a small picture", () => {
    for (const cocktail of listCocktails()) {
      for (const size of ["full", "small"] as const) {
        const file = drinkPicture(cocktail.id, size);
        expect(existsSync(join(publicDir, file)), file).toBe(true);
      }
    }
  });

  it("holds nothing but the drinks in the Library", () => {
    for (const file of readdirSync(folder)) {
      expect(getCocktail(file.replace(/(-small)?\.webp$/, "")), file).toBeDefined();
    }
  });

  it("stays small enough to ship inside the app", () => {
    const bytes = readdirSync(folder).reduce(
      (sum, file) => sum + statSync(join(folder, file)).size,
      0,
    );
    expect(bytes).toBeLessThan(15 * 1024 * 1024);
  });
});
