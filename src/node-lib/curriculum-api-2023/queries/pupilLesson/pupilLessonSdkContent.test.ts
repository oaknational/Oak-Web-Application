/**
 * @jest-environment node
 */
import { fixtures } from "@oaknational/internal-curriculum-sdk/fixtures";
import type { CurriculumSdkClient } from "@oaknational/internal-curriculum-sdk";

import {
  fetchPupilLessonSdkContent,
  pupilLessonSdkArgs,
  toPupilLessonContent,
} from "./pupilLessonSdkContent";

const args = pupilLessonSdkArgs("adding-fractions");

const lessonFixture = (
  overrides: Parameters<typeof fixtures.lessons.get<typeof args>>[1] = {},
) => fixtures.lessons.get(args, overrides);

describe("toPupilLessonContent()", () => {
  test("maps the lesson's own columns to their old names", () => {
    const content = toPupilLessonContent(
      lessonFixture({
        lessonId: 42,
        slug: "adding-fractions",
        title: "Adding fractions",
        pupilLessonOutcome: "I can add fractions.",
        keywords: [{ keyword: "numerator", description: "The top number" }],
      }),
    );

    expect(content).toMatchObject({
      lessonId: 42,
      lessonSlug: "adding-fractions",
      lessonTitle: "Adding fractions",
      pupilLessonOutcome: "I can add fractions.",
      lessonKeywords: [{ keyword: "numerator", description: "The top number" }],
    });
  });

  test("maps the lessonVideo edge to the old video columns", () => {
    const content = toPupilLessonContent(
      lessonFixture({
        lessonVideo: {
          videoId: 7,
          mainVideoMuxSecurePlaybackId: "main-playback-id",
          signLanguageVideoMuxSecurePlaybackId: "bsl-playback-id",
          videoCaptionsTranscript: "Hello.\nWelcome to the lesson.",
        },
      }),
    );

    expect(content).toMatchObject({
      videoId: 7,
      videoMuxPlaybackId: "main-playback-id",
      videoWithSignLanguageMuxPlaybackId: "bsl-playback-id",
      transcriptSentences: "Hello.\nWelcome to the lesson.",
    });
  });

  test("leaves the video columns empty when the lesson has no video", () => {
    const content = toPupilLessonContent(lessonFixture({ lessonVideo: null }));

    expect(content).toMatchObject({
      videoId: null,
      videoMuxPlaybackId: null,
      videoWithSignLanguageMuxPlaybackId: null,
      transcriptSentences: [],
    });
  });

  test("uses the strictest guidance's supervision level for the lesson", () => {
    const content = toPupilLessonContent(
      lessonFixture({
        contentGuidances: [
          {
            contentGuidanceLabel: "Contains conflict",
            supervisionLevelsTitle: "Adult supervision recommended",
            supervisionLevelsSupervisionLevelRating: 2,
          },
          {
            contentGuidanceLabel: "Uses equipment",
            supervisionLevelsTitle: "Adult supervision required",
            supervisionLevelsSupervisionLevelRating: 3,
          },
          {
            contentGuidanceLabel: "Mentions feelings",
            supervisionLevelsTitle: "Adult support advised",
            supervisionLevelsSupervisionLevelRating: 1,
          },
        ],
      }),
    );

    expect(content.supervisionLevel).toBe("Adult supervision required");
    expect(content.contentGuidance?.map((g) => g.contentguidanceLabel)).toEqual(
      ["Contains conflict", "Uses equipment", "Mentions feelings"],
    );
  });

  test("has no guidance or supervision level when the lesson has none", () => {
    const content = toPupilLessonContent(
      lessonFixture({ contentGuidances: [] }),
    );

    expect(content.contentGuidance).toBeNull();
    expect(content.supervisionLevel).toBeNull();
  });

  test("has a worksheet only when the lesson has a worksheet document", () => {
    const withWorksheet = toPupilLessonContent(
      lessonFixture({
        documents: [
          { documentType: "slidedeck" },
          { documentType: "worksheet" },
        ],
      }),
    );
    const withoutWorksheet = toPupilLessonContent(
      lessonFixture({ documents: [{ documentType: "slidedeck" }] }),
    );

    expect(withWorksheet.hasWorksheetAssetObject).toBe(true);
    expect(withoutWorksheet.hasWorksheetAssetObject).toBe(false);
  });
});

describe("fetchPupilLessonSdkContent()", () => {
  const clientReturning = (
    lesson: ReturnType<typeof lessonFixture> | null,
  ): { client: CurriculumSdkClient; get: jest.Mock } => {
    const get = jest.fn().mockResolvedValue(lesson);
    return {
      client: { lessons: { get, list: jest.fn() } } as CurriculumSdkClient,
      get,
    };
  };

  test("gets the lesson by slug", async () => {
    const { client, get } = clientReturning(lessonFixture());

    await fetchPupilLessonSdkContent(client, "adding-fractions");

    expect(get).toHaveBeenCalledWith(
      expect.objectContaining({ key: { slug: "adding-fractions" } }),
    );
  });

  test("returns null when the lesson is not published", async () => {
    const { client } = clientReturning(null);

    await expect(
      fetchPupilLessonSdkContent(client, "missing-lesson"),
    ).resolves.toBeNull();
  });
});
