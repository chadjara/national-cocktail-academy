import { existsSync } from "node:fs";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { listCocktails } from "~/content";
import { createCocktailSearch, emptyFilters } from "~/features/library/services/search";

import { AGE_CONFIRMATION_KEY, ageConfirmation, isAgeConfirmed } from "./age-confirmation";
import { TERMS_ACCEPTANCE_KEY, isTermsAccepted, termsAcceptance } from "./terms-acceptance";
import {
  FIRST_DRINKS,
  rememberStartPicture,
  startPageBootScript,
  startPicture,
} from "./start-page";

function boot(path: string) {
  history.replaceState(null, "", path);
  // The same text index.html runs.
  const script = document.createElement("script");
  script.textContent = startPageBootScript;
  document.head.append(script);
  script.remove();
  const { dataset, style } = document.documentElement;
  return { start: dataset.start, picture: style.getPropertyValue("--start-picture") };
}

beforeEach(() => {
  localStorage.setItem(AGE_CONFIRMATION_KEY, ageConfirmation());
  localStorage.setItem(TERMS_ACCEPTANCE_KEY, termsAcceptance());
});

afterEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute("data-start");
  document.documentElement.removeAttribute("style");
});

describe("the page before React", () => {
  it("opens Today on the first lesson's picture for a new student", () => {
    expect(boot("/")).toEqual({ start: "today", picture: `url(${startPicture()})` });
    expect(existsSync(`public${startPicture()}`)).toBe(true);
  });

  it("opens Today on the last picture it showed", () => {
    rememberStartPicture("/images/drinks/negroni.webp");
    expect(boot("/").picture).toBe("url(/images/drinks/negroni.webp)");
  });

  it("ignores a stored value that isn't one of the app's pictures", () => {
    rememberStartPicture("https://example.com/x.webp");
    expect(boot("/").picture).toBe("url(/images/scenes/bar-tools.webp)");
  });

  it("marks the Library, and leaves every other screen blank", () => {
    expect(boot("/library").start).toBe("library");
    document.documentElement.removeAttribute("data-start");
    expect(boot("/learn").start).toBeUndefined();
  });

  it("opens on the age check until it's answered, except to read the policy or terms", () => {
    localStorage.clear();
    for (const path of ["/", "/library", "/learn", "/certificate"]) {
      expect(boot(path).start, path).toBe("age");
    }
    document.documentElement.removeAttribute("data-start");
    expect(boot("/privacy").start).toBeUndefined();
    expect(boot("/terms").start).toBeUndefined();
  });

  it("opens on the terms once the age check is answered", () => {
    localStorage.removeItem(TERMS_ACCEPTANCE_KEY);
    for (const path of ["/", "/library", "/learn"]) expect(boot(path).start, path).toBe("terms");
  });

  it("asks for the terms in exactly the cases the app does", () => {
    const answers = [
      termsAcceptance(),
      "9999-12-31 2026-12-24",
      "2020-01-01 2026-12-24",
      "2026-12-24",
      "yes",
      "",
      " 2026-12-24 2026-12-24",
    ];
    for (const answer of answers) {
      localStorage.setItem(TERMS_ACCEPTANCE_KEY, answer);
      expect(boot("/").start, answer).toBe(isTermsAccepted(answer) ? "today" : "terms");
    }
  });

  it("asks in exactly the cases the app does", () => {
    const answers = [
      ageConfirmation(),
      "21 2026-12-24",
      "25 2026-12-24",
      "18 2026-12-24",
      "21",
      "yes",
      "",
      "121 2026-12-24",
      "21 2026-12-24 ",
    ];
    for (const answer of answers) {
      localStorage.setItem(AGE_CONFIRMATION_KEY, answer);
      expect(boot("/").start, answer).toBe(isAgeConfirmed(answer) ? "today" : "age");
    }
  });

  it("lists the drinks the Library really opens on", () => {
    const first = createCocktailSearch(listCocktails())(emptyFilters).slice(0, FIRST_DRINKS.length);
    expect(first.map((cocktail) => cocktail.id)).toEqual([...FIRST_DRINKS]);
  });
});
