import { Metadata } from "next";
import { notFound } from "next/navigation";
import { cookies, draftMode } from "next/headers";
import { cache } from "react";

import { NcAlignmentCheckerLandingPage } from "./Components/NcAlignmentCheckerLandingPage";

import { cookiesToObject } from "@/utils/cookiesToObject";
import withPageErrorHandling from "@/hocs/withPageErrorHandling";
import { isFeatureFlagEnabledServer } from "@/utils/featureFlagChecks/server";
import { cmsWithCache } from "@/node-lib/cache";

const getCachedNcAlignmentCheckerCms = cache(
  ({ isPreviewMode }: { isPreviewMode?: boolean }) =>
    cmsWithCache({
      queryKey: "ncAlignmentCheckerLandingPage",
      args: [{ previewMode: isPreviewMode }],
      tags: ["nc-alignment-checker-cms"],
    }),
);

export async function generateMetadata(): Promise<Metadata> {
  const { isEnabled: isPreviewMode } = await draftMode();
  const pageData = await getCachedNcAlignmentCheckerCms({ isPreviewMode });

  return {
    title: pageData?.seo?.title ?? "NC Alignment Checker",
    description: pageData?.seo?.description ?? undefined,
    ...(pageData?.seo?.canonicalURL && {
      alternates: { canonical: pageData.seo.canonicalURL },
    }),
  };
}

const NcAlignmentCheckerServerPage = async () => {
  const cookieStore = await cookies();
  const isEnabled = await isFeatureFlagEnabledServer(
    cookiesToObject(cookieStore),
    "nc-alignment-checker",
  );

  if (!isEnabled) {
    return notFound();
  }

  const { isEnabled: isPreviewMode } = await draftMode();

  const pageData = await getCachedNcAlignmentCheckerCms({
    isPreviewMode,
  });

  if (!pageData) {
    return notFound();
  }

  return <NcAlignmentCheckerLandingPage pageData={pageData} />;
};

export default withPageErrorHandling(
  NcAlignmentCheckerServerPage,
  "nc-alignment-checker",
);
