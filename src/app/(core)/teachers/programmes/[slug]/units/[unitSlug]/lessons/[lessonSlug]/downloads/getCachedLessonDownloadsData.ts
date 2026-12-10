import { cache } from "react";

import { cacheData } from "@/node-lib/cache";
import curriculumApi2023 from "@/node-lib/curriculum-api-2023";

export const getCachedLessonDownloadsData = cache(
  cacheData(
    async (programmeSlug: string, unitSlug: string, lessonSlug: string) => {
      return curriculumApi2023.lessonDownloads({
        programmeSlug,
        unitSlug,
        lessonSlug,
      });
    },
    ["lesson-downloads"],
  ),
);
