/**
 * How the 0.8.0 program maps onto the focused program in 0.9.0, so nobody
 * loses work. Read once per device, by the database upgrade, and whenever an
 * older backup is restored (src/lib/db/carry-over.ts). ADR 0017 has the why.
 *
 * Released: only ever add to these lists.
 */

/** Every course and lesson in 0.8.0, in order. */
export const EARLIER_LESSONS: Readonly<Record<string, readonly string[]>> = {
  "bar-tools": [
    "your-station",
    "measuring",
    "shakers",
    "strainers",
    "spoon-glass-muddler",
    "knives-and-citrus",
    "prep",
    "tools-review",
  ],
  "glassware-and-ice": [
    "why-glassware-matters",
    "up-glasses",
    "rocks-and-tall-glasses",
    "chilling-and-handling",
    "ice",
    "glass-and-ice-drill",
  ],
  technique: [
    "build-order",
    "shaking",
    "stirring",
    "building",
    "muddling",
    "straining-and-finishing",
    "dilution-and-temperature",
    "tasting-and-balance",
    "zero-proof",
    "method-drill",
  ],
  spirits: [
    "how-spirits-are-made",
    "vodka-and-gin",
    "rum",
    "tequila-and-mezcal",
    "american-whiskey",
    "scotch-and-irish",
    "brandy",
    "liqueurs-vermouth-bitters",
    "spirits-review",
  ],
  garnishes: [
    "why-garnish",
    "twists",
    "wheels-wedges-slices",
    "cherries-olives-picks",
    "herbs-spices-rims",
    "garnish-prep-and-hygiene",
    "garnish-drill",
  ],
  service: [
    "taking-orders",
    "ordering-lingo",
    "clean-bar",
    "opening-and-closing",
    "beer-and-wine",
    "responsible-service",
    "scenarios-checking-id",
    "scenarios-cutting-off",
    "scenarios-safe-ride",
  ],
  sours: [
    "the-sour-template",
    "daiquiri",
    "margarita",
    "whiskey-sour",
    "sidecar",
    "gimlet",
    "cosmopolitan",
    "pisco-sour",
    "last-word",
    "review",
  ],
  "martinis-and-manhattans": [
    "stirred-and-spirit-forward",
    "dry-martini",
    "manhattan",
    "negroni",
    "boulevardier",
    "martinez",
    "vieux-carre",
    "review",
  ],
  "old-fashioneds": [
    "the-original-cocktail",
    "old-fashioned",
    "sazerac",
    "oaxaca-old-fashioned",
    "toronto",
    "review",
  ],
  highballs: [
    "spirit-and-mixer",
    "gin-and-tonic",
    "cuba-libre",
    "moscow-mule",
    "paloma",
    "dark-n-stormy",
    "bloody-mary",
    "americano",
    "review",
  ],
  "fizzes-and-collinses": ["a-sour-with-soda", "gin-fizz", "john-collins", "ramos-fizz", "review"],
  "juleps-and-smashes": [
    "herbs-and-crushed-ice",
    "mojito",
    "mint-julep",
    "caipirinha",
    "whiskey-smash",
    "gin-basil-smash",
    "review",
  ],
  tiki: [
    "the-tiki-formula",
    "mai-tai",
    "pina-colada",
    "jungle-bird",
    "zombie",
    "queens-park-swizzle",
    "review",
  ],
  sparkling: [
    "working-with-bubbles",
    "french-75",
    "spritz",
    "champagne-cocktail",
    "mimosa",
    "bellini",
    "kir",
    "review",
  ],
  "after-dinner": [
    "dessert-in-a-glass",
    "espresso-martini",
    "black-russian",
    "rusty-nail",
    "alexander",
    "grasshopper",
    "irish-coffee",
    "review",
  ],
};

