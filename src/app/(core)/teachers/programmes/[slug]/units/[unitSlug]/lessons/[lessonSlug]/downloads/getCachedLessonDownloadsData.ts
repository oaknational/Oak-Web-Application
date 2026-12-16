import { cache } from "react";

import { cacheData, CURRICULUM_API_CACHE_TAG } from "@/node-lib/cache";
import curriculumApi2023 from "@/node-lib/curriculum-api-2023";

const PAGE_KEY = "lesson-downloads";
export const getCachedLessonDownloadsData = cache(
  cacheData(
    async (programmeSlug: string, unitSlug: string, lessonSlug: string) => {
      return curriculumApi2023.lessonDownloads({
        programmeSlug,
        unitSlug,
        lessonSlug,
      });
    },
    [PAGE_KEY],
    {
      tags: [PAGE_KEY, CURRICULUM_API_CACHE_TAG],
    },
  ),
);
