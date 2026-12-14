import type { PupilLessonPageProps } from "./pupilLessonPage.types";

import type { PupilLessonSdkContentGuidance } from "@/node-lib/internal-curriculum-api/pupilLesson";

/**
 * Fallback for when there is no SDK lesson (SDK not configured, lesson
 * missing there, or preview pages): reads curriculum-api-2023's content
 * guidance into the SDK's shape, so components take one shape.
 *
 * The old data has one supervision level for the whole lesson, so every item
 * carries it with the same rating. Delete this once the SDK serves every
 * pupil lesson.
 */
export const legacyContentGuidances = ({
  contentGuidance,
  supervisionLevel,
}: Pick<
  PupilLessonPageProps["lessonContent"],
  "contentGuidance" | "supervisionLevel"
>): PupilLessonSdkContentGuidance[] =>
  (contentGuidance ?? []).map((guidance, index) => ({
    position: index,
    contentGuidanceLabel: guidance.contentguidanceLabel ?? "",
    supervisionLevelsTitle: supervisionLevel ?? "",
    supervisionLevelsSupervisionLevelRating: 0,
  }));

/**
 * The lesson's content guidance, from the SDK when it has the lesson,
 * otherwise from curriculum-api-2023's content.
 *
 * An SDK lesson with no guidance means the lesson has none, so `??` (not
 * `||`) keeps an empty list rather than falling back.
 */
export const selectContentGuidances = ({
  sdkLesson,
  lessonContent,
}: Pick<
  PupilLessonPageProps,
  "sdkLesson" | "lessonContent"
>): PupilLessonSdkContentGuidance[] =>
  sdkLesson?.contentGuidances ?? legacyContentGuidances(lessonContent);
