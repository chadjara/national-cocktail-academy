import type { Cocktail, Glass, Ice, Method } from "./schema";

/**
 * What good bars also do. The Library teaches one build per drink, but bars
 * vary on the details below, so a quiz must never mark one of these wrong.
 * Nothing here changes a spec; it only keeps fair answers out of the wrong pile.
 */
type AlsoAccepted = { glass?: readonly Glass[]; ice?: readonly Ice[]; method?: readonly Method[] };

/** Glasses that stand in for each other on almost any back bar. */
const GLASS_GROUPS: readonly (readonly Glass[])[] = [
  ["cocktail", "coupe"],
  ["highball", "collins", "copper-mug"],
  ["hurricane", "highball", "collins"],
  ["flute", "coupe", "wine"],
  ["wine", "rocks"],
  ["julep-cup", "rocks"],
];

/** The same job done two ways: a large cube for cubes, a drink stirred in the glass or beside it. */
const ICE_GROUPS: readonly (readonly Ice[])[] = [["cubes", "large-cube"]];
const METHOD_GROUPS: readonly (readonly Method[])[] = [
  ["build", "stir"],
  ["build", "swizzle"],
];

const UP_OR_ROCKS: AlsoAccepted = {
  glass: ["cocktail", "coupe", "rocks"],
  ice: ["none", "cubes", "large-cube"],
};

const byDrink: Readonly<Record<string, AlsoAccepted>> = {
  // Served up or on the rocks, depending on the bar or the guest
  margarita: UP_OR_ROCKS,
  "whiskey-sour": UP_OR_ROCKS,
  "new-york-sour": UP_OR_ROCKS,
  "pisco-sour": UP_OR_ROCKS,
  gimlet: UP_OR_ROCKS,
  boulevardier: UP_OR_ROCKS,
  negroni: UP_OR_ROCKS,
  "vieux-carre": UP_OR_ROCKS,
  "black-russian": UP_OR_ROCKS,
  stinger: UP_OR_ROCKS,
  "gold-rush": UP_OR_ROCKS,
  casino: UP_OR_ROCKS,
  // Crushed or cubed
  mojito: { ice: ["crushed", "cubes"] },
  "moscow-mule": { ice: ["crushed", "cubes"], glass: ["rocks"] },
  "dark-n-stormy": { ice: ["crushed", "cubes"] },
  caipirinha: { ice: ["crushed", "cubes"], method: ["shake"] },
  canchanchara: { ice: ["crushed", "cubes"], method: ["shake"] },
  "whiskey-smash": { ice: ["crushed", "cubes"], method: ["build"] },
  "gin-basil-smash": { ice: ["crushed", "cubes"] },
  "jungle-bird": { ice: ["crushed", "cubes"], method: ["blend"] },
  "planters-punch": {
    ice: ["crushed", "cubes"],
    method: ["shake"],
    glass: ["highball", "collins"],
  },
  "queens-park-swizzle": { ice: ["crushed"], method: ["shake"] },
  zombie: { method: ["shake"], glass: ["hurricane"] },
  "mai-tai": { glass: ["highball", "collins"] },
  "pina-colada": { method: ["shake"], ice: ["none", "crushed"], glass: ["wine"] },
  "singapore-sling": { ice: ["crushed", "cubes"] },
  "suffering-bastard": {
    ice: ["crushed", "cubes"],
    method: ["build"],
    glass: ["rocks", "copper-mug"],
  },
  bramble: { method: ["build"] },
  // Tall drinks that bars mix, serve or ice differently
  "bloody-mary": { method: ["build", "shake"] },
  "long-island-iced-tea": { method: ["shake"], glass: ["hurricane"] },
  "john-collins": { method: ["shake"] },
  "sea-breeze": { method: ["shake"], glass: ["hurricane"] },
  "sex-on-the-beach": { method: ["shake"], glass: ["hurricane"] },
  "tequila-sunrise": { method: ["shake"], glass: ["hurricane"] },
  "russian-spring-punch": { ice: ["crushed", "cubes"], method: ["build"] },
  "gin-fizz": { glass: ["cocktail", "coupe", "rocks"], ice: ["cubes", "large-cube"] },
  americano: { glass: ["highball", "collins", "wine"] },
  fernandito: { glass: ["highball", "collins"] },
  spritz: { glass: ["highball", "collins"] },
  "mint-julep": { glass: ["highball"], method: ["swizzle"] },
  // Stirred by some, shaken by others
  vesper: { method: ["stir"] },
  "brandy-crusta": { method: ["shake"], glass: ["wine", "flute"] },
  "french-75": { glass: ["highball", "collins"] },
  "irish-coffee": { glass: ["wine"] },
};

function withGroups<T>(
  own: T,
  extra: readonly T[],
  groups: readonly (readonly T[])[],
): ReadonlySet<T> {
  const all = new Set<T>([own, ...extra]);
  for (const value of [...all])
    for (const group of groups) if (group.includes(value)) for (const twin of group) all.add(twin);
  return all;
}

/** Every glass, ice and method that's a fair answer for this drink, the Library's own included. */
export function acceptedAnswers(cocktail: Cocktail): {
  glass: ReadonlySet<Glass>;
  ice: ReadonlySet<Ice>;
  method: ReadonlySet<Method>;
} {
  const also = byDrink[cocktail.id] ?? {};
  return {
    glass: withGroups(cocktail.glass, also.glass ?? [], GLASS_GROUPS),
    ice: withGroups(cocktail.ice, also.ice ?? [], ICE_GROUPS),
    method: withGroups(cocktail.method, also.method ?? [], METHOD_GROUPS),
  };
}

export const drinksWithAlternates: readonly string[] = Object.keys(byDrink);
