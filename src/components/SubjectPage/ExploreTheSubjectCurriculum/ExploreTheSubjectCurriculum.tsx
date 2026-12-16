import { OakBox, OakFlex, OakHeading, OakP } from "@oaknational/oak-components";
import { PortableTextComponents } from "@portabletext/react";

import { SubjectPageBlock } from "@/common-lib/cms-types";
import { NewGutterMaxWidth } from "@/components/GenericPagesComponents/NewGutterMaxWidth";
import { PortableTextWithDefaults } from "@/components/SharedComponents/PortableText/PortableText";

type SubjectPagesExploreTheSubjectCurriculumProps = Omit<
  SubjectPageBlock<"SubjectPageExploreTheSubjectCurriculum">,
  "__typename" | "_key"
>;

// need?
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
  // subject,
  bodyRaw,
  // enablePrimaryBody,
  // primaryBodyRaw,
  // enableSecondaryBody,
  // secondaryBodyRaw
}: Readonly<SubjectPagesExploreTheSubjectCurriculumProps>) {
  return (
    <OakBox
      $background="bg-decorative1-main"
      $pt={["spacing-56", "spacing-32", "spacing-32"]}
      $pb={["spacing-56", "spacing-72", "spacing-72"]}
    >
      <NewGutterMaxWidth>
        <OakFlex $flexDirection="column" $maxWidth="spacing-800">
          <OakHeading tag="h1" $font={["heading-4", "heading-2"]}>
            Explore the [subject] curriculum
          </OakHeading>
          <PortableTextWithDefaults
            components={portableTextComponents}
            value={bodyRaw}
          />
        </OakFlex>
      </NewGutterMaxWidth>
    </OakBox>
  );
}
