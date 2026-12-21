import { capitalize } from "lodash";
import {
  OakBox,
  OakCard,
  OakGrid,
  OakGridArea,
  OakHeading,
} from "@oaknational/oak-components";

import { getCaseStudyTagBackground } from "@/components/GenericPagesComponents/CaseStudiesSection/getCaseStudyTagBackground";
import { SubjectPageBlock } from "@/common-lib/cms-types";
import type { CurriculumPhaseOptions } from "@/node-lib/curriculum-api-2023/queries/curriculumPhaseOptions/curriculumPhaseOptions.query";
import { NewGutterMaxWidth } from "@/components/GenericPagesComponents/NewGutterMaxWidth";
import { resolveOakHref } from "@/common-lib/urls/urls";
import getProxiedSanityAssetUrl from "@/common-lib/urls/getProxiedSanityAssetUrl";
import { formatSubjectName } from "@/components/TeacherComponents/helpers/seoTextHelpers/seoText.helpers";

type SubjectPagesCaseStudiesProps = Pick<
  CurriculumPhaseOptions[number],
  "title"
> &
  Omit<SubjectPageBlock<"SubjectPageCaseStudies">, "__typename" | "_key">;

export default function CaseStudies({
  title,
  caseStudies,
}: Readonly<SubjectPagesCaseStudiesProps>) {
  return (
    <OakBox
      $background="bg-decorative1-subdued"
      $pv={["spacing-56", "spacing-80", "spacing-80"]}
    >
      <NewGutterMaxWidth>
        <OakGrid>
          <OakGridArea
            $colSpan={[12, 10, 8]}
            $colStart={[1, 2, 1]}
            $gap="spacing-16"
          >
            <OakHeading
              tag={"h2"}
              $font={["heading-5", "heading-3"]}
              $mb="spacing-16"
            >
              See how other schools have implemented Oak's{" "}
              {formatSubjectName(title)} curriculum
            </OakHeading>
          </OakGridArea>
          <OakGridArea
            as="ul"
            $colSpan={[12, 10, 10]}
            $colStart={[1, 2, 1]}
            $gap="spacing-16"
            $pa="spacing-0"
          >
            {caseStudies.map((caseStudy) => (
              <OakCard
                key={caseStudy.slug.current}
                as="li"
                heading={caseStudy.title ?? ""}
                headingLevel="div"
                href={resolveOakHref({
                  page: "about-case-study",
                  slug: caseStudy.slug.current,
                })}
                cardOrientation={["column", "row", "row"]}
                imageSrc={
                  getProxiedSanityAssetUrl(caseStudy.image?.asset?.url) ?? ""
                }
                aspectRatio="4/3"
                cardWidth={"100%"}
                tagName={caseStudy.tag ? capitalize(caseStudy.tag) : undefined}
                tagBackground={getCaseStudyTagBackground(caseStudy.tag)}
              />
            ))}
          </OakGridArea>
        </OakGrid>
      </NewGutterMaxWidth>
    </OakBox>
  );
}
