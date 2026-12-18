import { getCachedUnitData } from "../../../getCachedUnitData";
import { getCachedLessonDownloadsData } from "../getCachedLessonDownloadsData";

export const getSuccessData = async (
  programmeSlug: string,
  unitSlug: string,
  lessonSlug: string,
) => {
  try {
    const unitData = await getCachedUnitData(programmeSlug, unitSlug);

    const lessonData = await getCachedLessonDownloadsData({
      programmeSlug,
      unitSlug,
      lessonSlug,
    });

    if (!unitData || !lessonData) {
      return null;
    }

    const hasMediaClips = lessonData.downloads.some((download) => {
      return (
        (download.type.startsWith("cycle-") || download.type === "intro") &&
        download.exists === true
      );
    });

    return {
      lessonTitle: lessonData.lessonTitle,
      lessonSlug: lessonData.lessonSlug,
      lessonReleaseDate: lessonData.lessonReleaseDate ?? "unknown",
      hasMediaClips,
      ...unitData,
    };
  } catch {
    return null;
  }
};
