import {
  OakBox,
  OakFlex,
  OakHeading,
  OakImage,
  OakP,
  OakGrid,
  OakGridArea,
} from "@oaknational/oak-components";
import { PortableTextComponents } from "@portabletext/react";

import { SubjectPageBlock } from "@/common-lib/cms-types";
import { NewGutterMaxWidth } from "@/components/GenericPagesComponents/NewGutterMaxWidth";
import { PortableTextWithDefaults } from "@/components/SharedComponents/PortableText/PortableText";
import { getCloudinaryImageUrl } from "@/utils/getCloudinaryImageUrl";

type SubjectPagesExploreTheSubjectCurriculumProps = Omit<
  SubjectPageBlock<"SubjectPageExploreTheSubjectCurriculum">,
  "__typename" | "_key"
> & {
  subjectTitle: string;
};

const portableTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <OakP
        $mt={["spacing-12", "spacing-24"]}
        $font={["heading-light-7", "heading-light-6"]}
      >
        {children}
      </OakP>
    ),
  },
};

const SubComponent = (phase: string, body) => (
  <OakGridArea
    $background="bg-decorative1-main"
    $pa="spacing-24"
    $borderRadius="border-radius-m2"
    $colSpan={[12, 12, 6]}
  >
    <OakImage
      src={getCloudinaryImageUrl(
        phase === "Primary"
          ? "svg-illustrations/ks1.png"
          : "icons/teacher-whiteboard-illustration_qumdkt.svg",
      )}
      alt=""
      $width="spacing-120"
      $height="spacing-120"
    />
    <OakHeading tag="h3" $font={["heading-5", "heading-4"]}>
      {phase}
    </OakHeading>
    <PortableTextWithDefaults
      components={portableTextComponents}
      value={body}
    />
  </OakGridArea>
);

export default function ExploreTheSubjectCurriculum({
  subjectTitle,
  bodyRaw,
  enablePrimaryBody,
  primaryBodyRaw,
  enableSecondaryBody,
  secondaryBodyRaw,
}: Readonly<SubjectPagesExploreTheSubjectCurriculumProps>) {
  return (
    <OakBox
      $pt={["spacing-56", "spacing-32", "spacing-32"]}
      $pb={["spacing-56", "spacing-72", "spacing-72"]}
    >
      <NewGutterMaxWidth>
        <OakFlex
          $flexDirection="column"
          $maxWidth="spacing-800"
          $pb={"spacing-24"}
        >
          <OakHeading tag="h2" $font={["heading-4", "heading-3"]}>
            Explore the {subjectTitle.toLowerCase()} curriculum
          </OakHeading>
          <PortableTextWithDefaults
            components={portableTextComponents}
            value={bodyRaw}
          />
        </OakFlex>
        <OakGrid $cg="spacing-16" row-gap="spacing-32">
          {enablePrimaryBody && SubComponent("Primary", primaryBodyRaw)}
          {enableSecondaryBody && SubComponent("Secondary", secondaryBodyRaw)}
        </OakGrid>
      </NewGutterMaxWidth>
    </OakBox>
  );
}

// TO DO
// - bring subject in
// - type checks
// - tests
// - check spacing/font sizes
// split component into proper sub
