import { afterEach, beforeEach, describe, expect, it } from "vitest";

import {
  BACKUP_FORMAT,
  MAX_BACKUP_BYTES,
  MAX_BACKUP_ROWS,
  eraseProgress,
  exportBackup,
  parseBackup,
  readBackupFile,
  restoreBackup,
  summarizeBackup,
} from "./backup";
import { AcademyDatabase, setDatabaseForTesting } from "./database";

let db: AcademyDatabase;
const at = "2026-11-25T10:00:00.000Z";

async function seed() {
  await db.lessonPlaces.put({
    id: "sours/margarita",
    courseId: "sours",
    stepKey: "recipe",
    solved: ["q1"],
    updatedAt: at,
  });
  await db.meta.put({ key: "units", value: "ml" });
  await db.favorites.put({ cocktailId: "negroni", addedAt: at });
  await db.lessonProgress.put({
    id: "sours/daiquiri",
    courseId: "sours",
    lessonId: "daiquiri",
    completedAt: at,
  });
  await db.examAttempts.add({
    courseId: "sours",
    seed: "1",
    questionIds: ["a"],
    score: 9,
    total: 10,
    passed: true,
    topics: [{ lessonId: "daiquiri", right: 9, total: 10 }],
    startedAt: at,
    submittedAt: at,
  });
  await db.capstoneAttempts.add({
    score: 50,
    total: 56,
    unsafe: false,
    passed: true,
    durationMs: 300_000,
    finishedAt: at,
  });
  await db.certificate.put({
    key: "current",
    displayName: "Alex Rivera",
    certificateId: "NCA-ABCD-2345",
    issuedAt: at,
    appVersion: "0.6.0",
  });
}

beforeEach(() => {
  db = new AcademyDatabase(`test-${crypto.randomUUID()}`);
  setDatabaseForTesting(db);
});

afterEach(async () => {
  await db.delete();
});

describe("backup", () => {
  it("round-trips everything through a JSON file", async () => {
    await seed();
    const text = JSON.stringify(await exportBackup());
    await eraseProgress();
    expect(await db.lessonProgress.count()).toBe(0);

    const parsed = parseBackup(text);
    if (!parsed.ok) throw new Error(parsed.reason);
    expect(summarizeBackup(parsed.backup)).toEqual({
      lessons: 1,
      drinks: 0,
      exams: 1,
      certificate: true,
    });
    await restoreBackup(parsed.backup);

    expect(await db.lessonProgress.get("sours/daiquiri")).toBeDefined();
    expect(await db.examAttempts.count()).toBe(1);
    expect((await db.certificate.get("current"))?.certificateId).toBe("NCA-ABCD-2345");
    expect(await db.meta.get("units")).toEqual({ key: "units", value: "ml" });
  });

  it("restores a backup saved by 0.7.1, before lessons kept their place", async () => {
    await seed();
    const saved = await exportBackup();
    const tables: Partial<typeof saved.tables> = { ...saved.tables };
    delete tables.lessonPlaces;
    const parsed = parseBackup(JSON.stringify({ ...saved, appVersion: "0.7.1", tables }));
    if (!parsed.ok) throw new Error(parsed.reason);
    await restoreBackup(parsed.backup);

    expect(await db.lessonProgress.count()).toBe(1);
    expect(await db.examAttempts.count()).toBe(1);
    expect((await db.certificate.get("current"))?.displayName).toBe("Alex Rivera");
    expect(await db.lessonPlaces.count()).toBe(0);
  });

  it("erasing progress keeps device settings", async () => {
    await seed();
    await eraseProgress();
    expect(await db.meta.get("units")).toEqual({ key: "units", value: "ml" });
    for (const table of [
      db.lessonPlaces,
      db.favorites,
      db.lessonProgress,
      db.examAttempts,
      db.capstoneAttempts,
      db.certificate,
    ]) {
      expect(await table.count()).toBe(0);
    }
  });

  it("rejects oversized files before reading and cannot bypass the restore boundary", async () => {
    await seed();
    let read = false;
    const file = {
      size: MAX_BACKUP_BYTES + 1,
      text: () => {
        read = true;
        return Promise.resolve("");
      },
    } as File;
    expect(await readBackupFile(file)).toMatchObject({ ok: false });
    expect(read).toBe(false);

    const backup = await exportBackup();
    const tooMany = {
      ...backup,
      tables: {
        ...backup.tables,
        favorites: Array(MAX_BACKUP_ROWS + 1).fill(backup.tables.favorites[0]),
      },
    };
    expect(parseBackup(JSON.stringify(tooMany))).toMatchObject({ ok: false });
    await expect(restoreBackup(tooMany)).rejects.toThrow("limits");
    const tooLong = { ...backup, appVersion: "x".repeat(8193) };
    expect(parseBackup(JSON.stringify(tooLong))).toMatchObject({ ok: false });
    await expect(restoreBackup(tooLong)).rejects.toThrow("limits");
    const place = backup.tables.lessonPlaces[0];
    if (!place) throw new Error("Missing seeded lesson place");
    const nested = {
      ...backup,
      tables: {
        ...backup.tables,
        lessonPlaces: [{ ...place, solved: Array(1025).fill("q") }],
      },
    };
    expect(parseBackup(JSON.stringify(nested))).toMatchObject({ ok: false });
    await expect(restoreBackup(nested)).rejects.toThrow("limits");
    expect(await db.lessonProgress.count()).toBe(1);
    expect(await db.favorites.count()).toBe(1);
  });

  it("rejects foreign, newer and damaged files without changing anything", async () => {
    await seed();
    expect(parseBackup("not json")).toMatchObject({ ok: false });
    expect(parseBackup(JSON.stringify({ format: "something-else", version: 1 }))).toMatchObject({
      ok: false,
    });
    expect(parseBackup(JSON.stringify({ format: BACKUP_FORMAT, version: 99 }))).toMatchObject({
      ok: false,
      reason: expect.stringContaining("newer version") as string,
    });

    const backup = await exportBackup();
    const damaged = JSON.parse(JSON.stringify(backup)) as {
      tables: { lessonProgress: { completedAt: string }[] };
    };
    const first = damaged.tables.lessonProgress[0];
    if (first) first.completedAt = "yesterday";
    expect(parseBackup(JSON.stringify(damaged))).toMatchObject({ ok: false });
    expect(await db.lessonProgress.count()).toBe(1);
  });
});
