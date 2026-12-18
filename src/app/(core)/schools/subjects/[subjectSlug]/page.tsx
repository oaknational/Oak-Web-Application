import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import { cache } from "react";

import { SubjectPage } from "./Components/SubjectPage";

import {
  cmsWithCache,
  CURRICULUM_API_CACHE_TAG,
  curriculumApiWithCache,
} from "@/node-lib/cache";
import { cookiesToObject } from "@/utils/cookiesToObject";
import withPageErrorHandling, {
  AppPageProps,
} from "@/hocs/withPageErrorHandling";
import { isFeatureFlagEnabledServer } from "@/utils/featureFlagChecks/server";

const PAGE_KEY = "subject-page";

const getCachedSubjectCms = cache(
  ({ isPreviewMode }: { isPreviewMode?: boolean }) =>
    cmsWithCache({
      queryKey: "subjectPage",
      args: [{ previewMode: isPreviewMode }],
      tags: ["nc-alignment-checker-cms"],
    }),
);

const getCachedCurriculumPhaseOptions = cache(async (slug: string) => {
  const data = await curriculumApiWithCache({
    queryKey: "curriculumPhaseOptions",
    args: [{ includeNonCurriculum: true }],
    tags: [PAGE_KEY, CURRICULUM_API_CACHE_TAG],
  });
  return data.find((item) => item.slug === slug);
});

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
