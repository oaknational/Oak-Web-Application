import { cacheLife, cacheTag } from "next/cache";

import { getFileFromBucket } from "@/utils/gCloudStorage";
import { CAPTIONS_BUCKET_NAME, parseCaptions } from "@/utils/handleTranscript";

export const CAPTIONS_CACHE_TAG = "lesson-caption-file";

/**
 * Caches the raw VTT file (not the parsed transcript, so parsing changes don't
 * serve stale shapes).
 *
 * App Router only: `"use cache"` is not supported in the Pages Router. Keep this
 * in its own module so nothing the Pages Router imports (e.g. `getStaticProps`
 * code using `handleTranscript`) pulls it in.
 */
const getCachedCaptionFile = async (fileName: string) => {
  "use cache";
  cacheTag(CAPTIONS_CACHE_TAG);

  const file = await getFileFromBucket(CAPTIONS_BUCKET_NAME, fileName);
  // getFileFromBucket swallows errors and returns undefined; don't pin a
  // failed download in the cache for the full curriculum lifetime.
  if (file) {
    cacheLife("curriculum");
  } else {
    cacheLife("seconds");
  }
  return file;
};

export const getCachedCaptionsFromFile = async (fileName: string) =>
  parseCaptions(await getCachedCaptionFile(fileName), fileName);
