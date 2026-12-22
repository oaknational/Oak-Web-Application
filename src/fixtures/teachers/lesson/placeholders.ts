/**
 * Placeholders for embedded media in lesson fixtures, so stories make no external requests
 * VideoPlayer and LessonOverviewPresentation are marked `data-chromatic="ignore"`.
 */
export const placeholderSlidesUrl =
  "https://docs.google.com/presentation/d/storybook-placeholder/edit";
export const placeholderDocUrl =
  "https://docs.google.com/document/d/storybook-placeholder/edit";
export const placeholderVideoPlaybackId = "storybook-video-playback-id";
export const placeholderSignLanguagePlaybackId =
  "storybook-sign-language-video-playback-id";
export const placeholderMediaClipUrl =
  "https://example.com/storybook-media-clip.mp4";

export const placeholderImageUrl = (width: number, height: number) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="#e4e4e4"/></svg>`,
  )}`;
