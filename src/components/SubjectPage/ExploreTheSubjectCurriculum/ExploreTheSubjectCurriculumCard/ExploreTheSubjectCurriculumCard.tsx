import {
  OakHeading,
  OakImage,
  OakP,
  OakGridArea,
} from "@oaknational/oak-components";
import { PortableTextBlock, PortableTextComponents } from "@portabletext/react";

import { PortableTextWithDefaults } from "@/components/SharedComponents/PortableText/PortableText";
import { getCloudinaryImageUrl } from "@/utils/getCloudinaryImageUrl";

type SubjectPagesExploreTheSubjectCurriculumCardProps = {
  phase: string;
  body: PortableTextBlock[];
};

const portableTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <OakP $font={["body-2", "body-1"]}>{children}</OakP>
    ),
  },
};

export default function ExploreTheSubjectCurriculumCard({
  phase,
  body,
}: Readonly<SubjectPagesExploreTheSubjectCurriculumCardProps>) {
  return (
    <OakGridArea
      $background="bg-decorative1-main"
      $pa={["spacing-16", "spacing-32"]}
      $borderRadius="border-radius-m2"
      $colSpan={[12, 12, 6]}
      $gap="spacing-12"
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
}
