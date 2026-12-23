import { getCocktail, getIngredient, listCocktails, type Cocktail } from "~/content";
import { acceptedAnswers } from "~/content/accepted";
import type { Block, DrillFacet, Question } from "~/content/curriculum";
import { glassLabels, iceLabels, methodLabels } from "~/content/taxonomy";
import { hashSeed, sample, seededRandom, shuffle, type Random } from "~/lib/rng";

import { BARSPOON_ML, formatAmount, inUnits, type UnitSystem } from "../../library/services/units";
import { inSentence, withArticle } from "./wording";

type DrillBlock = Extract<Block, { kind: "drill" }>;

export type DrillQuestion = Question & { id: string };

const NO_GARNISH = "No garnish";

/** Jigger pours used as wrong answers, the same in either unit, so every option is a real pour. */
const POURS: readonly number[] = [7.5, 15, 22.5, 30, 45, 60, 90, 120];

/**
 * How far off a pour has to be before it's a mistake and not a house style.
 * A bar may pour 1½ or 2 oz of the same base; nobody pours ½.
 */
function clearlyWrong(poured: number, spec: number): boolean {
  return Math.abs(poured - spec) >= Math.max(15, spec * 0.45);
}

const CITRUS = ["lemon", "orange", "lime", "grapefruit"];

/**
 * Words that identify what a garnish is. Two garnishes that share one (a
 * "lemon twist" and "lemon zest") are never offered against each other, so a
 * question can't hinge on wording.
 */
const GARNISH_WORDS = [
  "lemon",
  "orange",
  "lime",
  "grapefruit",
  "cherr",
  "olive",
  "mint",
  "basil",
  "nutmeg",
  "coffee",
  "salt",
  "sugar",
  "pineapple",
  "celery",
  "ginger",
  "chili",
  "raspberr",
  "blackberr",
  "angostura",
];

function garnishWords(garnish: string): Set<string> {
  const lower = garnish.toLowerCase();
  return new Set(GARNISH_WORDS.filter((word) => lower.includes(word)));
}

function overlaps(a: Set<string>, b: Set<string>): boolean {
  for (const word of a) if (b.has(word)) return true;
  return false;
}

function amountText(value: number, units: UnitSystem): string {
  const { quantity, unit } = formatAmount({ unit: "ml", value }, units);
  return `${quantity} ${unit}`;
}

function question(
  id: string,
  prompt: string,
  correct: string,
  wrong: readonly string[],
  explanation: string,
  random: Random,
): DrillQuestion {
  const options = shuffle([correct, ...wrong], random);
  return { id, prompt, options, answer: options.indexOf(correct), explanation };
}

/** Wrong options for a choice: the labels of everything a good bar wouldn't also accept. */
function unaccepted<T extends string>(
  labels: Record<T, string>,
  accepted: ReadonlySet<T>,
  random: Random,
): string[] {
  const keys = Object.keys(labels) as T[];
  return sample(
    keys.filter((key) => !accepted.has(key)),
    3,
    random,
  ).map((key) => labels[key]);
}

function glassQuestion(cocktail: Cocktail, random: Random): DrillQuestion {
  const correct = glassLabels[cocktail.glass];
  return question(
    `${cocktail.id}:glass`,
    `Which glass is right for ${withArticle(cocktail.name)}?`,
    correct,
    unaccepted(glassLabels, acceptedAnswers(cocktail).glass, random),
    `${cocktail.name}: ${inSentence(correct)}, ${iceLabels[cocktail.ice].toLowerCase()}.`,
    random,
  );
}

function iceQuestion(cocktail: Cocktail, random: Random): DrillQuestion {
  const correct = iceLabels[cocktail.ice];
  return question(
    `${cocktail.id}:ice`,
    `Which ice is right for ${withArticle(cocktail.name)}?`,
    correct,
    unaccepted(iceLabels, acceptedAnswers(cocktail).ice, random),
    `${cocktail.name}: ${correct.toLowerCase()}, in ${withArticle(inSentence(glassLabels[cocktail.glass]))}.`,
    random,
  );
}

