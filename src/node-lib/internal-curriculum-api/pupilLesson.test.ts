/**
 * @jest-environment node
 */
import { fixtures } from "@oaknational/internal-curriculum-sdk/fixtures";
import type { CurriculumSdkClient } from "@oaknational/internal-curriculum-sdk";

import { fetchPupilLessonSdkLesson, pupilLessonSdkArgs } from "./pupilLesson";

const mockReportError = jest.fn();
jest.mock("@/common-lib/error-reporter", () => ({
  __esModule: true,
  default:
    () =>
    (...args: unknown[]) =>
      mockReportError(...args),
}));

const args = pupilLessonSdkArgs("adding-fractions");

const clientWith = (get: jest.Mock) => () =>
  ({ lessons: { get, list: jest.fn() } }) as CurriculumSdkClient;

describe("fetchPupilLessonSdkLesson()", () => {
  beforeEach(() => mockReportError.mockClear());

  test("gets the lesson by slug, in the SDK's shape", async () => {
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
    const get = jest.fn().mockResolvedValue(lesson);

    await expect(
      fetchPupilLessonSdkLesson("adding-fractions", clientWith(get)),
    ).resolves.toEqual(lesson);
    expect(get).toHaveBeenCalledWith(
      expect.objectContaining({ key: { slug: "adding-fractions" } }),
    );
  });

  test("is null when the SDK is not configured", async () => {
    await expect(
      fetchPupilLessonSdkLesson("adding-fractions", () => null),
    ).resolves.toBeNull();
  });

  test("is null when the lesson is not published", async () => {
    const get = jest.fn().mockResolvedValue(null);

    await expect(
      fetchPupilLessonSdkLesson("missing-lesson", clientWith(get)),
    ).resolves.toBeNull();
  });

  test("is null and reports a warning when the SDK fails", async () => {
    const error = new Error("SDK request failed");
    const get = jest.fn().mockRejectedValue(error);

    await expect(
      fetchPupilLessonSdkLesson("adding-fractions", clientWith(get)),
    ).resolves.toBeNull();
    expect(mockReportError).toHaveBeenCalledWith(error, {
      severity: "warning",
      lessonSlug: "adding-fractions",
    });
  });
});
