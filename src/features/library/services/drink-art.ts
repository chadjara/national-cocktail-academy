import type { Amount } from "~/content/schema";
import { ingredientColors } from "~/content/ingredient-colors";
import type { Cocktail } from "~/content";
import type { GlassShape } from "~/design-system";

/** What to draw on or in the glass. */
export type GarnishSprite =
  | {
      kind: "wheel" | "half-slice" | "wedge" | "twist" | "spiral";
      fruit: "lemon" | "lime" | "orange" | "grapefruit";
    }
  | { kind: "rim"; texture: "salt" | "sugar" }
  | { kind: "herb"; herb: "mint" | "basil" }
  | { kind: "berries"; berry: "raspberry" | "blackberry" }
  | {
      kind:
        | "cherry"
        | "olive"
        | "pineapple"
        | "celery"
        | "coffee-beans"
        | "dust"
        | "bitters-drops"
        | "chili"
        | "ginger";
    };

export type DrinkArt = {
  glass: GlassShape;
  liquid: { color: string; opacity: number };
  foam?: { color: string; height: number };
  topLayer?: string;
  bottomLayer?: string;
  ice: "none" | "cubes" | "large-cube" | "crushed";
  bubbles: boolean;
  garnishes: GarnishSprite[];
};

/** Rough liquid volume of a spec line, in ml, for color mixing. */
function volume(amount: Amount, ingredient: string): number {
  switch (amount.unit) {
    case "ml":
      return amount.value;
    case "dash":
      return amount.value * 0.8;
    case "drop":
      return amount.value * 0.1;
    case "barspoon":
    case "tsp":
      return amount.value * 5;
    case "piece":
      return ingredient === "espresso" ? 30 : ingredient === "egg-white" ? 25 : 0;
    case "splash":
      return 15;
    case "top":
      return 90;
    case "pinch":
    case "few-drops":
      return 0.5;
    case "to-taste":
      return 1;
  }
}