function methodQuestion(cocktail: Cocktail, random: Random): DrillQuestion {
  const correct = methodLabels[cocktail.method];
  return question(
    `${cocktail.id}:method`,
    `How do you mix ${withArticle(cocktail.name)}?`,
    correct,
    unaccepted(methodLabels, acceptedAnswers(cocktail).method, random),
    `${correct}. ${cocktail.steps.join(" ")}`,
    random,
  );
}

function garnishQuestion(cocktail: Cocktail, random: Random): DrillQuestion {
  const correct = cocktail.garnish ?? NO_GARNISH;
  // Bars swap one citrus for another, and dress a bare drink with citrus or a cherry.
  // Neither is a mistake, so neither is offered against the spec.
  const own = garnishWords(correct);
  const swaps =
    !cocktail.garnish || own.has("cherr") || CITRUS.some((fruit) => own.has(fruit))
      ? [...CITRUS, "cherr"]
      : [];
  const taken = [new Set([...own, ...swaps])];
  const pool = shuffle(
    [...new Set(listCocktails().flatMap((c) => (c.garnish ? [c.garnish] : [])))],
    random,
  );
  const wrong: string[] = [];
  if (cocktail.garnish && !/optional|discard/i.test(cocktail.garnish)) wrong.push(NO_GARNISH);
  for (const candidate of pool) {
    if (wrong.length >= 3) break;
    const words = garnishWords(candidate);
    if (words.size === 0 || taken.some((used) => overlaps(used, words))) continue;
    taken.push(words);
    wrong.push(candidate);
  }
  return question(
    `${cocktail.id}:garnish`,
    `What's the garnish on ${withArticle(cocktail.name)}?`,
    correct,
    wrong,
    cocktail.garnish
      ? `Garnish: ${cocktail.garnish}.`
      : `${withArticle(cocktail.name).replace(/^a/, "A")} is served without a garnish.`,
    random,
  );
}

function amountQuestion(
  cocktail: Cocktail,
  units: UnitSystem,
  random: Random,
): DrillQuestion | undefined {
  // Toppers are poured to the glass, not to a figure, so they're never asked.
  const measured = cocktail.spec.filter(
    (line) =>
      line.amount.unit === "ml" &&
      line.amount.value > BARSPOON_ML &&
      !["mixer", "wine"].includes(getIngredient(line.ingredient).category),
  );
  const [line] = sample(measured, 1, random);
  if (!line || line.amount.unit !== "ml") return undefined;
  const value = line.amount.value;
  const correct = amountText(value, units);
  const avoid = [...amountsInNote(cocktail)];
  const candidates = POURS.filter(
    (pour) => clearlyWrong(pour, value) && !avoid.some((noted) => Math.abs(noted - pour) < 7),
  );
  // Shuffled first, so ties fall in a random order that's the same in every browser engine.
  const wrongPours = shuffle(candidates, random)
    .sort((a, b) => Math.abs(a - value) - Math.abs(b - value))
    .slice(0, 3);
  const name = getIngredient(line.ingredient).name;
  return question(
    `${cocktail.id}:amount`,
    `How much ${inSentence(name)} goes in ${withArticle(cocktail.name)}?`,
    correct,
    wrongPours.map((pour) => amountText(pour, units)),
    `The spec is ${correct} ${inSentence(name)}.`,
    random,
  );
}

