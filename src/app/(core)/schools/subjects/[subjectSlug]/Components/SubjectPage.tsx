"use client";
import { OakBox, OakFlex } from "@oaknational/oak-components";
import { Fragment } from "react";

import ExploreTheSubjectCurriculum from "@/components/SubjectPage/ExploreTheSubjectCurriculum";
import { BlogsPreview } from "@/components/GenericPagesComponents/BlogsPreview";
import { serializeDate } from "@/utils/serializeDate";
import { CurriculumPhaseOptions } from "@/node-lib/curriculum-api-2023/queries/curriculumPhaseOptions/curriculumPhaseOptions.query";
import {
  SubjectPageBlockType,
  SubjectPageBlock,
  SubjectPage as CmsSubjectPage,
} from "@/common-lib/cms-types/subjectPage";

type StubComponentProps = {
  name: string;
  content: unknown;
};
function StubComponent({ name, content }: Readonly<StubComponentProps>) {
  return (
    <OakFlex
      $maxWidth={"spacing-1280"}
      $width={"100%"}
      $mh={"auto"}
      $ph={["spacing-20", "spacing-40"]}
    >
      <OakBox
        as="details"
        $width={"100%"}
        $background={"bg-decorative4-very-subdued"}
        $borderColor={"bg-decorative4-main"}
        $ba={"border-solid-s"}
        $pa="spacing-12"
        $borderRadius={"border-radius-s"}
      >
        <summary>{name}</summary>
        <pre>{JSON.stringify(content, null, 2)}</pre>
      </OakBox>
    </OakFlex>
  );
}

function DefaultComponent(block: SubjectPageBlock<SubjectPageBlockType>) {
  return <StubComponent name={block.__typename} content={block} />;
}

const pageComponents: {
  [K in SubjectPageBlockType]: (
    props: SubjectPageBlock<K> & CurriculumPhaseOptions[number],
  ) => React.ReactNode;
} = {
  SubjectPageHeader: DefaultComponent,
  SubjectPageIntroducingOurSubjectCurriculum: DefaultComponent,
  SubjectPageExploreTheSubjectCurriculum: ExploreTheSubjectCurriculum,
  SubjectPageCaseStudies: DefaultComponent,
  SubjectPageFeaturedBlogs: (block) => {
    return (
      <BlogsPreview
        title="Blogs"
        label="All blogs"
        blogs={(block.blogPosts ?? []).map((blog) => serializeDate(blog))}
        // to do - not sure what the slug should be or who agrees this/where it's used?
        blogPostCategorySlug="research-and-insights"
        backgroundColor="bg-decorative3-very-subdued"
        layout="vertical"
      />
    );
  },
};

function renderBlock<K extends SubjectPageBlockType>(
  block: SubjectPageBlock<K>,
  context: CurriculumPhaseOptions[number],
) {
  const Component: (
    props: SubjectPageBlock<K> & CurriculumPhaseOptions[number],
  ) => React.ReactNode = pageComponents[block.__typename];

  return <Component {...block} {...context} />;
}

export type SubjectPageProps = {
  subjectSlug: string;
  subjectPhaseOptions: CurriculumPhaseOptions[number];
  pageData: CmsSubjectPage;
};
export function SubjectPage({
  subjectSlug,
  subjectPhaseOptions,
  pageData,
}: Readonly<SubjectPageProps>) {
  return (
    <OakBox $zIndex={"neutral"} $color={"text-primary"}>
      <StubComponent
        name={`subjectPhaseOptions slug=${subjectSlug}`}
        content={subjectPhaseOptions}
      />
      <OakFlex $flexDirection="column">
        {pageData.blocks?.map((block) => {
          return (
            <Fragment key={block._key}>
              {renderBlock(block, subjectPhaseOptions)}
            </Fragment>
          );
        })}
      </OakFlex>
    </OakBox>
  );
}
