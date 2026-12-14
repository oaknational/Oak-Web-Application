import type {
  CurriculumGetArgs,
  CurriculumGetResult,
  CurriculumSdkClient,
} from "@oaknational/internal-curriculum-sdk";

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
 * Null when the lesson is not published there.
 */
export const fetchPupilLessonSdkLesson = (
  client: CurriculumSdkClient,
  lessonSlug: string,
): Promise<PupilLessonSdkLesson | null> =>
  client.lessons.get(pupilLessonSdkArgs(lessonSlug));