function ingredientQuestion(cocktail: Cocktail, random: Random): DrillQuestion | undefined {
  const inSpec = cocktail.spec.map((line) => getIngredient(line.ingredient));
  const categories = new Set(inSpec.map((ingredient) => ingredient.category));
  // A drink sweetened with sugar or honey is often made with a syrup, so syrup isn't "wrong".
  if (inSpec.some((ingredient) => /^(sugar|honey)/.test(ingredient.id))) categories.add("syrup");
  const [correct] = sample(
    inSpec.filter((ingredient) => ingredient.category !== "pantry"),
    1,
    random,
  );
  if (!correct) return undefined;
  const ingredientsOf = (drinks: readonly Cocktail[]) =>
    drinks.flatMap((c) => c.spec.map((line) => getIngredient(line.ingredient)));
  const sameFamily = listCocktails().filter(
    (c) => c.family === cocktail.family && c.id !== cocktail.id,
  );
  // Prefer wrong answers a student might plausibly confuse: ingredients from the same family.
  const elsewhere = [
    ...shuffle(ingredientsOf(sameFamily), random),
    ...shuffle(ingredientsOf(listCocktails()), random),
  ];
  const wrong: string[] = [];
  for (const candidate of elsewhere) {
    if (wrong.length >= 3) break;
    if (categories.has(candidate.category) || wrong.includes(candidate.name)) continue;
    if (candidate.category === "pantry") continue;
    wrong.push(candidate.name);
  }
  return question(
    `${cocktail.id}:ingredient`,
    `Which of these goes into ${withArticle(cocktail.name)}?`,
    correct.name,
    wrong,
    `The spec: ${cocktail.spec.map((line) => inSentence(getIngredient(line.ingredient).name)).join(", ")}.`,
    random,
  );
}

type SpecLine = Cocktail["spec"][number];

/** One line of a spec as a bartender reads it: "45 ml white rum", "2 dashes Angostura bitters". */
function specLineText(line: SpecLine, units: UnitSystem): string {
  const name = inSentence(getIngredient(line.ingredient).name);
  const { amount } = line;
  if (amount.unit === "piece")
    return amount.value === 1 ? amount.label : `${String(amount.value)} ${amount.label}`;
  const { quantity, unit } = formatAmount(amount, units);
  const text = !quantity
    ? `${unit.toLowerCase()} ${name}`
    : unit
      ? `${quantity} ${unit} ${name}`
      : `${quantity} ${name}`;
  return line.optional ? `${text} (optional)` : text;
}

function specText(spec: readonly SpecLine[], units: UnitSystem): string {
  return spec.map((line) => specLineText(line, units)).join(", ");
}

/** Every ml figure a drink's note mentions: often a common US build, so never a wrong answer. */
function amountsInNote(cocktail: Cocktail): Set<number> {
  const values = new Set<number>();
  for (const match of (cocktail.note ?? "").matchAll(/(\d+(?:\.\d+)?)(?:–(\d+(?:\.\d+)?))? ?ml/g)) {
    values.add(Number(match[1]));
    if (match[2]) values.add(Number(match[2]));
  }
  return values;
}

/**
 * Wrong builds a new bartender actually pours: two measures swapped, one
 * doubled or halved, the bitters miscounted, or a line forgotten. Never a
 * measure that's only a little off, because bars differ by that much.
 */
function wrongBuilds(cocktail: Cocktail): SpecLine[][] {
  const { spec } = cocktail;
  const avoid = amountsInNote(cocktail);
  const builds: SpecLine[][] = [];
  const withLine = (index: number, line: SpecLine) =>
    spec.map((original, i) => (i === index ? line : original));

  spec.forEach((a, i) => {
    spec.forEach((b, j) => {
      if (j <= i || a.amount.unit !== "ml" || b.amount.unit !== "ml") return;
      if (!clearlyWrong(a.amount.value, b.amount.value)) return;
      if (!clearlyWrong(b.amount.value, a.amount.value)) return;
      builds.push(
        withLine(j, { ...b, amount: a.amount }).map((line, k) =>
          k === i ? { ...a, amount: b.amount } : line,
        ),
      );
    });
  });
  spec.forEach((line, index) => {
    const { amount } = line;
    if (amount.unit === "ml") {
      const pours = POURS.filter(
        (pour) =>
          clearlyWrong(pour, amount.value) && ![...avoid].some((n) => Math.abs(n - pour) < 7),
      );
      const below = pours.filter((pour) => pour < amount.value).at(-1);
      const above = pours.find((pour) => pour > amount.value);
      for (const value of [below, above])
        if (value !== undefined)
          builds.push(withLine(index, { ...line, amount: { unit: "ml", value } }));
    }
    if (amount.unit === "dash") {
      const value = amount.value + 4;
      builds.push(withLine(index, { ...line, amount: { unit: "dash", value } }));
    }
  });
  // Forgetting a small line (bitters, a splash of soda, the sugar) is the classic rushed
  // mistake. Optional lines are never "forgotten": leaving them out is allowed.
  spec.forEach((line, index) => {
    const small = line.amount.unit !== "ml" || line.amount.value <= 15;
    if (index > 0 && spec.length > 2 && small && !line.optional)
      builds.push(spec.filter((_, i) => i !== index));
  });
  return builds;
}

