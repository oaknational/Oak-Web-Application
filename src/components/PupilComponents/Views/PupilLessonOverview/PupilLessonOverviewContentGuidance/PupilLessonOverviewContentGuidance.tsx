import {
  OakFlex,
  OakHeading,
  OakIcon,
  OakSpan,
} from "@oaknational/oak-components";

import { formatContentGuidanceText } from "../helpers/formatContentGuidanceText";

import type { PupilLessonSdkContentGuidance } from "@/node-lib/curriculum-api-2023/queries/pupilLesson/pupilLessonSdkLesson";

export type PupilLessonOverviewContentGuidanceProps = {
  /** The lesson's content guidance, in the internal curriculum SDK's shape. */
  contentGuidances: PupilLessonSdkContentGuidance[];
  heading?: string;
};

export const PupilLessonOverviewContentGuidance = ({
  contentGuidances,
  heading = "Content guidance",
}: PupilLessonOverviewContentGuidanceProps) => {
  if (contentGuidances.length === 0) {
    return null;
  }

  return (
    <>
      <OakFlex
        $gap="spacing-8"
        $flexDirection="row"
        $alignItems="center"
        $mb="spacing-16"
      >
        <OakIcon iconName="warning" $colorFilter="icon-warning" />
        <OakHeading tag="h2" $font="heading-7">
          {heading}
        </OakHeading>
      </OakFlex>

      <OakSpan $font="body-1">
        {formatContentGuidanceText(contentGuidances)}
      </OakSpan>
    </>
  );
};
