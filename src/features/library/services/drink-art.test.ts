import { describe, expect, it } from "vitest";

import { getCocktail, listCocktails, listIngredients } from "~/content";
import { ingredientColors } from "~/content/ingredient-colors";

import { drinkArt, garnishSprites, renderSpec } from "./drink-art";

describe("drink illustrations", () => {
  it("every ingredient has a color", () => {
    for (const ingredient of listIngredients()) {
      expect(ingredientColors[ingredient.id], ingredient.id).toBeDefined();
    }
  });

  it("every drink's garnish turns into something to draw", () => {
    for (const cocktail of listCocktails()) {
      if (cocktail.garnish === null) continue;
      expect(
        garnishSprites(cocktail.garnish).length,
        `${cocktail.id}: ${cocktail.garnish}`,
      ).toBeGreaterThan(0);
    }
  });

  it("gives every drink a valid look to render", () => {
    for (const cocktail of listCocktails()) {
      const { color, strength, cloud, layers = [], art } = renderSpec(cocktail);
      for (const hex of [color, ...layers.map(([, layer]) => layer)])
        expect(hex, cocktail.id).toMatch(/^#[0-9a-f]{6}$/);
      expect(strength, cocktail.id).toBeGreaterThan(0);
      expect(cloud, cocktail.id).toBeGreaterThanOrEqual(0);
      expect(cloud, cocktail.id).toBeLessThanOrEqual(1);
      expect(art.glass).toBe(cocktail.glass);
    }
  });

  it("floats what the recipe floats: rum over ginger beer, red wine over the sour", () => {
    const top = (id: string) =>
      renderSpec(getCocktail(id) ?? (undefined as never)).layers?.at(-1)?.[1];
    expect(top("dark-n-stormy")).toBe(ingredientColors["black-rum"]?.color);
    expect(top("new-york-sour")).toBe(ingredientColors["red-wine"]?.color);
  });

  it("reads the spec: Negroni is red with an orange slice; Espresso Martini has crema and beans", () => {
    const negroni = drinkArt(getCocktail("negroni") ?? (undefined as never));
    const [r, g, b] = [1, 3, 5].map((i) =>
      Number.parseInt(negroni.liquid.color.slice(i, i + 2), 16),
    ) as [number, number, number];
    expect(r).toBeGreaterThan(g + 40);
    expect(r).toBeGreaterThan(b + 40);
    expect(negroni.garnishes).toContainEqual({ kind: "half-slice", fruit: "orange" });
    expect(negroni.ice).toBe("cubes");

    const espresso = drinkArt(getCocktail("espresso-martini") ?? (undefined as never));
    expect(espresso.foam).toBeDefined();
    expect(espresso.garnishes).toContainEqual({ kind: "coffee-beans" });

    expect(garnishSprites("Lemon peel or a green olive")).toEqual([
      { kind: "twist", fruit: "lemon" },
    ]);
    expect(garnishSprites("Half salt rim (optional)")).toEqual([{ kind: "rim", texture: "salt" }]);
    expect(drinkArt(getCocktail("gin-and-tonic") ?? (undefined as never)).bubbles).toBe(true);
  });
});
