import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import { cache } from "react";

import { SubjectPage } from "./Components/SubjectPage";

import { cacheData, CURRICULUM_API_CACHE_TAG } from "@/node-lib/cache";
import { cookiesToObject } from "@/utils/cookiesToObject";
import withPageErrorHandling, {
  AppPageProps,
} from "@/hocs/withPageErrorHandling";
import { isFeatureFlagEnabledServer } from "@/utils/featureFlagChecks/server";
import curriculumApi2023 from "@/node-lib/curriculum-api-2023";
import CMSClient from "@/node-lib/cms";

const PAGE_KEY = "subject-page-test7";

const getCachedSubjectCms = cache(
  cacheData(
    async ({ isPreviewMode }: { isPreviewMode?: boolean }) => {
      const pageData = await CMSClient.subjectPage({
        previewMode: isPreviewMode,
      });

      return pageData;
    },
    ["nc-alignment-checker-cms"],
    // TODO: Re-address in chat with teach squad
    { revalidate: 300 },
  ),
);

const getCachedCurriculumPhaseOptions = cacheData(
  async (slug: string) => {
    const data = await curriculumApi2023.curriculumPhaseOptions({
      includeNonCurriculum: true,
    });
    return data.find((item) => item.slug === slug);
  },
  [PAGE_KEY, "curriculum-phase-options"],
  {
    tags: [PAGE_KEY, CURRICULUM_API_CACHE_TAG],
  },
);

export type SchoolsServerPageParams = {
  subjectSlug: string;
};
const SchoolsServerPage = async (
  props: AppPageProps<SchoolsServerPageParams>,
) => {
  const params = await props.params;
  const cookieStore = await cookies();
  const isEnabled = await isFeatureFlagEnabledServer(
    cookiesToObject(cookieStore),
    "schools-journey",
  );
  const pageData = await getCachedSubjectCms({ isPreviewMode: false });

  const subjectPhaseOptions = await getCachedCurriculumPhaseOptions(
    params.subjectSlug,
  );

  if (!pageData || !isEnabled || !subjectPhaseOptions) {
    return notFound();
  }

  return (
    <SubjectPage
      pageData={pageData}
      subjectSlug={params.subjectSlug}
      subjectPhaseOptions={subjectPhaseOptions}
    />
  );
};

export default withPageErrorHandling(SchoolsServerPage, "schools-journey");
