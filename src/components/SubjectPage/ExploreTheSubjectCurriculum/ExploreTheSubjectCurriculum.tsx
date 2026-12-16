import {
  OakBox,
  OakFlex,
  OakHeading,
  OakP,
  OakGrid,
} from "@oaknational/oak-components";
import { PortableTextComponents } from "@portabletext/react";

import ExploreTheSubjectCurriculumCard from "./ExploreTheSubjectCurriculumCard";

import { SubjectPageBlock } from "@/common-lib/cms-types";
import { NewGutterMaxWidth } from "@/components/GenericPagesComponents/NewGutterMaxWidth";
import { PortableTextWithDefaults } from "@/components/SharedComponents/PortableText/PortableText";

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
          {enablePrimaryBody && (
            <ExploreTheSubjectCurriculumCard
              phase="Primary"
              body={primaryBodyRaw}
            />
          )}
          {enableSecondaryBody && (
            <ExploreTheSubjectCurriculumCard
              phase="Secondary"
              body={secondaryBodyRaw}
            />
          )}
        </OakGrid>
      </NewGutterMaxWidth>
    </OakBox>
  );
}

// TO DO
// - type checks
// - tests
// - check spacing/font sizes
// split component into proper sub
