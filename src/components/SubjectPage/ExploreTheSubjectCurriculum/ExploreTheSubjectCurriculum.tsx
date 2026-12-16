import {
  OakFlex,
  OakHeading,
  OakP,
  OakGrid,
  OakGridArea,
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
      <OakP $font={["body-2", "body-1"]}>{children}</OakP>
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
    <NewGutterMaxWidth>
      <OakGrid>
        <OakGridArea
          $pv={["spacing-56", "spacing-80", "spacing-80"]}
          $colSpan={[12, 10, 12]}
          $colStart={[1, 2, 1]}
        >
          <OakFlex
            $flexDirection="column"
            $maxWidth="spacing-800"
            $pb={"spacing-32"}
            $gap={["spacing-16", "spacing-24"]}
          >
            <OakHeading tag="h2" $font={["heading-4", "heading-3"]}>
              Explore the {subjectTitle.toLowerCase()} curriculum
            </OakHeading>
            <PortableTextWithDefaults
              components={portableTextComponents}
              value={bodyRaw}
            />
          </OakFlex>
          <OakGrid $cg="spacing-16" $rg="spacing-32">
            {enablePrimaryBody && (
              <ExploreTheSubjectCurriculumCard
                phase="Primary"
                body={primaryBodyRaw ?? []}
              />
            )}
            {enableSecondaryBody && (
              <ExploreTheSubjectCurriculumCard
                phase="Secondary"
                body={secondaryBodyRaw ?? []}
              />
            )}
          </OakGrid>
        </OakGridArea>
      </OakGrid>
    </NewGutterMaxWidth>
  );
}

// TO DO
// - tests
// - check spacing/font sizes
// story controls?
