import React, { FC } from "react";
import { OakFlex, OakGrid, OakGridArea } from "@oaknational/oak-components";
import { useFeatureFlagEnabled } from "posthog-js/react";

import MediaClipDownloadCard from "../MediaClipDownloadCard";

import LessonOverviewClipWithThumbnail from "./LessonOverviewClipWithThumbnail";

import { MediaClipListCamelCase } from "@/node-lib/curriculum-api-2023/queries/lessonMediaClips/lessonMediaClips.schema";
import { resolveOakHref } from "@/common-lib/urls";
import { createLearningCycleVideosTitleMap } from "@/components/TeacherComponents/helpers/lessonMediaHelpers/lessonMedia.helpers";
import { useTeacherBrowseAnalytics } from "@/context/TeacherBrowseAnalytics/TeacherBrowseAnalyticsProvider";

type LessonOverviewMediaClipsProps = {
  learningCycleVideos: MediaClipListCamelCase | null;
  unitSlug: string | null;
  programmeSlug: string | null;
  lessonSlug: string;
  isCanonical?: boolean;
  lessonOutline: { lessonOutline: string }[] | null;
  isPELesson: boolean;
  isMFL: boolean;
};
const LessonOverviewMediaClips: FC<LessonOverviewMediaClipsProps> = ({
  learningCycleVideos,
  unitSlug,
  programmeSlug,
  lessonSlug,
  isCanonical,
  lessonOutline,
  isPELesson,
  isMFL,
}) => {
  const audioDownloadEnabled = useFeatureFlagEnabled("teachers-audio-download");
  const { lessonMediaClipsStarted } = useTeacherBrowseAnalytics(
    (store) => store.track,
  );
  const learningCycleVideosTitleMap = createLearningCycleVideosTitleMap({
    isMFL,
    isPELesson,
    learningCycleVideos,
    lessonOutlines: lessonOutline,
  });

  if (!learningCycleVideos) return null;

  return (
    <OakGrid
      $width={"100%"}
      $gridTemplateColumns={[
        "repeat(1, 1fr)",
        "repeat(1, 1fr)",
        "repeat(4, 1fr)",
      ]}
      $rg={"spacing-16"}
    >
      {Object.entries(learningCycleVideos).map(
        ([learningCycleTitle, learningCycleVideos]) => {
          const learningCycleTitleToDisplay =
            learningCycleVideosTitleMap[learningCycleTitle];

          const firstCycleVideo = learningCycleVideos.find(
            (video) => video.order.toString() === "1",
          );
          if (!firstCycleVideo?.videoObject) return null;

          const isAudioClip = firstCycleVideo.mediaObject?.format === "mp3";
          const signedPlaybackId = firstCycleVideo.videoObject.playbackIds.find(
            (playbackId) => {
              return playbackId.policy === "signed";
            },
          );
          if (!signedPlaybackId) return null;

          return (
            <OakFlex
              $flexDirection={"column"}
              $gap={"spacing-40"}
              key={learningCycleTitle}
            >
              <OakGridArea
                $colSpan={[0]}
                $maxWidth={["100%", "100%", "spacing-180"]}
              >
                <LessonOverviewClipWithThumbnail
                  title={learningCycleTitleToDisplay ?? ""}
                  playbackId={
                    isAudioClip
                      ? firstCycleVideo.videoObject.muxAssetId
                      : signedPlaybackId.id
                  }
                  isAudioClip={isAudioClip}
                  playbackPolicy={"signed"}
                  numberOfClips={learningCycleVideos.length}
                  rel="nofollow"
                  href={
                    !isCanonical && programmeSlug && unitSlug
                      ? resolveOakHref({
                          page: "lesson-media",
                          lessonSlug: lessonSlug,
                          programmeSlug,
                          unitSlug,
                          query: { video: String(firstCycleVideo.mediaId) },
                        })
                      : resolveOakHref({
                          page: "lesson-media-canonical",
                          lessonSlug: lessonSlug,
                          query: { video: String(firstCycleVideo.mediaId) },
                        })
                  }
                  onClick={() =>
                    lessonMediaClipsStarted({
                      mediaClipsButtonName: "select clip",
                      learningCycle: learningCycleTitle,
                    })
                  }
                />
              </OakGridArea>
            </OakFlex>
          );
        },
      )}
      {audioDownloadEnabled &&
        isMFL &&
        programmeSlug &&
        unitSlug &&
        Object.values(learningCycleVideos).some((videos) =>
          videos.some((video) => video.mediaObject?.format === "mp3"),
        ) && (
          <OakGridArea $colSpan={[1, 1, 4]}>
            <MediaClipDownloadCard
              lessonSlug={lessonSlug}
              programmeSlug={programmeSlug}
              unitSlug={unitSlug}
            />
          </OakGridArea>
        )}
    </OakGrid>
  );
};

export default LessonOverviewMediaClips;