/** Lessons that moved to another course, unchanged. Old course → new course → lesson ids. */
const MOVES: Readonly<Record<string, Readonly<Record<string, readonly string[]>>>> = {
  "martinis-and-manhattans": {
    stirred: ["stirred-and-spirit-forward", "dry-martini", "manhattan", "negroni", "boulevardier"],
    "more-classics": ["martinez", "vieux-carre"],
  },
  "old-fashioneds": {
    stirred: ["the-original-cocktail", "old-fashioned", "sazerac"],
    "more-classics": ["oaxaca-old-fashioned", "toronto"],
  },
  highballs: {
    "long-drinks": [
      "spirit-and-mixer",
      "gin-and-tonic",
      "cuba-libre",
      "moscow-mule",
      "paloma",
      "dark-n-stormy",
      "bloody-mary",
      "americano",
    ],
  },
  "fizzes-and-collinses": {
    "long-drinks": ["a-sour-with-soda", "gin-fizz", "john-collins"],
    "more-classics": ["ramos-fizz"],
  },
  "juleps-and-smashes": {
    "mint-and-tropical": [
      "herbs-and-crushed-ice",
      "mojito",
      "mint-julep",
      "caipirinha",
      "whiskey-smash",
      "gin-basil-smash",
    ],
  },
  tiki: { "mint-and-tropical": ["mai-tai", "pina-colada"] },
  sparkling: { "more-classics": ["champagne-cocktail", "kir"] },
  "after-dinner": { "more-classics": ["rusty-nail", "grasshopper"] },
};

/** Old lesson key → new lesson key. */
export const MOVED_LESSONS: ReadonlyMap<string, string> = new Map(
  Object.entries(MOVES).flatMap(([from, targets]) =>
    Object.entries(targets).flatMap(([to, lessons]) =>
      lessons.map((lesson) => [`${from}/${lesson}`, `${to}/${lesson}`] as const),
    ),
  ),
);

/**
 * New lessons that condense or combine old ones: finished if every one of the
 * old ones was. No old lesson appears twice, so a student can never owe two
 * new lessons for one they hadn't finished.
 */
export const COMBINED_LESSONS: Readonly<Record<string, readonly string[]>> = {
  "essentials/station-and-tools": [
    "bar-tools/your-station",
    "bar-tools/shakers",
    "bar-tools/strainers",
    "bar-tools/spoon-glass-muddler",
  ],
  "essentials/measuring": ["bar-tools/measuring", "technique/build-order"],
  "essentials/know-your-bottles": [
    "spirits/how-spirits-are-made",
    "spirits/vodka-and-gin",
    "spirits/rum",
    "spirits/tequila-and-mezcal",
    "spirits/american-whiskey",
    "spirits/scotch-and-irish",
    "spirits/brandy",
    "spirits/liqueurs-vermouth-bitters",
  ],
  "essentials/glassware": [
    "glassware-and-ice/why-glassware-matters",
    "glassware-and-ice/up-glasses",
    "glassware-and-ice/rocks-and-tall-glasses",
    "glassware-and-ice/chilling-and-handling",
  ],
  "essentials/ice": ["glassware-and-ice/ice"],
  "essentials/shake-stir-build": ["technique/shaking", "technique/stirring", "technique/building"],
  "essentials/muddle-strain-finish": ["technique/muddling", "technique/straining-and-finishing"],
  "essentials/garnishes": [
    "garnishes/why-garnish",
    "garnishes/twists",
    "garnishes/wheels-wedges-slices",
    "garnishes/cherries-olives-picks",
    "garnishes/herbs-spices-rims",
  ],
  "essentials/orders-and-rounds": ["service/taking-orders", "service/ordering-lingo"],
  "essentials/clean-bar-and-allergens": ["service/clean-bar"],
  "essentials/checking-id": ["service/responsible-service", "service/scenarios-checking-id"],
  "essentials/cutting-someone-off": [
    "service/scenarios-cutting-off",
    "service/scenarios-safe-ride",
  ],
  "stirred/review": ["martinis-and-manhattans/review", "old-fashioneds/review"],
  "long-drinks/review": ["highballs/review", "fizzes-and-collinses/review"],
  "mint-and-tropical/review": ["juleps-and-smashes/review", "tiki/review"],
};

/**
 * Exams counted as passed for a student who had already passed every one of
 * the old exams named. Courses that kept their id keep their results anyway.
 */
export const COMBINED_EXAMS: Readonly<Record<string, readonly string[]>> = {
  essentials: ["bar-tools", "glassware-and-ice", "technique", "garnishes", "service"],
  stirred: ["martinis-and-manhattans", "old-fashioneds"],
  "long-drinks": ["highballs", "fizzes-and-collinses"],
  "mint-and-tropical": ["juleps-and-smashes", "tiki"],
};

/** Required lessons that are new in 0.9.0, with nothing in 0.8.0 to stand in for them. */
export const ADDED_LESSONS: readonly string[] = [
  "sours/lemon-drop-martini",
  "long-drinks/long-island-iced-tea",
];
