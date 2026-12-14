import type { LessonContent } from "@/node-lib/curriculum-api-2023/queries/pupilLesson/pupilLesson.schema";
import type { PupilLessonSdkContentGuidance } from "@/node-lib/curriculum-api-2023/queries/pupilLesson/pupilLessonSdkLesson";

/**
 * Fallback for when the internal curriculum SDK has no lesson (not
 * configured, lesson missing there, or preview pages): reads
 * curriculum-api-2023's content guidance into the SDK's shape.
 *
 * The old data has one supervision level for the whole lesson, so every item
 * carries it with the same rating. Delete this once the SDK serves every
 * pupil lesson.
 */
export const legacyContentGuidances = ({
  contentGuidance,
  supervisionLevel,
}: Pick<
  LessonContent,
  "contentGuidance" | "supervisionLevel"
>): PupilLessonSdkContentGuidance[] =>
  (contentGuidance ?? []).map((guidance, index) => ({
    position: index,
    contentGuidanceLabel: guidance.contentguidanceLabel ?? "",
    supervisionLevelsTitle: supervisionLevel ?? "",
    supervisionLevelsSupervisionLevelRating: 0,
  }));
