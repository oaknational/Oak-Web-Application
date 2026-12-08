import {
  FeaturesCamel,
  MediaClipsRecordCamel,
} from "@oaknational/oak-curriculum-schema";

import type {
  MediaClip,
  MediaClipListCamelCase,
} from "@/node-lib/curriculum-api-2023/queries/lessonMediaClips/lessonMediaClips.schema";

export const getPlaybackId = (currentClip: MediaClip) => {
  if (currentClip?.videoObject) {
    const signed = currentClip.videoObject.playbackIds?.find((p) => {
      return p?.policy === "signed";
    });
    return signed?.id;
  }
  return "";
};

export const joinTranscript = (currentClip: MediaClip) => {
  return currentClip.transcriptSentences?.join(" ");
};

export const getPlayingState = (
  currentClipMediaId: string | undefined,
  mediaId: string,
  playedVideosList?: string[],
) => {
  if (mediaId === currentClipMediaId) {
    return "playing";
  } else if (playedVideosList?.includes(mediaId)) {
    return "played";
  } else {
    return "standard";
  }
};

export const getInitialCurrentClip = (
  listOfAllClips: (MediaClip & { learningCycle: string })[],
  videoQueryParam?: string | string[] | undefined,
) => {
  if (videoQueryParam) {
    return listOfAllClips.find((clip) => clip.mediaId === videoQueryParam);
  } else {
    return listOfAllClips[0];
  }
};

export const getMediaClipsContainMP3 = (clips: MediaClip[]) => {
  return Object.values(clips).some(
    (clip) => clip?.mediaObject?.format === "mp3",
  );
};

type LearningCycleVideosTitleMap = {
  isMFL: boolean;
  isPELesson: boolean;
  learningCycleVideos: MediaClipListCamelCase | null;
  lessonOutlines: { lessonOutline: string }[] | null;
};

export const createLearningCycleVideosTitleMap = ({
  isMFL,
  isPELesson,
  learningCycleVideos,
  lessonOutlines,
}: LearningCycleVideosTitleMap) => {
  const learningCyclesArray = learningCycleVideos
    ? Object.keys(learningCycleVideos)
    : [];

  const learningCycleVideosTitleMap: { [key: string]: string | undefined } = {};

  learningCyclesArray.forEach((learningCycle) => {
    const firstVideo = learningCycleVideos?.[learningCycle]?.[0];
    const customTitle = firstVideo?.customTitle;

    // if it is PE lesson and there is a customTitle on the first video use that
    if (isPELesson && customTitle) {
      learningCycleVideosTitleMap[learningCycle] = customTitle;
      // if it is PE lesson with no custom title then the first video of each learning cycle is the title
    } else if (isPELesson) {
      learningCycleVideosTitleMap[learningCycle] =
        firstVideo?.mediaObject?.displayName;
      // for the rest of subjects we hardcode the title for 'intro' learning cycle because there is no lesson outline for it
      // intro is called 'Keywords' for MFL and 'Intro' for the rest of the subjects
    } else if (learningCycle === "intro") {
      learningCycleVideosTitleMap[learningCycle] = isMFL ? "Keywords" : "Intro";
      // for the remaining learning cycles we use the lesson outline as the title
    } else {
      // the last letter of learning cycle is the number of the learning cycle
      const learningCycleNumber: number = Number(learningCycle.slice(-1));
      // lessonOutlineIndex is the learning cycle number - 1 because it is 0 indexed
      const lessonOutlineIndex = learningCycleNumber - 1;
      learningCycleVideosTitleMap[learningCycle] =
        lessonOutlines?.[lessonOutlineIndex]?.lessonOutline;
    }
  });

  return learningCycleVideosTitleMap;
};

type FeaturesWithRestriciton = FeaturesCamel & {
  agfRestrictedDownload?: boolean;
};
export const getMediaClipCylesForDownload = ({
  features,
  mediaClips,
}: {
  features?: FeaturesWithRestriciton | null;
  mediaClips: MediaClipsRecordCamel | null;
}) => {
  const isRestrictedDownload = features?.agfRestrictedDownload;

  return {
    hasIntro: Boolean(mediaClips?.["intro"]?.length) && !isRestrictedDownload,
    hasCycle1: Boolean(mediaClips?.["cycle1"]?.length) && !isRestrictedDownload,
    hasCycle2: Boolean(mediaClips?.["cycle2"]?.length) && !isRestrictedDownload,
    hasCycle3: Boolean(mediaClips?.["cycle3"]?.length) && !isRestrictedDownload,
    hasCycle4: Boolean(mediaClips?.["cycle4"]?.length) && !isRestrictedDownload,
  };
};

const mediaClipCycleKeysByDownloadType = {
  intro: "intro",
  "cycle-1": "cycle1",
  "cycle-2": "cycle2",
  "cycle-3": "cycle3",
  "cycle-4": "cycle4",
} as const;

/**
 * Adds the clip count and total bytes to media clip downloads
 */
export const addMediaClipDownloadStats = <T extends { type: string }>(
  downloads: T[],
  mediaClips: MediaClipsRecordCamel | null,
): (T & { size?: number; clipCount?: number })[] =>
  downloads.map((download) => {
    const cycleKey =
      mediaClipCycleKeysByDownloadType[
        download.type as keyof typeof mediaClipCycleKeysByDownloadType
      ];
    const clips = cycleKey ? mediaClips?.[cycleKey] : undefined;
    if (!clips?.length) {
      return download;
    }
    return {
      ...download,
      clipCount: clips.length,
      size: clips.reduce((total, clip) => total + clip.mediaObject.bytes, 0),
    };
  });

const getMp3MediaClips = (mediaClips: MediaClipsRecordCamel) => {
  return Object.entries(mediaClips).reduce((acc, [cycle, clips]) => {
    const mp3Clips = clips.filter((clip) => clip.mediaObject.format === "mp3");
    acc[cycle] = mp3Clips;
    return acc;
  }, mediaClips);
};

export const getValidMediaClips = (
  mediaClips: MediaClipsRecordCamel,
  isMFL: boolean,
) => {
  const mflMediaClips = isMFL ? (mediaClips ?? {}) : {};
  const mp3MediaClips = getMp3MediaClips(mflMediaClips);

  return mp3MediaClips;
};
