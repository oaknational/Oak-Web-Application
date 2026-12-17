import {
  OakBio,
  OakGrid,
  OakGridArea,
  OakHeading,
  OakBox,
  OakP,
} from "@oaknational/oak-components";
import { PortableTextComponents } from "@portabletext/react";

import { PortableTextWithDefaults } from "@/components/SharedComponents/PortableText/PortableText";
import { NcAlignmentCheckerLandingPageBlock } from "@/common-lib/cms-types";
import getProxiedSanityAssetUrl from "@/common-lib/urls/getProxiedSanityAssetUrl";
import { NewGutterMaxWidth } from "@/components/GenericPagesComponents/NewGutterMaxWidth";

type NcAlignmentCheckerLandingPageSubjectExpertsProps = Omit<
  NcAlignmentCheckerLandingPageBlock<"NcAlignmentCheckerLandingPageSubjectExperts">,
  "__typename" | "_key"
>;

const portableTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <OakP $font={["body-2", "body-1", "body-1"]} $mt={["spacing-12"]}>
        {children}
      </OakP>
    ),
  },
};

export default function NcAlignmentCheckerLandingPageSubjectExperts({
  bodyRaw,
  title,
  people,
}: Readonly<NcAlignmentCheckerLandingPageSubjectExpertsProps>) {
  return (
    <NewGutterMaxWidth>
      <OakBox>
        <OakGrid $rg="spacing-32">
          <OakGridArea $colSpan={[12, 10, 5]} $colStart={[1, 2, 1]}>
            <OakHeading tag="h2" $font={["heading-4", "heading-3"]}>
              {title}
            </OakHeading>
            <PortableTextWithDefaults
              components={portableTextComponents}
              value={bodyRaw}
            />
          </OakGridArea>
          <OakGridArea $colSpan={[12, 10, 7]} $colStart={[1, 2, 7]}>
            <OakGrid
              $rg={"spacing-32"}
              $cg={"spacing-16"}
              $gridTemplateColumns={"repeat(2, 1fr)"}
              as="ul"
              $pl={"spacing-0"}
            >
              {people.map((person) => (
                <OakGridArea $colSpan={[2, 1, 1]} as="li" key={person.id}>
                  <OakBio
                    name={person.name}
                    title={person.role || ""}
                    imageSrc={
                      getProxiedSanityAssetUrl(person.image?.asset?.url) || ""
                    }
                    imageAlt={person.image?.altText || `${person.name} image`}
                  />
                </OakGridArea>
              ))}
            </OakGrid>
          </OakGridArea>
        </OakGrid>
      </OakBox>
    </NewGutterMaxWidth>
  );
}
