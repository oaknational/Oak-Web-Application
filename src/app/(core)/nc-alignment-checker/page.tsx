import { Metadata } from "next";
import { notFound } from "next/navigation";
import { draftMode } from "next/headers";
import { cache } from "react";

import { NcAlignmentCheckerLandingPage } from "./Components/NcAlignmentCheckerLandingPage";

import withPageErrorHandling from "@/hocs/withPageErrorHandling";
import { cacheData } from "@/node-lib/cache";
import CMSClient from "@/node-lib/cms";

const fetchNcAlignmentCheckerCms = cacheData(
  (isPreviewMode: boolean) =>
    CMSClient.ncAlignmentCheckerLandingPage({ previewMode: isPreviewMode }),
  ["nc-alignment-checker-cms"],
  // TODO: Re-address in chat with teach squad
  { revalidate: 300 },
);

const getCachedNcAlignmentCheckerPageData = cache(fetchNcAlignmentCheckerCms);

export async function generateMetadata(): Promise<Metadata> {
  const { isEnabled: isPreviewMode } = await draftMode();
  const pageData = await getCachedNcAlignmentCheckerPageData(isPreviewMode);

  return {
    title: pageData?.seo?.title ?? "NC Alignment Checker",
    description: pageData?.seo?.description ?? undefined,
    ...(pageData?.seo?.canonicalURL && {
      alternates: { canonical: pageData.seo.canonicalURL },
    }),
  };
}

const NcAlignmentCheckerServerPage = async () => {
  const { isEnabled: isPreviewMode } = await draftMode();

  const pageData = await getCachedNcAlignmentCheckerPageData(isPreviewMode);

  if (!pageData) {
    return notFound();
  }

  return <NcAlignmentCheckerLandingPage pageData={pageData} />;
};

export default withPageErrorHandling(
  NcAlignmentCheckerServerPage,
  "nc-alignment-checker",
);
