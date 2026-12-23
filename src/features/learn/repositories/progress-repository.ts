import { getDatabase } from "~/lib/db/database";
import {
  lessonPlaceRecordSchema,
  lessonProgressRecordSchema,
  type LessonPlaceRecord,
  type LessonProgressRecord,
} from "~/lib/db/records";

export const progressRepository = {
  /** Finished lessons, most recent first. Invalid rows are skipped. */
  async list(): Promise<LessonProgressRecord[]> {
    const rows = await getDatabase().lessonProgress.orderBy("completedAt").reverse().toArray();
    return rows.flatMap((row) => {
      const parsed = lessonProgressRecordSchema.safeParse(row);
      return parsed.success ? [parsed.data] : [];
    });
  },

  /** New lessons this student doesn't owe, because of what they'd done before 0.9.0. */
  async waived(): Promise<string[]> {
    const row = await getDatabase().meta.get("waived-lessons");
    return row?.value.split(" ") ?? [];
  },

  /** Marks a lesson finished. Finishing it again keeps the first date. */
  async complete(courseId: string, lessonId: string, at: Date = new Date()): Promise<void> {
    const id = `${courseId}/${lessonId}`;
    const db = getDatabase();
    await db.transaction("rw", db.lessonProgress, async () => {
      if (await db.lessonProgress.get(id)) return;
      await db.lessonProgress.put(
        lessonProgressRecordSchema.parse({ id, courseId, lessonId, completedAt: at.toISOString() }),
      );
    });
  },

  async resetCourse(courseId: string): Promise<void> {
    const db = getDatabase();
    await db.transaction("rw", db.lessonProgress, db.lessonPlaces, async () => {
      await db.lessonProgress.where("courseId").equals(courseId).delete();
      await db.lessonPlaces.where("courseId").equals(courseId).delete();
    });
  },

  /** Where the student left a lesson partway, if they did. */
  async place(courseId: string, lessonId: string): Promise<LessonPlaceRecord | undefined> {
    const row = await getDatabase().lessonPlaces.get(`${courseId}/${lessonId}`);
    const parsed = lessonPlaceRecordSchema.safeParse(row);
    return parsed.success ? parsed.data : undefined;
  },

  async savePlace(
    courseId: string,
    lessonId: string,
    stepKey: string,
    solved: readonly string[],
    at: Date = new Date(),
  ): Promise<void> {
    await getDatabase().lessonPlaces.put(
      lessonPlaceRecordSchema.parse({
        id: `${courseId}/${lessonId}`,
        courseId,
        stepKey,
        solved,
        updatedAt: at.toISOString(),
      }),
    );
  },

  async clearPlace(courseId: string, lessonId: string): Promise<void> {
    await getDatabase().lessonPlaces.delete(`${courseId}/${lessonId}`);
  },
};
