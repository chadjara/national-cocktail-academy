import { existsSync } from "node:fs";

import { afterEach, describe, expect, it } from "vitest";

import { listCocktails } from "~/content";
import { createCocktailSearch, emptyFilters } from "~/features/library/services/search";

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

  it("lists the drinks the Library really opens on", () => {
    const first = createCocktailSearch(listCocktails())(emptyFilters).slice(0, FIRST_DRINKS.length);
    expect(first.map((cocktail) => cocktail.id)).toEqual([...FIRST_DRINKS]);
  });
});
