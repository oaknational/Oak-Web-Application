import { keysToCamelCase } from "zod-to-camel-case";

import lessonDownloadsSchema, {
  downloadsAssetDataSchema,
  LessonAdditionalFilesListSchema,
  PERMITTED_AUDIO_SUBJECTS,
} from "./lessonDownloads.schema";
import { constructDownloadsArray } from "./downloadUtils";
import constructLessonDownloads from "./constructLessonDownloads";
import { rawSyntheticUVLessonSchema } from "./rawSyntheticUVLesson.schema";

import { LessonDownloadsQuery as SdkLessonDownloadsQuery } from "@/node-lib/curriculum-api-2023/generated/sdk";
import OakError from "@/errors/OakError";
import { Sdk } from "@/node-lib/curriculum-api-2023/sdk";
import { applyGenericOverridesAndExceptions } from "@/node-lib/curriculum-api-2023/helpers/overridesAndExceptions";
import {
  addMediaClipDownloadStats,
  createLearningCycleVideosTitleMap,
  getMediaClipCylesForDownload,
  getValidMediaClips,
} from "@/components/TeacherComponents/helpers/lessonMediaHelpers/lessonMedia.helpers";

const lessonDownloadsQuery =
  (sdk: Sdk) =>
  async (args: {
    programmeSlug: string;
    unitSlug: string;
    lessonSlug: string;
  }) => {
    const { lessonSlug, unitSlug, programmeSlug } = args;

    const res = await sdk.lessonDownloads({
      lessonSlug,
      programmeSlug,
      unitSlug,
    });

    const modifiedBrowseData = applyGenericOverridesAndExceptions<
      SdkLessonDownloadsQuery["browse_data"][number]
    >({
      journey: "teacher",
      queryName: "lessonDownloadsQuery",
      browseData: res.browse_data,
    });

    if (
      !res.download_assets ||
      !modifiedBrowseData ||
      modifiedBrowseData.length === 0 ||
      res.download_assets.length === 0
    ) {
      throw new OakError({ code: "curriculum-api/not-found" });
    }

    const { download_assets } = res;

    const {
      has_slide_deck_asset_object,
      has_worksheet_asset_object,
      has_supplementary_asset_object,
      has_worksheet_answers_asset_object,
      has_worksheet_google_drive_downloadable_version,
      has_lesson_guide_object,
      starter_quiz,
      exit_quiz,
      is_legacy,
      expired,
      downloadable_files,
      lesson_release_date,
    } = downloadsAssetDataSchema.parse(download_assets[0]);

    // OWA referes to downloadable_files field in db as additional_files
    // these are additional files that can be downloads for some lessons
    const additionalFiles: LessonAdditionalFilesListSchema = downloadable_files
      ? downloadable_files.map((file) => {
          return {
            exists: !!file.asset_id,
            type: "additional-files",
            label: file.media_object.display_name,
            ext: file.media_object.url.split(".").pop() ?? "",
            size: file.media_object.bytes,
            forbidden: false,
            assetId: file.asset_id,
          };
        })
      : [];

    const parsedBrowseData = modifiedBrowseData.map((bd) =>
      rawSyntheticUVLessonSchema.parse(bd),
    );

    const isMFL = PERMITTED_AUDIO_SUBJECTS.has(
      parsedBrowseData[0]?.programme_fields.subject_slug ?? "",
    );

    const isPELesson =
      parsedBrowseData[0]?.programme_fields.subject_slug ===
      "physical-education";

    const mediaClips = getValidMediaClips(
      keysToCamelCase(parsedBrowseData[0]?.lesson_data.media_clips ?? {}),
      isMFL,
    );

    const lessonOutlines =
      parsedBrowseData[0]?.lesson_data.lesson_outline ?? null;

    const cycleTitleMap = createLearningCycleVideosTitleMap({
      isMFL,
      isPELesson,
      learningCycleVideos: mediaClips,
      lessonOutlines: keysToCamelCase(lessonOutlines),
    });

    const mediaClipDownloads = getMediaClipCylesForDownload({
      mediaClips,
      features: keysToCamelCase(parsedBrowseData?.[0]?.features),
    });

    const downloadsData = {
      hasSlideDeckAssetObject: has_slide_deck_asset_object,
      hasStarterQuiz: starter_quiz ? true : false,
      hasExitQuiz: exit_quiz ? true : false,
      hasWorksheetAssetObject: has_worksheet_asset_object,
      hasWorksheetAnswersAssetObject: has_worksheet_answers_asset_object,
      hasWorksheetGoogleDriveDownloadableVersion:
        has_worksheet_google_drive_downloadable_version,
      hasSupplementaryAssetObject: has_supplementary_asset_object,
      hasLessonGuideObject: has_lesson_guide_object,
      isLegacy: is_legacy,
      lessonReleaseDate: lesson_release_date,
      mediaClips: mediaClipDownloads,
    };

    const downloads = addMediaClipDownloadStats(
      constructDownloadsArray(downloadsData, cycleTitleMap),
      mediaClips,
    );

    // Copyright content pre-parsed
    const currentLesson = modifiedBrowseData.find(
      (lesson) => lesson.lesson_slug === lessonSlug,
    );
    const copyright = currentLesson?.lesson_data.copyright_content
      ? keysToCamelCase(currentLesson?.lesson_data.copyright_content)
      : null;

    const lessonRestrictions = {
      geoRestricted: currentLesson?.features?.agf__geo_restricted ?? false,
      loginRequired: currentLesson?.features?.agf__login_required ?? false,
    };

    const lessonDownloads = constructLessonDownloads({
      downloads,
      additionalFiles,
      lessonSlug,
      parsedBrowseData,
      legacyLessonCopyrightInfo: copyright,
      expired,
    });

    return lessonDownloadsSchema.parse({
      ...lessonDownloads,
      isLegacy: false,
      geoRestricted: lessonRestrictions.geoRestricted,
      loginRequired: lessonRestrictions.loginRequired,
      lessonReleaseDate: lesson_release_date ?? "unpublished",
    });
  };

export type LessonDownloadsQuery = ReturnType<typeof lessonDownloadsQuery>;
export default lessonDownloadsQuery;
