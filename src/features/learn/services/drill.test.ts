import { describe, expect, it } from "vitest";

/** Narrows away undefined, failing the test with a clear message instead. */
function defined<T>(value: T | undefined): T {
  if (value === undefined) throw new Error("expected a value");
  return value;
}

import { getCocktail, listCocktails } from "~/content";
import { acceptedAnswers } from "~/content/accepted";
import { listCourses } from "~/content/curriculum";
import { questionSchema } from "~/content/curriculum/schema";
import { glassLabels, iceLabels, methodLabels } from "~/content/taxonomy";

import { drillQuestions, presentQuestion } from "./drill";

const allDrills = listCourses().flatMap((course) =>
  course.lessons.flatMap((lesson) =>
    lesson.blocks.flatMap((block, index) =>
      block.kind === "drill" ? [{ block, seed: `${course.id}/${lesson.id}/${index}` }] : [],
    ),
  ),
);

describe("drillQuestions", () => {
  it("generates valid questions for every drill in the curriculum, in both unit systems", () => {
    for (const units of ["oz", "ml"] as const) {
      for (const { block, seed } of allDrills) {
        const questions = drillQuestions(block, units, seed);
        expect(questions.length, seed).toBeGreaterThan(0);
        for (const question of questions) {
          const result = questionSchema.safeParse(question);
          expect(
            result.success,
            `${seed} ${question.id}: ${JSON.stringify(question.options)}`,
          ).toBe(true);
          expect(question.options.length, `${seed} ${question.id}`).toBeGreaterThanOrEqual(3);
        }
      }
    }
  });

  it("is stable for a seed", () => {
    const { block, seed } = defined(allDrills[0]);
    expect(drillQuestions(block, "oz", seed)).toEqual(drillQuestions(block, "oz", seed));
  });

  it("asks every facet in a single-drink lesson and one per drink in a review", () => {
    const facets = ["glass", "ice", "method", "garnish", "amount"] as const;
    const single = drillQuestions(
      { kind: "drill", cocktailIds: ["daiquiri"], facets: [...facets], mode: "every-facet" },
      "oz",
      "s",
    );
    expect(single.map((q) => q.id.split(":")[1]).sort()).toEqual([...facets].sort());

    const review = drillQuestions(
      {
        kind: "drill",
        cocktailIds: ["daiquiri", "manhattan", "mojito"],
        facets: [...facets],
        mode: "rotate",
      },
      "oz",
      "r",
    );
    expect(review.map((q) => q.id.split(":")[0])).toEqual(["daiquiri", "manhattan", "mojito"]);
  });

  it("marks the spec's answer correct", () => {
    const daiquiri = defined(getCocktail("daiquiri"));
    const [glass] = drillQuestions(
      { kind: "drill", cocktailIds: ["daiquiri"], facets: ["glass"], mode: "every-facet" },
      "oz",
      "x",
    );
    expect(defined(glass).options[defined(glass).answer]).toBe("Cocktail glass");
    const [amount] = drillQuestions(
      { kind: "drill", cocktailIds: ["manhattan"], facets: ["amount"], mode: "every-facet" },
      "oz",
      "y",
    );
    expect(["1¾ oz", "¾ oz"]).toContain(defined(amount).options[defined(amount).answer]);
    expect(daiquiri.garnish).toBeNull();
    const [garnish] = drillQuestions(
      { kind: "drill", cocktailIds: ["daiquiri"], facets: ["garnish"], mode: "every-facet" },
      "oz",
      "z",
    );
    expect(defined(garnish).options[defined(garnish).answer]).toBe("No garnish");
  });

  describe("the spec facet", () => {
    const topTen = [
      "margarita",
      "old-fashioned",
      "espresso-martini",
      "mojito",
      "negroni",
      "cosmopolitan",
      "whiskey-sour",
      "moscow-mule",
      "paloma",
      "spritz",
    ];
    const specOf = (id: string, units: "oz" | "ml", seed: string) =>
      defined(
        drillQuestions(
          { kind: "drill", cocktailIds: [id], facets: ["spec"], mode: "every-facet" },
          units,
          seed,
        )[0],
      );

    it("asks for the whole build with four different options, in both unit systems", () => {
      for (const id of topTen) {
        for (const units of ["oz", "ml"] as const) {
          const q = specOf(id, units, `spec-${id}`);
          expect(q.options, `${id} ${units}`).toHaveLength(4);
          expect(new Set(q.options).size, `${id} ${units}`).toBe(4);
          expect(questionSchema.safeParse(q).success, id).toBe(true);
        }
      }
    });

    it("marks the Library spec correct, line for line", () => {
      const negroni = specOf("negroni", "ml", "n");
      expect(negroni.options[negroni.answer]).toBe(
        "30 ml London dry gin, 30 ml Campari, 30 ml sweet vermouth",
      );
      const mojito = specOf("mojito", "ml", "m");
      expect(mojito.options[mojito.answer]).toBe(
        "45 ml white rum, 20 ml fresh lime juice, 6 mint sprigs, 2 tsp white cane sugar, top soda water",
      );
    });

    it("never offers a US build named in the drink's note as a wrong answer", () => {
      // The Old Fashioned's note says most US bars pour 60 ml whiskey.
      for (let i = 0; i < 30; i += 1) {
        const q = specOf("old-fashioned", "ml", `of${i}`);
        expect(q.options.some((option) => option.startsWith("60 ml"))).toBe(false);
      }
    });

    it("is stable for a seed", () => {
      expect(specOf("margarita", "oz", "same")).toEqual(specOf("margarita", "oz", "same"));
    });
  });

  it("never offers two garnishes that mean the same thing", () => {
    for (let i = 0; i < 40; i += 1) {
      const [q] = drillQuestions(
        { kind: "drill", cocktailIds: ["dry-martini"], facets: ["garnish"], mode: "every-facet" },
        "oz",
        `g${i}`,
      );
      const lemony = defined(q).options.filter((option) => /lemon|olive/i.test(option));
      expect(lemony).toHaveLength(1);
    }
  });
});