function hexToRgb(hex: string): [number, number, number] {
  const n = Number.parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgbToHex([r, g, b]: [number, number, number]): string {
  return `#${[r, g, b].map((c) => Math.round(c).toString(16).padStart(2, "0")).join("")}`;
}

/** Floats that aren't the last line of the spec. */
const FLOATED: Readonly<Record<string, string>> = { "dark-n-stormy": "black-rum" };

const CARBONATED = new Set([
  "soda-water",
  "tonic-water",
  "cola",
  "ginger-beer",
  "ginger-ale",
  "grapefruit-soda",
  "champagne",
  "prosecco",
  "sparkling-wine",
]);

/** Reads the garnish line into sprites to draw. Only the first of "x or y" is drawn. */
export function garnishSprites(garnish: string | null): GarnishSprite[] {
  if (!garnish) return [];
  const text = garnish.toLowerCase().split(/\bor\b/)[0] ?? "";
  const sprites: GarnishSprite[] = [];
  const fruit = /grapefruit/.test(text)
    ? "grapefruit"
    : /lime/.test(text)
      ? "lime"
      : /lemon/.test(text)
        ? "lemon"
        : /orange/.test(text)
          ? "orange"
          : undefined;
  if (/salt rim/.test(text)) sprites.push({ kind: "rim", texture: "salt" });
  if (/sugar(ed)? rim/.test(text)) sprites.push({ kind: "rim", texture: "sugar" });
  if (fruit) {
    if (/spiral|long thin|long spiral/.test(text)) sprites.push({ kind: "spiral", fruit });
    else if (/twist|zest|peel/.test(text)) sprites.push({ kind: "twist", fruit });
    else if (/wedge|shell/.test(text)) sprites.push({ kind: "wedge", fruit });
    else if (/wheel/.test(text)) sprites.push({ kind: "wheel", fruit });
    else if (/slice/.test(text))
      sprites.push({ kind: /half/.test(text) ? "half-slice" : "wheel", fruit });
  }
  if (/coffee bean/.test(text)) sprites.push({ kind: "coffee-beans" });
  if (/nutmeg/.test(text)) sprites.push({ kind: "dust" });
  if (/angostura/.test(text)) sprites.push({ kind: "bitters-drops" });
  if (/olive/.test(text)) sprites.push({ kind: "olive" });
  if (/cherr/.test(text)) sprites.push({ kind: "cherry" });
  if (/mint/.test(text)) sprites.push({ kind: "herb", herb: "mint" });
  if (/basil/.test(text)) sprites.push({ kind: "herb", herb: "basil" });
  if (/pineapple/.test(text)) sprites.push({ kind: "pineapple" });
  if (/celery/.test(text)) sprites.push({ kind: "celery" });
  if (/raspberr/.test(text)) sprites.push({ kind: "berries", berry: "raspberry" });
  if (/blackberr/.test(text)) sprites.push({ kind: "berries", berry: "blackberry" });
  if (/chili/.test(text)) sprites.push({ kind: "chili" });
  if (/ginger/.test(text)) sprites.push({ kind: "ginger" });
  return sprites;
}

/**
 * What a drink looks like, worked out from its spec: the glass, the color its
 * ingredients mix to, foam, layers, ice, bubbles and garnish. The illustration
 * is therefore always accurate to the recipe.
 */
export function drinkArt(cocktail: Cocktail): DrinkArt {
  // A float or a sunk syrup keeps its own color, so it stays out of the mix.
  const floatLine = cocktail.techniques.includes("float")
    ? (cocktail.spec.find((line) => line.ingredient === FLOATED[cocktail.id]) ??
      cocktail.spec.find((line) => line.note?.toLowerCase().includes("float")) ??
      cocktail.spec.at(-1))
    : undefined;
  const sunk = cocktail.techniques.includes("layer")
    ? "grenadine"
    : cocktail.id === "bramble"
      ? "creme-de-mure"
      : undefined;

  let weight = 0;
  let total = 0;
  const mix: [number, number, number] = [0, 0, 0];
  for (const line of cocktail.spec) {
    if (line === floatLine || line.ingredient === sunk) continue;
    const ml = volume(line.amount, line.ingredient);
    const tint = ingredientColors[line.ingredient] ?? { color: "#f4f1e6", strength: 0.05 };
    total += ml;
    const w = ml * tint.strength;
    if (w <= 0) continue;
    const [r, g, b] = hexToRgb(tint.color);
    mix[0] += r * w;
    mix[1] += g * w;
    mix[2] += b * w;
    weight += w;
  }
  const color =
    weight > 0 ? rgbToHex([mix[0] / weight, mix[1] / weight, mix[2] / weight]) : "#f4f1e6";
  // How saturated the drink looks: mostly-clear drinks stay pale.
  const opacity = Math.min(0.95, Math.max(0.18, total > 0 ? (weight / total) * 1.4 : 0.2));

  const ids = new Set(cocktail.spec.map((line) => line.ingredient));
  const shaken = cocktail.method === "shake";
  const foam = ids.has("egg-white")
    ? { color: "#fbf7ee", height: cocktail.id === "ramos-fizz" ? 0.32 : 0.16 }
    : ids.has("espresso") && shaken
      ? { color: "#c9a27a", height: 0.12 }
      : undefined;

  const top = floatLine
    ? ids.has("cream") && cocktail.id === "irish-coffee"
      ? "#fbf5e6"
      : (ingredientColors[floatLine.ingredient]?.color ?? undefined)
    : undefined;
  const bottom =
    ids.has("grenadine") && cocktail.techniques.includes("layer")
      ? "#b1062c"
      : ids.has("creme-de-mure") && cocktail.id === "bramble"
        ? "#4b1236"
        : undefined;

  return {
    glass: cocktail.glass,
    liquid: { color, opacity },
    ...(foam ? { foam } : {}),
    ...(top ? { topLayer: top } : {}),
    ...(bottom ? { bottomLayer: bottom } : {}),
    ice: cocktail.ice,
    bubbles: [...ids].some((id) => CARBONATED.has(id)),
    garnishes: garnishSprites(cocktail.garnish),
  };
}

/** How much each ingredient clouds a drink, per ml: citrus hazes it, cream hides the light. */
const CLOUD: Readonly<Record<string, number>> = {
  "lemon-juice": 1.5,
  "lime-juice": 1.5,
  "grapefruit-juice": 1.1,
  "orange-juice": 1.3,
  "pineapple-juice": 1.3,
  "cranberry-juice": 0.25,
  "tomato-juice": 1.6,
  "peach-puree": 1.8,
  "coconut-cream": 3,
  cream: 2.6,
  "egg-white": 1.4,
  "egg-yolk": 3,
  orgeat: 1.2,
  espresso: 1.4,
  "ginger-beer": 0.25,
};

/** Drinks muddled in the glass they're served in, so the fruit or herb stays visible. */
const IN_THE_GLASS: Readonly<Record<string, "mint" | "lime">> = {
  mojito: "mint",
  "queens-park-swizzle": "mint",
  caipirinha: "lime",
};

type Look = { color?: string; strength?: number; cloud?: number; foam?: string };

/**
 * Where mixing the ingredients' colors isn't enough: fruit and herbs counted in
 * pieces, liqueurs that look paler in a drink than in the bottle, and light
 * passing through a stirred drink. Checked by eye against how each is served.
 */
const LOOKS: Readonly<Record<string, Look>> = {
  margarita: { color: "#e9ecb4", strength: 0.5, cloud: 0.5 },
  daiquiri: { color: "#edf0d0", strength: 0.4, cloud: 0.55 },
  gimlet: { color: "#e6edbd", strength: 0.45, cloud: 0.5 },
  "old-fashioned": { color: "#d98324", strength: 0.9, cloud: 0 },
  mojito: { color: "#eef3cf", strength: 0.6, cloud: 0.06 },
  "espresso-martini": { color: "#4a1c0a", strength: 1.6, cloud: 0.7, foam: "#c08a55" },
  "moscow-mule": { color: "#efe6bf", strength: 0.3, cloud: 0.3 },
  "last-word": { color: "#dbe3a6", strength: 0.42, cloud: 0.5 },
  "long-island-iced-tea": { color: "#c46f2a", strength: 0.7, cloud: 0.12 },
  bramble: { strength: 0.95, cloud: 0.4 },
  cosmopolitan: { color: "#e8647c", strength: 0.62, cloud: 0.5 },
  "champagne-cocktail": { color: "#e2a94c", strength: 0.75, cloud: 0.04 },
  spritz: { color: "#f2691f", strength: 0.9, cloud: 0.06 },
  "russian-spring-punch": { color: "#c9466a", strength: 0.7, cloud: 0.2 },
  "queens-park-swizzle": { color: "#d3a55a", strength: 0.62, cloud: 0.35 },
  kir: { color: "#cf4a66", strength: 0.8, cloud: 0.03 },
  paloma: { color: "#f0a58f", strength: 0.62, cloud: 0.28 },
  "old-cuban": { color: "#ddb056", strength: 0.6, cloud: 0.3 },
  "gin-fizz": { color: "#eee5b8", strength: 0.45, cloud: 0.82 },
  "black-russian": { color: "#3a1a0c", strength: 2.2, cloud: 0.1 },
  alexander: { color: "#dcb78f", strength: 0.7, cloud: 0.92 },
  sazerac: { color: "#c96a26", strength: 0.9, cloud: 0 },
  toronto: { color: "#ad5a1c", strength: 1.45, cloud: 0 },
  greenpoint: { color: "#ad5a1c", strength: 1.45, cloud: 0 },
  "red-hook": { color: "#a34a18", strength: 1.5, cloud: 0 },
  sidecar: { color: "#dc9f4c", strength: 0.6, cloud: 0.45 },
  "sea-breeze": { color: "#e0485a", strength: 0.6, cloud: 0.22 },
  "singapore-sling": { color: "#e27c5c", strength: 0.6, cloud: 0.55 },
  "porto-flip": { color: "#b5714a", strength: 0.9, cloud: 0.85 },
  "gin-basil-smash": { color: "#cddb92", cloud: 0.45 },
  "whiskey-smash": { color: "#c98a3c", cloud: 0.3 },
  southside: { color: "#dfe7b4", cloud: 0.45 },
  bellini: { color: "#f6c08c", cloud: 0.7 },
  "clover-club": { color: "#e0688a", cloud: 0.7 },
};

export type RenderSpec = {
  id: string;
  color: string;
  /** How deep the color runs, 0 to 1. */
  strength: number;
  /** 0 is clear enough to read through; 1 is opaque. */
  cloud: number;
  layers?: [number, string][];
  art: Omit<DrinkArt, "garnishes"> & {
    garnishes: (GarnishSprite | { kind: "shell"; fruit: "lime" })[];
    muddled?: "mint" | "lime";
  };
};

/** Everything the illustration studio (scripts/images/render-drinks.py) needs to draw a drink. */
export function renderSpec(cocktail: Cocktail): RenderSpec {
  const art = drinkArt(cocktail);
  const { opacity } = art.liquid;
  const look = LOOKS[cocktail.id];
  const color = look?.color ?? art.liquid.color;
  let haze = 0;
  let total = 0;
  for (const line of cocktail.spec) {
    const ml = volume(line.amount, line.ingredient);
    total += ml;
    haze += ml * (CLOUD[line.ingredient] ?? 0);
  }
  const cloud = look?.cloud ?? Math.min(0.96, total > 0 ? haze / total : 0);
  const garnish = cocktail.garnish ?? "";
  // Oils expressed and the peel thrown away: nothing is left on the drink.
  const garnishes: RenderSpec["art"]["garnishes"] = /discard/i.test(garnish)
    ? []
    : art.garnishes.map((sprite) => {
        if (/shell/i.test(garnish) && sprite.kind === "wedge")
          return { kind: "shell", fruit: "lime" };
        // A long thin peel hangs in a tall glass, but lies across a small one.
        if (sprite.kind === "spiral" && cocktail.glass === "cocktail" && !/inside/i.test(garnish))
          return { kind: "twist", fruit: sprite.fruit };
        return sprite;
      });

  const layers: [number, string][] | undefined = art.bottomLayer
    ? cocktail.id === "bramble"
      ? // The liqueur bleeds down through the crushed ice and pools.
        [
          [0.3, "#5e1546"],
          [0.92, "#ecd9c4"],
        ]
      : [
          [0.08, art.bottomLayer],
          [0.5, color],
        ]
    : art.topLayer
      ? cocktail.id === "dark-n-stormy"
        ? [
            [0.42, color],
            [0.7, art.topLayer],
          ]
        : cocktail.id === "new-york-sour"
          ? [
              [0.6, color],
              [0.68, art.topLayer],
            ]
          : [
              [0.78, color],
              [0.86, art.topLayer],
            ]
      : undefined;
  const creamTop = cocktail.id === "irish-coffee";
  const muddled = IN_THE_GLASS[cocktail.id];
  return {
    id: cocktail.id,
    color,
    strength: look?.strength ?? Math.max(0.4, opacity),
    cloud,
    ...(layers && !creamTop ? { layers } : {}),
    art: {
      ...art,
      ...(creamTop ? { foam: { color: "#fbf3e2", height: 0.2 } } : {}),
      ...(look?.foam ? { foam: { color: look.foam, height: 0.22 } } : {}),
      // Blended until smooth: the ice is part of the drink.
      ...(cocktail.id === "pina-colada" ? { ice: "none" as const } : {}),
      garnishes,
      ...(muddled ? { muddled } : {}),
    },
  };
}
