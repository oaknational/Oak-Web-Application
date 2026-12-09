import {
  OakFlex,
  OakHeading,
  OakLink,
  OakScreenReader,
  OakSecondaryButton,
} from "@oaknational/oak-components";
import React from "react";

import TagPromotional from "@/components/SharedComponents/TagPromotional";
import { resolveOakHref } from "@/common-lib/urls/urls";
import { useTeacherBrowseAnalytics } from "@/context/TeacherBrowseAnalytics/TeacherBrowseAnalyticsProvider";

export const MediaClipDownloadCard = (props: {
  lessonSlug: string;
  programmeSlug: string;
  unitSlug: string;
}) => {
  const { lessonResourceDownloadStarted } = useTeacherBrowseAnalytics(
    (store) => store.track,
  );
  const { lessonSlug, programmeSlug, unitSlug } = props;
  const downloadHref = resolveOakHref({
    page: "lesson-downloads",
    lessonSlug,
    unitSlug,
    programmeSlug,
    query: { preselected: "all" },
  });
  const helpLink = resolveOakHref({ page: "help-media-clips" });

  return (
    <OakFlex
      $background={"bg-decorative5-subdued"}
      $pa={"spacing-24"}
      $flexDirection={"column"}
      $borderRadius={"border-radius-l"}
      data-testid="media-clip-download-card"
    >
      <OakFlex $mb={"spacing-16"} $flexDirection={["column", "row"]}>
        <TagPromotional $mr={12} size="small" />
        <OakHeading tag={"h3"} $font={"heading-7"}>
          Do you want to embed audio clips in your lesson slides?
        </OakHeading>
      </OakFlex>
      <OakFlex
        $flexDirection={["column", "row"]}
        $alignItems={["flex-start", "center"]}
        $gap={["spacing-32", "spacing-24"]}
      >
        <OakSecondaryButton
          element="a"
          href={downloadHref}
          iconName="download"
          onClick={() => {
            lessonResourceDownloadStarted({
              downloadResourceButtonName: "all",
            });
          }}
          isTrailingIcon={true}
        >
          Download audio clips (MP3)
        </OakSecondaryButton>
        <OakLink
          href={helpLink}
          color={"text-primary"}
          iconName="external"
          isTrailingIcon={true}
          target="_blank"
        >
          How to embed audio clips
          <OakScreenReader>{" (opens in a new tab)"}</OakScreenReader>
        </OakLink>
      </OakFlex>
    </OakFlex>
  );
};

export default MediaClipDownloadCard;
