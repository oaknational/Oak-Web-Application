import { FC, useState } from "react";
import {
  OakP,
  OakFlex,
  OakSmallPrimaryInvertedButton,
  OakBox,
} from "@oaknational/oak-components";

import VideoPlayer from "@/components/SharedComponents/VideoPlayer";
import TranscriptViewer from "@/components/TeacherComponents/TranscriptViewer";
import { useTeacherBrowseAnalytics } from "@/context/TeacherBrowseAnalytics/TeacherBrowseAnalyticsProvider";

export interface LessonOverviewVideoProps {
  video: string | null;
  signLanguageVideo: string | null;
  title: string;
  transcriptSentences?: string[] | string | null;
  isLegacy: boolean;
}

export const LessonOverviewVideo: FC<LessonOverviewVideoProps> = ({
  video,
  signLanguageVideo,
  title,
  transcriptSentences,
  isLegacy,
}) => {
  const [signLanguageOn, setSignLanguageOn] = useState(false);
  const [transcriptOn, setTranscriptOn] = useState(false);
  const hasCaptions = transcriptSentences && transcriptSentences.length > 0;
  const toggleSignLanguage = () => {
    setSignLanguageOn(!signLanguageOn);
  };

  const toggleTranscript = () => {
    setTranscriptOn(!transcriptOn);
  };

  const { videoPlayed, videoFinished, videoPaused, videoStarted } =
    useTeacherBrowseAnalytics((state) => state.track);

  return (
    <OakFlex $flexDirection={"column"} $gap={["spacing-24"]}>
      {video && (
        <VideoPlayer
          playbackId={
            signLanguageVideo && signLanguageOn ? signLanguageVideo : video
          }
          playbackPolicy={"signed"}
          title={title}
          location={"lesson"}
          isLegacy={isLegacy}
          defaultHiddenCaptions={signLanguageOn}
          analyticsOverrides={{
            videoPlayed,
            videoFinished,
            videoPaused,
            videoStarted,
          }}
        />
      )}
      <OakFlex
        $flexDirection={["column-reverse", "row"]}
        $alignItems={["start", "center"]}
        $gap={["spacing-16", "spacing-0"]}
      >
        {hasCaptions && (
          <OakSmallPrimaryInvertedButton
            iconName={transcriptOn ? "chevron-up" : "chevron-down"}
            onClick={toggleTranscript}
            isTrailingIcon
            aria-controls="transcript-viewer"
            aria-expanded={transcriptOn}
          >
            {transcriptOn ? "Hide transcript" : "Show transcript"}
          </OakSmallPrimaryInvertedButton>
        )}
        <OakFlex $flexGrow={[0, 1]} $justifyContent={["center", "end"]}>
          {signLanguageVideo && (
            <OakSmallPrimaryInvertedButton
              iconName="sign-language"
              onClick={toggleSignLanguage}
              isTrailingIcon
            >
              {signLanguageOn ? "Hide sign language" : "Show sign language"}
            </OakSmallPrimaryInvertedButton>
          )}
        </OakFlex>
        {!hasCaptions && !signLanguageVideo && (
          <OakP $mt="spacing-24" $textAlign="center">
            Some of our videos, including non-English language videos, do not
            have captions.
          </OakP>
        )}
      </OakFlex>
      {transcriptSentences && transcriptSentences.length > 0 && (
        <OakBox hidden={!transcriptOn}>
          <TranscriptViewer
            transcriptSentences={
              Array.isArray(transcriptSentences)
                ? transcriptSentences
                : [transcriptSentences]
            }
          />
        </OakBox>
      )}
    </OakFlex>
  );
};

export default LessonOverviewVideo;
