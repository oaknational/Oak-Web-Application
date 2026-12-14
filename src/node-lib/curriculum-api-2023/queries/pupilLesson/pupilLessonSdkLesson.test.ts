/**
 * @jest-environment node
 */
import { fixtures } from "@oaknational/internal-curriculum-sdk/fixtures";
import type { CurriculumSdkClient } from "@oaknational/internal-curriculum-sdk";

import {
  fetchPupilLessonSdkLesson,
  pupilLessonSdkArgs,
} from "./pupilLessonSdkLesson";

const args = pupilLessonSdkArgs("adding-fractions");

describe("fetchPupilLessonSdkLesson()", () => {
  const clientReturning = (
    lesson: ReturnType<typeof fixtures.lessons.get<typeof args>> | null,
  ): { client: CurriculumSdkClient; get: jest.Mock } => {
    const get = jest.fn().mockResolvedValue(lesson);
    return {
      client: { lessons: { get, list: jest.fn() } } as CurriculumSdkClient,
      get,
    };
  };

  test("gets the lesson by slug", async () => {
    const { client, get } = clientReturning(fixtures.lessons.get(args));

    await fetchPupilLessonSdkLesson(client, "adding-fractions");

    expect(get).toHaveBeenCalledWith(
      expect.objectContaining({ key: { slug: "adding-fractions" } }),
    );
  });

  test("returns the lesson in the SDK's shape", async () => {
    const lesson = fixtures.lessons.get(args, {
      contentGuidances: [
        {
          position: 1,
          contentGuidanceLabel: "Contains conflict",
          supervisionLevelsTitle: "Adult supervision recommended",
          supervisionLevelsSupervisionLevelRating: 2,
        },
      ],
    });
    const { client } = clientReturning(lesson);

    await expect(
      fetchPupilLessonSdkLesson(client, "adding-fractions"),
    ).resolves.toEqual(lesson);
  });

  test("returns null when the lesson is not published", async () => {
    const { client } = clientReturning(null);

    await expect(
      fetchPupilLessonSdkLesson(client, "missing-lesson"),
    ).resolves.toBeNull();
  });
});
