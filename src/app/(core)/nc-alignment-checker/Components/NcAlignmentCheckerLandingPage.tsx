"use client";
import { OakBox, OakCodeRenderer, OakFlex } from "@oaknational/oak-components";
import { Fragment } from "react";

import NcAlignmentCheckerLandingPageQuotes from "@/components/NcAlignmentChecker/LandingPageHeaderQuotes";
import {
  NcAlignmentCheckerLandingPage as CmsNcAlignmentCheckerLandingPage,
  NcAlignmentCheckerLandingPageBlock,
  NcAlignmentCheckerLandingPageBlockType,
} from "@/common-lib/cms-types/ncAlignmentChecker";
import NcAlignmentCheckerLandingPageHeader from "@/components/NcAlignmentChecker/LandingPageHeader";
import ImageTextSplitSection from "@/components/GenericPagesComponents/ImageTextSplitSection";
import { NewGutterMaxWidth } from "@/components/GenericPagesComponents/NewGutterMaxWidth";
import FaqsSection from "@/components/GenericPagesComponents/FaqsSection";
import LandingPageSubjectPickerCallout from "@/components/NcAlignmentChecker/LandingPageSubjectPickerCallout";

function DefaultComponent(
  block: NcAlignmentCheckerLandingPageBlock<NcAlignmentCheckerLandingPageBlockType>,
) {
  return (
    <NewGutterMaxWidth>
      <OakCodeRenderer
        string={"```" + JSON.stringify(block, null, 2) + "```"}
      />
    </NewGutterMaxWidth>
  );
}

const pageComponents: {
  [K in NcAlignmentCheckerLandingPageBlockType]: React.ComponentType<
    NcAlignmentCheckerLandingPageBlock<K>
  >;
} = {
  NcAlignmentCheckerLandingPageHeader: NcAlignmentCheckerLandingPageHeader,
  NcAlignmentCheckerLandingPageTextAndMedia: ImageTextSplitSection,
  NcAlignmentCheckerLandingPageSubjectExperts: DefaultComponent,
  NcAlignmentCheckerLandingPageQuotes: NcAlignmentCheckerLandingPageQuotes,
  NcAlignmentCheckerLandingPageFaqs: FaqsSection,
  NcAlignmentCheckerLandingPageSubjectPickerCallout:
    LandingPageSubjectPickerCallout,
};

function renderBlock<K extends NcAlignmentCheckerLandingPageBlockType>(
  block: NcAlignmentCheckerLandingPageBlock<K>,
) {
  const Component: React.ComponentType<NcAlignmentCheckerLandingPageBlock<K>> =
    pageComponents[block.__typename];

  return <Component {...block} />;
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