function specQuestion(
  cocktail: Cocktail,
  units: UnitSystem,
  random: Random,
): DrillQuestion | undefined {
  const correct = specText(cocktail.spec, units);
  const wrong: string[] = [];
  for (const build of shuffle(wrongBuilds(cocktail), random)) {
    if (wrong.length >= 3) break;
    const option = specText(build, units);
    if (option !== correct && !wrong.includes(option)) wrong.push(option);
  }
  if (wrong.length < 2) return undefined;
  return question(
    `${cocktail.id}:spec`,
    `Which build is right for ${withArticle(cocktail.name)}?`,
    correct,
    wrong,
    `${cocktail.name}: ${correct}.${cocktail.note ? ` Behind the bar: ${inUnits(cocktail.note, units)}` : ""}`,
    random,
  );
}

function facetQuestion(
  cocktail: Cocktail,
  facet: DrillFacet,
  units: UnitSystem,
  random: Random,
): DrillQuestion | undefined {
  switch (facet) {
    case "glass":
      return glassQuestion(cocktail, random);
    case "ice":
      return iceQuestion(cocktail, random);
    case "method":
      return methodQuestion(cocktail, random);
    case "garnish":
      return garnishQuestion(cocktail, random);
    case "amount":
      return amountQuestion(cocktail, units, random);
    case "ingredient":
      return ingredientQuestion(cocktail, random);
    case "spec":
      return specQuestion(cocktail, units, random);
  }
}

/** A question needs at least two clearly wrong answers. Where bars agree on too little, it isn't asked. */
function worthAsking(candidate: DrillQuestion | undefined): DrillQuestion | undefined {
  return candidate && candidate.options.length >= 3 ? candidate : undefined;
}

/** The choices on a build ticket: every field, even when only one other option is clearly wrong. */
export function ticketChoice(
  cocktail: Cocktail,
  facet: "glass" | "ice" | "method" | "garnish",
  random: Random,
): DrillQuestion {
  switch (facet) {
    case "glass":
      return glassQuestion(cocktail, random);
    case "ice":
      return iceQuestion(cocktail, random);
    case "method":
      return methodQuestion(cocktail, random);
    case "garnish":
      return garnishQuestion(cocktail, random);
  }
}

/**
 * Builds a drill's questions from the Library specs. The seed makes a drill
 * stable for one lesson (the same questions on every visit and after a
 * re-render) while still varying from lesson to lesson.
 */
export function drillQuestions(
  block: DrillBlock,
  units: UnitSystem,
  seed: string,
): DrillQuestion[] {
  const random = seededRandom(seed);
  const cocktails = block.cocktailIds.flatMap((id) => {
    const cocktail = getCocktail(id);
    return cocktail ? [cocktail] : [];
  });

  if (block.mode === "every-facet") {
    return cocktails.flatMap((cocktail) =>
      block.facets.flatMap(
        (facet) => worthAsking(facetQuestion(cocktail, facet, units, random)) ?? [],
      ),
    );
  }

  const offset = hashSeed(seed) % block.facets.length;
  return cocktails.flatMap((cocktail, index) => {
    for (let step = 0; step < block.facets.length; step += 1) {
      const facet = block.facets[(index + offset + step) % block.facets.length];
      const generated = facet && worthAsking(facetQuestion(cocktail, facet, units, random));
      if (generated) return [generated];
    }
    return [];
  });
}

/** Shuffles an authored question's options with a stable seed, keeping track of the answer. */
export function presentQuestion(source: Question, seed: string): Question {
  const correct = source.options[source.answer];
  const options = shuffle(source.options, seededRandom(seed));
  return {
    ...source,
    options,
    answer: correct === undefined ? source.answer : options.indexOf(correct),
  };
}
