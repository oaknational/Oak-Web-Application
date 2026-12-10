import type {
  CurriculumGetArgs,
  CurriculumGetResult,
  CurriculumSdkClient,
} from "@oaknational/internal-curriculum-sdk";

import type { LessonContent } from "./pupilLesson.schema";

/**
 * The part of the pupil lesson's content the internal curriculum SDK serves
 * so far. The rest (quizzes, downloads, release date, legacy flags, and the
 * video title the captions file is named after) still comes from
 * curriculum-api-2023's pupilLesson query.
 */
export const pupilLessonSdkArgs = (lessonSlug: string) =>
  ({
    key: { slug: lessonSlug },
    select: {
      lessonId: true,
      title: true,
      pupilLessonOutcome: true,
      phonicsOutcome: true,
      keyLearningPoints: true,
      equipmentAndResources: true,
      teacherTips: true,
      misconceptionsAndCommonMistakes: true,
      keywords: true,
    },
    include: {
      lessonVideo: {
        select: {
          videoId: true,
          mainVideoMuxSecurePlaybackId: true,
          signLanguageVideoMuxSecurePlaybackId: true,
          videoCaptionsTranscript: true,
        },
      },
      contentGuidances: {
        select: {
          contentGuidanceLabel: true,
          contentGuidanceDescription: true,
          contentGuidanceArea: true,
          supervisionLevelsTitle: true,
          supervisionLevelsSupervisionLevelRating: true,
        },
      },
      documents: { select: { documentType: true } },
    },
  }) as const satisfies CurriculumGetArgs<"lesson">;

type SdkLesson = NonNullable<
  CurriculumGetResult<"lesson", ReturnType<typeof pupilLessonSdkArgs>>
>;

export type PupilLessonSdkContent = Pick<
  LessonContent,
  | "lessonId"
  | "lessonSlug"
  | "lessonTitle"
  | "pupilLessonOutcome"
  | "phonicsOutcome"
  | "keyLearningPoints"
  | "equipmentAndResources"
  | "teacherTips"
  | "misconceptionsAndCommonMistakes"
  | "lessonKeywords"
  | "contentGuidance"
  | "supervisionLevel"
  | "videoId"
  | "videoMuxPlaybackId"
  | "videoWithSignLanguageMuxPlaybackId"
  | "transcriptSentences"
  | "hasWorksheetAssetObject"
>;

/**
 * The old view had one supervision level per lesson; the new data has one
 * per guidance item, so take the strictest.
 */
const strictestSupervisionLevel = (
  contentGuidances: SdkLesson["contentGuidances"],
): string | null =>
  contentGuidances.reduce<SdkLesson["contentGuidances"][number] | undefined>(
    (strictest, guidance) =>
      !strictest ||
      guidance.supervisionLevelsSupervisionLevelRating >
        strictest.supervisionLevelsSupervisionLevelRating
        ? guidance
        : strictest,
    undefined,
  )?.supervisionLevelsTitle ?? null;

/** Maps an SDK lesson onto the fields of curriculum-api-2023's LessonContent. */
export const toPupilLessonContent = (
  lesson: SdkLesson,
): PupilLessonSdkContent => ({
  lessonId: lesson.lessonId,
  lessonSlug: lesson.slug,
  lessonTitle: lesson.title,
  pupilLessonOutcome: lesson.pupilLessonOutcome,
  phonicsOutcome: lesson.phonicsOutcome,
  keyLearningPoints: lesson.keyLearningPoints,
  equipmentAndResources: lesson.equipmentAndResources,
  teacherTips: lesson.teacherTips,
  misconceptionsAndCommonMistakes: lesson.misconceptionsAndCommonMistakes,
  lessonKeywords: lesson.keywords,
  contentGuidance:
    lesson.contentGuidances.length > 0
      ? lesson.contentGuidances.map((guidance) => ({
          contentguidanceLabel: guidance.contentGuidanceLabel,
          contentguidanceDescription: guidance.contentGuidanceDescription,
          contentguidanceArea: guidance.contentGuidanceArea,
        }))
      : null,
  supervisionLevel: strictestSupervisionLevel(lesson.contentGuidances),
  videoId: lesson.lessonVideo?.videoId ?? null,
  videoMuxPlaybackId: lesson.lessonVideo?.mainVideoMuxSecurePlaybackId ?? null,
  videoWithSignLanguageMuxPlaybackId:
    lesson.lessonVideo?.signLanguageVideoMuxSecurePlaybackId ?? null,
  transcriptSentences: lesson.lessonVideo?.videoCaptionsTranscript ?? [],
  hasWorksheetAssetObject: lesson.documents.some(
    (document) => document.documentType === "worksheet",
  ),
});

/**
 * Fetches the pupil lesson's content through the internal curriculum SDK.
 * Null when the lesson is not published there.
 */
export const fetchPupilLessonSdkContent = async (
  client: CurriculumSdkClient,
  lessonSlug: string,
): Promise<PupilLessonSdkContent | null> => {
  const lesson = await client.lessons.get(pupilLessonSdkArgs(lessonSlug));
  return lesson ? toPupilLessonContent(lesson) : null;
};
