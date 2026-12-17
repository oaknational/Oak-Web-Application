"use client";
import { OakBox, OakFlex } from "@oaknational/oak-components";
import { Fragment } from "react";

import { CurriculumPhaseOptions } from "@/node-lib/curriculum-api-2023/queries/curriculumPhaseOptions/curriculumPhaseOptions.query";
import {
  SubjectPageBlockType,
  SubjectPageBlock,
  SubjectPage as CmsSubjectPage,
} from "@/common-lib/cms-types/subjectPage";
import { SubjectPageHeader } from "@/components/GenericPagesComponents/SubjectPageHeader";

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

type BlockProps<K extends SubjectPageBlockType = SubjectPageBlockType> = {
  subjectPhaseOptions: CurriculumPhaseOptions[number];
  block: SubjectPageBlock<K>;
};

function DefaultComponent({ block }: Readonly<BlockProps>) {
  return <StubComponent name={block.__typename} content={block} />;
}

export function buildKeyStages(
  keyStages?: { slug: string; title: string }[] | null,
) {
  const numbers = [
    ...new Set(
      (keyStages ?? [])
        .map((ks) => Number(/^ks(\d+)$/i.exec(ks.slug)?.[1]))
        .filter((n) => !Number.isNaN(n)),
    ),
  ].sort((a, b) => a - b);

  if (numbers.length === 0) return "";

  // Group consecutive numbers into ranges, e.g. [1,2,4] => ["1-2", "4"]
  const groups: string[] = [];
  let start = numbers[0]!;
  for (let i = 1; i <= numbers.length; i++) {
    const prev = numbers[i - 1]!;
    if (numbers[i] !== prev + 1) {
      groups.push(start === prev ? `${start}` : `${start}-${prev}`);
      start = numbers[i]!;
    }
  }

  const label = numbers.length === 1 ? "Key stage" : "Key stages";
  const last = groups.pop();
  const joined = groups.length ? `${groups.join(", ")} & ${last}` : last;
  return `${label} ${joined}`;
}

const pageComponents: {
  [K in SubjectPageBlockType]: (props: BlockProps<K>) => React.ReactNode;
} = {
  SubjectPageHeader: ({
    subjectPhaseOptions,
    block,
  }: BlockProps<"SubjectPageHeader">) => {
    const keyStagesLabel = buildKeyStages(subjectPhaseOptions.keystages);
    return (
      <SubjectPageHeader
        title={subjectPhaseOptions.title}
        keyStages={keyStagesLabel}
        {...block}
      />
    );
  },
  SubjectPageIntroducingOurSubjectCurriculum: DefaultComponent,
  SubjectPageExploreTheSubjectCurriculum: DefaultComponent,
  SubjectPageCaseStudies: DefaultComponent,
  SubjectPageFeaturedBlogs: DefaultComponent,
};

function renderBlock<K extends SubjectPageBlockType>(props: BlockProps<K>) {
  return pageComponents[props.block.__typename](props);
}

export type SubjectPageProps = {
  subjectSlug: string;
  subjectPhaseOptions: CurriculumPhaseOptions[number];
  pageData: CmsSubjectPage;
};
export function SubjectPage({
  subjectPhaseOptions,
  pageData,
}: Readonly<SubjectPageProps>) {
  return (
    <OakBox $zIndex={"neutral"} $color={"text-primary"}>
      <OakFlex $flexDirection="column">
        {pageData.blocks?.map((block) => {
          return (
            <Fragment key={block._key}>
              {renderBlock({ subjectPhaseOptions, block })}
            </Fragment>
          );
        })}
      </OakFlex>
    </OakBox>
  );
}
