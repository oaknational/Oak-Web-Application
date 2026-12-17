import { cache } from "react";

import curriculumApi2023 from "@/node-lib/curriculum-api-2023";
import { cacheData, CURRICULUM_API_CACHE_TAG } from "@/node-lib/cache";

const PAGE_KEY = "eyfs-page";
export const getCachedEyfsPageData = cache(
  cacheData(
    async (subjectSlug: string) => {
      return curriculumApi2023.eyfsPage({ subjectSlug });
    },
    [PAGE_KEY],
    {
      tags: [PAGE_KEY, CURRICULUM_API_CACHE_TAG],
    },
  ),
);
