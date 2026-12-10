/**
 * @jest-environment node
 */
import {
  syntheticUnitvariantLessonsFixture,
  lessonContentFixture,
} from "@oaknational/oak-curriculum-schema";
import { fixtures } from "@oaknational/internal-curriculum-sdk/fixtures";
import { keysToCamelCase } from "zod-to-camel-case";
import type { CurriculumSdkClient } from "@oaknational/internal-curriculum-sdk";

import { pupilLessonQuery } from "./pupilLesson.query";
import { pupilLessonSdkArgs } from "./pupilLessonSdkContent";

import sdk from "@/node-lib/curriculum-api-2023/sdk";

jest.mock("@/common-lib/error-reporter", () => ({
  __esModule: true,
  default:
    () =>
    (...args: unknown[]) =>
      mockReportError(...args),
}));
const mockReportError = jest.fn();

describe("pupilLesson()", () => {
  test("throws a not found error if no lesson is found", async () => {
    await expect(async () => {
      await pupilLessonQuery({
        ...sdk,
        pupilLesson: jest.fn(() =>
          Promise.resolve({
            browseData: [],
            content: [],
          }),
        ),
      })({
        lessonSlug: "lesson-slug",
        unitSlug: "unit-slug",
        programmeSlug: "programme-slug",
        isLegacy: false,
      });
    }).rejects.toThrow(`Resource not found`);
  });

  test("it returns the lesson if found", async () => {
    const _syntheticUnitvariantLessonsFixture =
      syntheticUnitvariantLessonsFixture({
        overrides: {
          lesson_slug: "lesson-slug-test",
          unit_slug: "unit-slug-test",
          programme_slug: "programme-slug-test",
          is_legacy: false,
        },
      });

    const _lessonContentFixture = lessonContentFixture();

    const lesson = await pupilLessonQuery({
      ...sdk,
      pupilLesson: jest.fn(() =>
        Promise.resolve({
          browseData: [_syntheticUnitvariantLessonsFixture],
          content: [_lessonContentFixture],
        }),
      ),
    })({
      lessonSlug: "test",
    });

    expect(lesson.browseData.lessonSlug).toEqual(
      _syntheticUnitvariantLessonsFixture.lesson_slug,
    );
    expect(lesson.browseData.unitSlug).toEqual(
      _syntheticUnitvariantLessonsFixture.unit_slug,
    );
    expect(lesson.browseData.programmeSlug).toEqual(
      _syntheticUnitvariantLessonsFixture.programme_slug,
    );
    expect(lesson.browseData.isLegacy).toEqual(
      _syntheticUnitvariantLessonsFixture.is_legacy,
    );
    expect(lesson.browseData.lessonSlug).toEqual(
      _syntheticUnitvariantLessonsFixture.lesson_slug,
    );
    expect(lesson.content.lessonId).toEqual(_lessonContentFixture.lesson_id);
    expect(lesson.content.lessonTitle).toEqual(
      _lessonContentFixture.lesson_title,
    );
  });

  test("it returns the first lesson if multiple are found", async () => {
    const fixtures = [
      syntheticUnitvariantLessonsFixture({
        overrides: {
          lesson_slug: "lesson-slug-test",
          unit_slug: "unit-slug-test",
          programme_slug: "programme-slug-test",
          is_legacy: false,
        },
      }),
      syntheticUnitvariantLessonsFixture(),
    ];

    const _lessonContentFixture = lessonContentFixture();

    if (!fixtures || fixtures.length < 1) {
      throw new Error("No fixtures found");
    }

    const lesson = await pupilLessonQuery({
      ...sdk,
      pupilLesson: jest.fn(() =>
        Promise.resolve({
          browseData: fixtures,
          content: [_lessonContentFixture],
        }),
      ),
    })({
      lessonSlug: "test",
    });

    expect(lesson.browseData.lessonSlug).toEqual(fixtures[0]?.lesson_slug);
    expect(lesson.browseData.unitSlug).toEqual(fixtures[0]?.unit_slug);
    expect(lesson.browseData.programmeSlug).toEqual(
      fixtures[0]?.programme_slug,
    );
    expect(lesson.browseData.isLegacy).toEqual(fixtures[0]?.is_legacy);
    expect(lesson.content.lessonId).toEqual(_lessonContentFixture.lesson_id);
    expect(lesson.content.lessonTitle).toEqual(
      _lessonContentFixture.lesson_title,
    );
  });

  describe("with the internal curriculum SDK configured", () => {
    const sdkWithLesson = {
      ...sdk,
      pupilLesson: jest.fn(() =>
        Promise.resolve({
          browseData: [syntheticUnitvariantLessonsFixture()],
          content: [
            lessonContentFixture({
              overrides: {
                lesson_title: "Old title",
                pupil_lesson_outcome: "Old outcome",
              },
            }),
          ],
        }),
      ),
    };

    const clientWith = (get: jest.Mock) => () =>
      ({ lessons: { get, list: jest.fn() } }) as CurriculumSdkClient;

    test("takes the fields the SDK serves from the SDK", async () => {
      const get = jest.fn().mockResolvedValue(
        fixtures.lessons.get(pupilLessonSdkArgs("lesson-slug"), {
          title: "New title",
          pupilLessonOutcome: "New outcome",
        }),
      );

      const lesson = await pupilLessonQuery(
        sdkWithLesson,
        clientWith(get),
      )({ lessonSlug: "lesson-slug" });

      expect(get).toHaveBeenCalledWith(
        expect.objectContaining({ key: { slug: "lesson-slug" } }),
      );
      expect(lesson.content.lessonTitle).toBe("New title");
      expect(lesson.content.pupilLessonOutcome).toBe("New outcome");
    });

    test("keeps the fields the SDK does not serve yet", async () => {
      const oldContent = lessonContentFixture();
      const get = jest
        .fn()
        .mockResolvedValue(
          fixtures.lessons.get(pupilLessonSdkArgs("lesson-slug")),
        );

      const lesson = await pupilLessonQuery(
        {
          ...sdkWithLesson,
          pupilLesson: jest.fn(() =>
            Promise.resolve({
              browseData: [syntheticUnitvariantLessonsFixture()],
              content: [oldContent],
            }),
          ),
        },
        clientWith(get),
      )({ lessonSlug: "lesson-slug" });

      const oldContentCamel = keysToCamelCase(oldContent);
      expect(lesson.content.starterQuiz).toEqual(oldContentCamel.starterQuiz);
      expect(lesson.content.exitQuiz).toEqual(oldContentCamel.exitQuiz);
      expect(lesson.content.videoTitle).toEqual(oldContent.video_title);
    });

    test("keeps the old content when the SDK has no such lesson", async () => {
      const get = jest.fn().mockResolvedValue(null);

      const lesson = await pupilLessonQuery(
        sdkWithLesson,
        clientWith(get),
      )({ lessonSlug: "lesson-slug" });

      expect(lesson.content.lessonTitle).toBe("Old title");
    });

    test("keeps the old content and reports the error when the SDK fails", async () => {
      const error = new Error("SDK request failed");
      const get = jest.fn().mockRejectedValue(error);

      const lesson = await pupilLessonQuery(
        sdkWithLesson,
        clientWith(get),
      )({ lessonSlug: "lesson-slug" });

      expect(lesson.content.lessonTitle).toBe("Old title");
      expect(mockReportError).toHaveBeenCalledWith(error, {
        severity: "warning",
        lessonSlug: "lesson-slug",
      });
    });
  });
});
