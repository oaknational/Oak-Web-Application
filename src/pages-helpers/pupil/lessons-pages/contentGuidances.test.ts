/**
 * @jest-environment node
 */
import { fixtures } from "@oaknational/internal-curriculum-sdk/fixtures";

import { selectContentGuidances } from "./contentGuidances";

import { formatContentGuidanceText } from "@/components/PupilComponents/Views/PupilLessonOverview/helpers/formatContentGuidanceText";
import { lessonContentFixture } from "@/node-lib/curriculum-api-2023/fixtures/lessonContent.fixture";
import {
  pupilLessonSdkArgs,
  PupilLessonSdkContentGuidance,
} from "@/node-lib/internal-curriculum-api/pupilLesson";

const sdkLessonWith = (contentGuidances: PupilLessonSdkContentGuidance[]) =>
  fixtures.lessons.get(pupilLessonSdkArgs("lesson-slug"), {
    contentGuidances,
  });

const lessonContent = lessonContentFixture({
  contentGuidance: [
    {
      contentguidanceLabel: "Old label",
      contentguidanceDescription: null,
      contentguidanceArea: null,
    },
  ],
  supervisionLevel: "Old level",
});

const labels = (guidances: ReturnType<typeof selectContentGuidances>) =>
  guidances.map((guidance) => guidance.contentGuidanceLabel);

describe("selectContentGuidances", () => {
  it("prefers the SDK when both sources have guidance", () => {
    const sdkLesson = sdkLessonWith([
      {
        position: 1,
        contentGuidanceLabel: "New label",
        supervisionLevelsTitle: "New level",
        supervisionLevelsSupervisionLevelRating: 2,
      },
    ]);

    expect(
      labels(selectContentGuidances({ sdkLesson, lessonContent })),
    ).toEqual(["New label"]);
  });

  it("shows no guidance when the SDK lesson has none", () => {
    const sdkLesson = sdkLessonWith([]);

    expect(selectContentGuidances({ sdkLesson, lessonContent })).toEqual([]);
  });

  it("falls back to the old content without an SDK lesson", () => {
    expect(
      labels(selectContentGuidances({ sdkLesson: null, lessonContent })),
    ).toEqual(["Old label"]);
  });

  it("formats the old content the same as before", () => {
    const guidances = selectContentGuidances({
      sdkLesson: null,
      lessonContent: lessonContentFixture({
        contentGuidance: [
          {
            contentguidanceLabel: "Threat",
            contentguidanceDescription: null,
            contentguidanceArea: null,
          },
          {
            contentguidanceLabel: "Mild violence.",
            contentguidanceDescription: null,
            contentguidanceArea: null,
          },
        ],
        supervisionLevel: "Adult supervision recommended",
      }),
    });

    expect(formatContentGuidanceText(guidances)).toBe(
      "Threat. Mild violence. Adult supervision recommended.",
    );
  });

  it("has no supervision level when the old content had none", () => {
    const guidances = selectContentGuidances({
      sdkLesson: null,
      lessonContent: lessonContentFixture({
        contentGuidance: [
          {
            contentguidanceLabel: "Scenes of conflict",
            contentguidanceDescription: null,
            contentguidanceArea: null,
          },
        ],
        supervisionLevel: null,
      }),
    });

    expect(formatContentGuidanceText(guidances)).toBe("Scenes of conflict.");
  });

  it("is empty when the old content has no guidance", () => {
    expect(
      selectContentGuidances({
        sdkLesson: null,
        lessonContent: lessonContentFixture({ contentGuidance: null }),
      }),
    ).toEqual([]);
  });
});
