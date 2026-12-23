import { describe, expect, it } from "vitest";

import { listCourses } from "./curriculum";
import { standardIdSchema, standards, standardSchema } from "./standards";

describe("technique standards", () => {
  it("has one valid standard for each technique", () => {
    expect(Object.keys(standards).sort()).toEqual([...standardIdSchema.options].sort());
    for (const [id, standard] of Object.entries(standards)) {
      const result = standardSchema.safeParse(standard);
      expect(result.success, `${id}: ${result.error?.message ?? ""}`).toBe(true);
      expect(standard.id).toBe(id);
    }
  });

  it("checks each against at least three different publishers", () => {
    for (const standard of Object.values(standards)) {
      const hosts = new Set(standard.sources.map(({ url }) => new URL(url).hostname));
      expect(hosts.size, standard.id).toBeGreaterThanOrEqual(3);
    }
  });

  it("teaches every standard in Essentials", () => {
    const taught = listCourses()
      .find((course) => course.id === "essentials")
      ?.lessons.flatMap((lesson) =>
        lesson.blocks.flatMap((block) => (block.kind === "standard" ? [block.standard] : [])),
      );
    expect(taught?.sort()).toEqual([...standardIdSchema.options].sort());
  });
});
