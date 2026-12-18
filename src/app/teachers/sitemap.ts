import type { MetadataRoute } from "next";
import { unstable_rethrow } from "next/navigation";

import errorReporter from "@/common-lib/error-reporter";
import { curriculumApiWithCache } from "@/node-lib/cache";
import { buildTeachersSitemapEntries } from "@/pages-helpers/teacher/sitemap-pages/sitemapPagesHelper";

const reportError = errorReporter("teachers-sitemap::app");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  try {
    const [data, subjects] = await Promise.all([
      curriculumApiWithCache({
        queryKey: "teachersSitemap",
        args: [],
        tags: ["teachers-sitemap"],
      }),
      curriculumApiWithCache({
        queryKey: "curriculumPhaseOptions",
        args: [{ includeNonCurriculum: true }],
        tags: ["teachers-sitemap"],
      }),
    ]);

    return buildTeachersSitemapEntries(data, subjects);
  } catch (error) {
    unstable_rethrow(error);
    await reportError(error, {});
    throw error;
  }
}
