import { useEffect, useState } from "react";

import { useLiveQuery, type LiveQueryState } from "~/lib/db/use-live-query";
import type { LessonPlaceRecord } from "~/lib/db/records";

import { progressRepository } from "../repositories/progress-repository";
import type { Progress } from "../services/progress";

/** The student's finished lessons, live from the device. */
export function useProgress(): LiveQueryState<Progress> {
  return useLiveQuery(async (): Promise<Progress> => {
    const rows = await progressRepository.list();
    const [latest] = rows;
    return {
      completed: new Set(rows.map((row) => row.id)),
      latest: latest && { courseId: latest.courseId, lessonId: latest.lessonId },
    };
  }, []);
}

export type LessonPlace = Pick<LessonPlaceRecord, "stepKey" | "solved">;

/** Where the student left a lesson, read once as it opens. */
export function useLessonPlace(
  courseId: string,
  lessonId: string,
): LessonPlace | undefined | "loading" {
  const id = `${courseId}/${lessonId}`;
  const [found, setFound] = useState<{ id: string; place: LessonPlace | undefined }>();
  useEffect(() => {
    let active = true;
    const settle = (place: LessonPlace | undefined) => {
      if (active) setFound({ id, place });
    };
    // A place that can't be read just means starting from the top.
    progressRepository.place(courseId, lessonId).then(settle, () => settle(undefined));
    return () => {
      active = false;
    };
  }, [id, courseId, lessonId]);
  return found?.id === id ? found.place : "loading";
}

type LessonActions = {
  complete: (courseId: string, lessonId: string) => void;
  savePlace: (
    courseId: string,
    lessonId: string,
    stepKey: string,
    solved: readonly string[],
  ) => void;
  clearPlace: (courseId: string, lessonId: string) => void;
  resetCourse: (courseId: string) => void;
};

const actions: LessonActions = {
  complete: (...args) => void progressRepository.complete(...args),
  savePlace: (...args) => void progressRepository.savePlace(...args),
  clearPlace: (...args) => void progressRepository.clearPlace(...args),
  resetCourse: (...args) => void progressRepository.resetCourse(...args),
};

export function useLessonActions(): LessonActions {
  return actions;
}