describe("fair questions: one right answer, and every other option a real mistake", () => {
  const ask = (
    id: string,
    facet: "glass" | "ice" | "method" | "garnish" | "amount",
    seed: string,
  ) =>
    drillQuestions(
      { kind: "drill", cocktailIds: [id], facets: [facet], mode: "every-facet" },
      "oz",
      seed,
    )[0];
  const seeds = ["a", "b", "c", "d", "e", "f"];
  const wrongOptions = (id: string, facet: Parameters<typeof ask>[1]) =>
    seeds.flatMap((seed) => {
      const q = ask(id, facet, seed);
      return q ? q.options.filter((_, i) => i !== q.answer) : [];
    });

  it("never marks wrong a glass, ice or method that good bars also use", () => {
    for (const cocktail of listCocktails()) {
      const accepted = acceptedAnswers(cocktail);
      const fair = {
        glass: [...accepted.glass].map((key) => glassLabels[key]),
        ice: [...accepted.ice].map((key) => iceLabels[key]),
        method: [...accepted.method].map((key) => methodLabels[key]),
      };
      for (const facet of ["glass", "ice", "method"] as const)
        for (const option of wrongOptions(cocktail.id, facet))
          expect(fair[facet], `${cocktail.id} ${facet}`).not.toContain(option);
    }
  });

  it("treats a cocktail glass and a coupe, a highball and a Collins, and build and stir as the same answer", () => {
    expect(wrongOptions("daiquiri", "glass")).not.toContain("Coupe");
    expect(wrongOptions("gin-and-tonic", "glass")).not.toContain("Collins glass");
    expect(wrongOptions("negroni", "method")).not.toContain(methodLabels.stir);
    expect(wrongOptions("margarita", "glass")).not.toContain(glassLabels.rocks);
  });

  it("never sets one citrus garnish against another, or citrus against a bare drink", () => {
    const citrus = /lemon|lime|orange|grapefruit|cherr/i;
    for (const id of ["cosmopolitan", "manhattan", "daiquiri", "old-pal", "moscow-mule"])
      for (const option of wrongOptions(id, "garnish")) expect(option, id).not.toMatch(citrus);
  });

  it("only offers pours that are clearly off: half an ounce or more, never a house style", () => {
    const oz = (text: string) => {
      const [, whole, part] = /^(\d*)([¼½¾]?) oz$/.exec(text) ?? [];
      return Number(whole ?? 0) + ({ "¼": 0.25, "½": 0.5, "¾": 0.75 }[part ?? ""] ?? 0);
    };
    for (const cocktail of listCocktails()) {
      for (const seed of seeds) {
        const q = ask(cocktail.id, "amount", seed);
        if (!q) continue;
        const right = oz(defined(q.options[q.answer]));
        q.options.forEach((option, i) => {
          if (i !== q.answer)
            expect(
              Math.abs(oz(option) - right),
              `${cocktail.id}: ${q.options.join(" / ")}`,
            ).toBeGreaterThanOrEqual(0.5);
        });
      }
    }
  });
});

describe("presentQuestion", () => {
  it("shuffles options and keeps the answer pointing at the right one", () => {
    const source = {
      prompt: "Which?",
      options: ["right", "a", "b", "c"],
      answer: 0,
      explanation: "Because it is.",
    };
    const seen = new Set<number>();
    for (let i = 0; i < 20; i += 1) {
      const shown = presentQuestion(source, `seed-${i}`);
      expect(shown.options[shown.answer]).toBe("right");
      seen.add(shown.answer);
    }
    expect(seen.size).toBeGreaterThan(1);
  });
});
