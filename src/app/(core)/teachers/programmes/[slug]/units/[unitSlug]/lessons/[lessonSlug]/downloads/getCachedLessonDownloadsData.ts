import { cache } from "react";

import {
  CURRICULUM_API_CACHE_TAG,
  curriculumApiWithCache,
} from "@/node-lib/cache";

export const getCachedLessonDownloadsData = cache(
  ({
    programmeSlug,
    unitSlug,
    lessonSlug,
  }: {
    programmeSlug: string;
    unitSlug: string;
    lessonSlug: string;
  }) =>
    curriculumApiWithCache({
      queryKey: "lessonDownloads",
      args: [{ programmeSlug, unitSlug, lessonSlug }],
      tags: ["lesson-download", CURRICULUM_API_CACHE_TAG],
    }),
);
