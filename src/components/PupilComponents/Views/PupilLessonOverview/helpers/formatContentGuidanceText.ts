import type { PupilLessonSdkContentGuidance } from "@/node-lib/curriculum-api-2023/queries/pupilLesson/pupilLessonSdkLesson";

const withFullStop = (text: string) => (text.endsWith(".") ? text : `${text}.`);

/**
 * The supervision level shown for the whole lesson. Each guidance item has
 * its own level, so take the strictest (highest rating).
 */
export const getStrictestSupervisionLevel = (
  contentGuidances: PupilLessonSdkContentGuidance[],
): string | null =>
  contentGuidances.reduce<PupilLessonSdkContentGuidance | undefined>(
    (strictest, guidance) =>
      !strictest ||
      guidance.supervisionLevelsSupervisionLevelRating >
        strictest.supervisionLevelsSupervisionLevelRating
        ? guidance
        : strictest,
    undefined,
  )?.supervisionLevelsTitle || null;

/**
 * The guidance labels in display order, followed by the strictest
 * supervision level, e.g. "Threat. Mild violence. Adult supervision
 * recommended."
 */
export const formatContentGuidanceText = (
  contentGuidances: PupilLessonSdkContentGuidance[],
) => {
  const labels = [...contentGuidances]
    .sort((a, b) => a.position - b.position)
    .map((guidance) => guidance.contentGuidanceLabel)
    .filter(Boolean)
    .map(withFullStop);
  const supervisionLevel = getStrictestSupervisionLevel(contentGuidances);

  return [
    ...labels,
    ...(supervisionLevel ? [withFullStop(supervisionLevel)] : []),
  ].join(" ");
};
