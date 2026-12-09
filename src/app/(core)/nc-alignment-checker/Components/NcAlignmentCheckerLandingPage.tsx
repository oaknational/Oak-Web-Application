"use client";
import { OakBox, OakFlex } from "@oaknational/oak-components";
import { Fragment } from "react";

import NcAlignmentCheckerLandingPageQuotes from "@/components/NcAlignmentChecker/LandingPageHeaderQuotes";
import {
  NcAlignmentCheckerLandingPage as CmsNcAlignmentCheckerLandingPage,
  NcAlignmentCheckerLandingPageBlock,
  NcAlignmentCheckerLandingPageBlockType,
} from "@/common-lib/cms-types/ncAlignmentChecker";
import NcAlignmentCheckerLandingPageHeader from "@/components/NcAlignmentChecker/LandingPageHeader";
import NcAlignmentCheckerLandingPageSubjectExperts from "@/components/NcAlignmentChecker/LandingPageSubjectExperts";
import ImageTextSplitSection from "@/components/GenericPagesComponents/ImageTextSplitSection";
import FaqsSection from "@/components/GenericPagesComponents/FaqsSection";
import LandingPageSubjectPickerCallout from "@/components/NcAlignmentChecker/LandingPageSubjectPickerCallout";

const pageComponents: {
  [K in NcAlignmentCheckerLandingPageBlockType]: (
    props: NcAlignmentCheckerLandingPageBlock<K>,
  ) => React.ReactNode;
} = {
  NcAlignmentCheckerLandingPageHeader: NcAlignmentCheckerLandingPageHeader,
  NcAlignmentCheckerLandingPageTextAndMedia: ImageTextSplitSection,
  NcAlignmentCheckerLandingPageSubjectExperts:
    NcAlignmentCheckerLandingPageSubjectExperts,
  NcAlignmentCheckerLandingPageQuotes: NcAlignmentCheckerLandingPageQuotes,
  NcAlignmentCheckerLandingPageFaqs: FaqsSection,
  NcAlignmentCheckerLandingPageSubjectPickerCallout:
    LandingPageSubjectPickerCallout,
};

function renderBlock<K extends NcAlignmentCheckerLandingPageBlockType>(
  block: NcAlignmentCheckerLandingPageBlock<K>,
) {
  return pageComponents[block.__typename](block);
}

export function NcAlignmentCheckerLandingPage({
  pageData,
}: Readonly<{
  pageData: CmsNcAlignmentCheckerLandingPage;
}>) {
  return (
    <OakBox $zIndex={"neutral"} $color={"text-primary"}>
      <OakFlex
        $flexDirection="column"
        $gap={["spacing-56", "spacing-80", "spacing-80"]}
      >
        {pageData.blocks?.map((block) => {
          return <Fragment key={block._key}>{renderBlock(block)}</Fragment>;
        })}
      </OakFlex>
    </OakBox>
  );
}
