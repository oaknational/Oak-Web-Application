import type {
  CurriculumGetArgs,
  CurriculumGetResult,
} from "@oaknational/internal-curriculum-sdk";

import { getInternalCurriculumClient } from "./client";

import errorReporter from "@/common-lib/error-reporter";

const reportError = errorReporter("internal-curriculum-api::pupilLesson");

/**
 * What the pupil lesson pages read through the internal curriculum SDK.
 *
 * The result is passed to the pages in the SDK's own shape, not mapped onto
 * curriculum-api-2023's `LessonContent`. Select only the columns a migrated
 * component reads, and add to this as more components move over. Column docs
 * are in the SDK's CATALOG.md.
 */
export const pupilLessonSdkArgs = (lessonSlug: string) =>
  ({
    key: { slug: lessonSlug },
    select: {
      slug: true,
    },
    include: {
      contentGuidances: {
        select: {
          position: true,
          contentGuidanceLabel: true,
          supervisionLevelsTitle: true,
          supervisionLevelsSupervisionLevelRating: true,
        },
      },
    },
  }) as const satisfies CurriculumGetArgs<"lesson">;

export type PupilLessonSdkLesson = NonNullable<
  CurriculumGetResult<"lesson", ReturnType<typeof pupilLessonSdkArgs>>
>;

/**
 * The columns of one content guidance item that the pupil components read.
 * The SDK's rows also carry the `slug` they are joined on, which components
 * don't need.
 */
export type PupilLessonSdkContentGuidance = Pick<
  PupilLessonSdkLesson["contentGuidances"][number],
  | "position"
  | "contentGuidanceLabel"
  | "supervisionLevelsTitle"
  | "supervisionLevelsSupervisionLevelRating"
>;

/**
 * Fetches the pupil lesson through the internal curriculum SDK.
 *
 * Null when the SDK is not configured, has no such lesson, or fails.
 * Failures are reported as warnings, and the pages fall back to
 * curriculum-api-2023's content.
 */
export const fetchPupilLessonSdkLesson = async (
  lessonSlug: string,
  getClient: typeof getInternalCurriculumClient = getInternalCurriculumClient,
): Promise<PupilLessonSdkLesson | null> => {
  const client = getClient();
  if (!client) {
    return null;
  }
  try {
    return await client.lessons.get(pupilLessonSdkArgs(lessonSlug));
  } catch (error) {
    reportError(error, { severity: "warning", lessonSlug });
    return null;
  }
};
