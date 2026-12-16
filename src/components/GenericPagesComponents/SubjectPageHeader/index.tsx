import {
  OakVideo,
  OakFlex,
  OakHeading,
  OakBox,
  parseSpacing,
  OakP,
} from "@oaknational/oak-components";
import styled from "styled-components";
import { PortableTextBlock } from "@portabletext/types";

import { Video } from "@/common-lib/cms-types";
import VideoPlayer from "@/components/SharedComponents/VideoPlayer";
import { PortableTextWithDefaults } from "@/components/SharedComponents/PortableText";
import { NewGutterMaxWidth } from "@/components/GenericPagesComponents/NewGutterMaxWidth";

const CustomGrid = styled(OakBox)`
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  row-gap: ${parseSpacing("spacing-40")};
  column-gap: ${parseSpacing("spacing-16")};

  @media (min-width: 999px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export type SubjectPageHeaderProps = {
  title: string;
  bodyRaw: PortableTextBlock[];
  video: Video;
  videoDescription: string;
  keyStages: string;
};

export function SubjectPageHeader({
  videoDescription,
  video,
  title,
  keyStages,
  bodyRaw,
}: Readonly<SubjectPageHeaderProps>) {
  return (
    <NewGutterMaxWidth>
      <CustomGrid $pt="spacing-32" $pb="spacing-72">
        <OakFlex $flexDirection={"column"} $gap={"spacing-16"}>
          <OakFlex
            $flexDirection={"column"}
            $gap={"spacing-12"}
            $alignItems={"flex-start"}
          >
            <OakP $font={"body-2-bold"}>{keyStages}</OakP>
            <OakFlex
              $alignItems={"flex-start"}
              $background={"bg-decorative2-main"}
              $ph={"spacing-4"}
              $gap={"spacing-8"}
            >
              <OakHeading
                tag={"h1"}
                $color={"text-primary"}
                $font={["heading-4", "heading-2", "heading-2"]}
              >
                {title}
              </OakHeading>
            </OakFlex>
          </OakFlex>
          <PortableTextWithDefaults
            value={bodyRaw}
            components={{
              block: {
                normal: ({ children }) => (
                  <OakP
                    $font={[
                      "heading-light-5",
                      "heading-light-3",
                      "heading-light-3",
                    ]}
                  >
                    {children}
                  </OakP>
                ),
              },
            }}
          />
        </OakFlex>
        <OakFlex $flexDirection={"column"}>
          <OakVideo
            videoSlot={
              <VideoPlayer
                playbackPolicy="public"
                thumbnailTime={video.video.asset.thumbTime}
                playbackId={video.video.asset.playbackId}
                title={video.title}
                location="marketing"
                omitBorder={true}
              />
            }
            body={videoDescription}
            transcript={video.transcript}
            showTranscript={true}
          />
        </OakFlex>
      </CustomGrid>
    </NewGutterMaxWidth>
  );
}
