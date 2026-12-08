"use client";

import { ReactNode, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ActionsCamel } from "@oaknational/oak-curriculum-schema";
import {
  OakBox,
  OakHandDrawnHR,
  OakMaxWidth,
  OakPrimaryButton,
} from "@oaknational/oak-components";
import { useFeatureFlagEnabled } from "posthog-js/react";

import { getResourcesWithoutLegacyCopyright } from "../TeacherComponents/helpers/downloadAndShareHelpers/downloadsLegacyCopyright";
import { useOnboardingStatus } from "../TeacherComponents/hooks/useOnboardingStatus";
import { waitForLinkCallback } from "../SharedComponents/helpers/downloadAndShareHelpers/createAndClickHiddenDownloadLink";

import useLessonDownloadExistenceCheck, {
  LessonDownloadFileSizes,
} from "@/components/TeacherComponents/hooks/downloadAndShareHooks/useLessonDownloadExistenceCheck";
import useLessonDownload from "@/components/TeacherComponents/hooks/downloadAndShareHooks/useLessonDownload";
import {
  DownloadResourceType,
  ResourceFormValues,
} from "@/components/TeacherComponents/types/downloadAndShare.types";
import DownloadCardGroup from "@/components/TeacherComponents/DownloadCardGroup";
import debouncedSubmit from "@/components/TeacherComponents/helpers/downloadAndShareHelpers/downloadDebounceSubmit";
import { LessonPathway } from "@/components/TeacherComponents/types/lesson.types";
import DownloadPageWithAccordion from "@/components/TeacherComponents/DownloadPageWithAccordion";
import {
  LessonDownloadsPageData,
  NextLesson,
} from "@/node-lib/curriculum-api-2023/queries/lessonDownloads/lessonDownloads.schema";
import type { LessonListSchema } from "@/node-lib/curriculum-api-2023/shared.schema";
import { useResourceFormState } from "@/components/TeacherComponents/hooks/downloadAndShareHooks/useResourceFormState";
import { useHubspotSubmit } from "@/components/TeacherComponents/hooks/downloadAndShareHooks/useHubspotSubmit";
import { LEGACY_COHORT } from "@/config/cohort";
import { LegacyCopyrightContent } from "@/node-lib/curriculum-api-2023/shared.schema";
import { LessonDownloadRegionBlocked } from "@/components/TeacherComponents/LessonDownloadRegionBlocked/LessonDownloadRegionBlocked";
import { resolveOakHref } from "@/common-lib/urls";
import { useComplexCopyright } from "@/utils/complexCopyright/useComplexCopyright";
import { useOakNotificationsContext } from "@/context/OakNotifications/useOakNotificationsContext";
import { useTeacherBrowseAnalytics } from "@/context/TeacherBrowseAnalytics/TeacherBrowseAnalyticsProvider";

type BaseLessonDownload = {
  expired: boolean | null;
  isLegacy: boolean;
  lessonTitle: string;
  lessonSlug: string;
  lessonCohort?: string | null;
  downloads: LessonDownloadsPageData["downloads"];
  additionalFiles: LessonDownloadsPageData["additionalFiles"];
  legacyCopyrightContent?: LegacyCopyrightContent;
  developmentStageTitle?: string | null;
  geoRestricted: boolean | null;
  loginRequired: boolean | null;
  actions?: ActionsCamel | null;
  lessonReleaseDate: string | null;
};

type NonCanonicalLesson = BaseLessonDownload & {
  nextLessons: NextLesson[];
  updatedAt: string;
} & LessonPathway & {
    lessons?: LessonListSchema;
    unitDescription?: string | null;
    subjectCategories?: string[] | null;
  };

type LessonDownloadsProps = {
  lesson: NonCanonicalLesson;
  breadcrumbsSlot: ReactNode;
  successRedirect?: string;
};

export function LessonDownloads(props: Readonly<LessonDownloadsProps>) {
  const { lesson } = props;
  const { setCurrentToastProps } = useOakNotificationsContext();
  const router = useRouter();
  const {
    lessonSlug,
    downloads,
    additionalFiles,
    expired,
    legacyCopyrightContent,
    updatedAt,
    actions,
    loginRequired,
    geoRestricted,
  } = lesson;

  const audioDownloadEnabled = useFeatureFlagEnabled("teachers-audio-download");

  const {
    showGeoBlocked,
    showSignedOutLoginRequired,
    showSignedOutGeoRestricted,
    showSignedInNotOnboarded,
  } = useComplexCopyright({
    loginRequired: loginRequired ?? false,
    geoRestricted: geoRestricted ?? false,
  });
  const downloadsRestricted =
    showSignedOutGeoRestricted ||
    showSignedOutLoginRequired ||
    showSignedInNotOnboarded;
  downloads.forEach((download) => {
    if (download.type === "presentation") {
      download.label = "Lesson slides";
      return download;
    }
  });

  const showRiskAssessmentBanner = actions?.isPePractical;

  const { programmeSlug, unitSlug, lessonCohort } = props.lesson;

  const { lessonResourcesDownloaded } = useTeacherBrowseAnalytics(
    (store) => store.track,
  );
  const isLegacyDownload = !lessonCohort || lessonCohort === LEGACY_COHORT;

  const onwardContent = lesson.nextLessons
    ? lesson.nextLessons?.map((nextLesson) => {
        return nextLesson.lessonSlug;
      })
    : [];

  const downloadsFilteredByCopyright = useMemo(
    () => getResourcesWithoutLegacyCopyright(downloads, legacyCopyrightContent),
    [downloads, legacyCopyrightContent],
  );

  const downloadsFilteredByFeatureFlag = useMemo(() => {
    if (!audioDownloadEnabled) {
      return downloadsFilteredByCopyright.filter(
        (d) => !d.type.startsWith("cycle") && d.type !== "intro",
      );
    } else {
      return downloadsFilteredByCopyright;
    }
  }, [downloadsFilteredByCopyright, audioDownloadEnabled]);

  const {
    form,
    emailFromLocalStorage,
    schoolIdFromLocalStorage,
    schoolNameFromLocalStorage,
    isLocalStorageLoading,
    setSchool,
    shouldDisplayDetailsCompleted,
    handleEditDetailsCompletedClick,
    setEditDetailsClicked,
    editDetailsClicked,
    selectedResources,
    hasFormErrors,
    localStorageDetails,
    activeResources,
    setActiveResources,
    hasResources,
    handleToggleSelectAll,
    selectAllChecked,
    setEmailInLocalStorage,
    hubspotLoaded,
  } = useResourceFormState({
    downloadResources: downloadsFilteredByFeatureFlag,
    additionalFilesResources: additionalFiles,
    type: "download",
  });

  const onboardingStatus = useOnboardingStatus();
  const hasUsableSchoolDetails = Boolean(schoolIdFromLocalStorage);
  const needsSchoolDetails =
    onboardingStatus === "onboarded" &&
    hubspotLoaded &&
    !hasUsableSchoolDetails;

  const noResourcesSelected =
    form.watch().resources === undefined || form.watch().resources.length === 0;

  const [isAttemptingDownload, setIsAttemptingDownload] =
    useState<boolean>(false);

  const [apiError, setApiError] = useState<string | null>(null);

  const { onSubmit } = useLessonDownload();

  const { onHubspotSubmit } = useHubspotSubmit();

  const [isDownloadSuccessful, setIsDownloadSuccessful] = useState(false);

  const [fileSizes, setFileSizes] = useState<LessonDownloadFileSizes>({});

  let downloadButtonText = "Download .zip";
  if (isAttemptingDownload) {
    downloadButtonText = "Downloading...";
  } else if (!hubspotLoaded) {
    downloadButtonText = "Loading...";
  }

  const onFormSubmit = async (data: ResourceFormValues): Promise<void> => {
    setApiError(null);
    await onHubspotSubmit(data);

    try {
      await debouncedSubmit({
        data,
        slug: lessonSlug,
        setIsAttemptingDownload,
        setEditDetailsClicked,
        onSubmit,
        isLegacyDownload,
      });

      if (props.successRedirect) {
        waitForLinkCallback(() => {
          setCurrentToastProps({
            message: "Download started. This may take a few minutes",
            variant: "success",
            autoDismiss: true,
            showClose: true,
            showIcon: true,
          });
          router.replace(props.successRedirect!);
        });
      } else {
        setIsDownloadSuccessful(true);
      }
      if (editDetailsClicked && !data.email) {
        setEmailInLocalStorage("");
      }

      lessonResourcesDownloaded({
        ...data,
        onwardContent,
        selectedResources,
        totalDownloadableResources:
          (downloadsFilteredByFeatureFlag?.length ?? 0) +
          (additionalFiles?.length ?? 0),
      });
    } catch {
      setIsAttemptingDownload(false);
      setIsDownloadSuccessful(false);
      setApiError(
        "There was an error downloading your files. Please try again.",
      );
      setCurrentToastProps({
        message:
          "Something went wrong with the download. Try refreshing the page.",
        variant: "error",
        autoDismiss: false,
        showIcon: true,
      });
    }
  };

  useLessonDownloadExistenceCheck({
    lessonSlug,
    resourcesToCheck: activeResources as DownloadResourceType[],
    additionalFilesIdsToCheck: null, // replace later with data
    onComplete: setActiveResources,
    onFileSizesLoaded: setFileSizes,
    isLegacyDownload: isLegacyDownload,
  });

  const showNoResources =
    !hasResources ||
    Boolean(expired) ||
    downloadsFilteredByFeatureFlag.length === 0;

  return (
    <OakBox $ph={["spacing-16", "spacing-0"]} $background={"bg-neutral"}>
      <OakMaxWidth
        $pb="spacing-80"
        $maxWidth={["spacing-480", "spacing-960", "spacing-1280"]}
      >
        <OakBox
          $mb={isDownloadSuccessful ? "spacing-0" : "spacing-32"}
          $mt={"spacing-24"}
        >
          {props.breadcrumbsSlot}
          <OakHandDrawnHR
            hrColor={"text-subdued"}
            $height={"spacing-4"}
            $mt={"spacing-24"}
            $mb={"spacing-24"}
          />
        </OakBox>
        {showGeoBlocked && (
          <LessonDownloadRegionBlocked
            href={resolveOakHref({
              page: "lesson-overview",
              lessonSlug,
              programmeSlug: programmeSlug!,
              unitSlug: unitSlug!,
            })}
          />
        )}
        {!showGeoBlocked && !isDownloadSuccessful && (
          <DownloadPageWithAccordion
            loginRequired={loginRequired ?? false}
            geoRestricted={geoRestricted ?? false}
            downloadsRestricted={downloadsRestricted}
            errors={form.errors}
            handleToggleSelectAll={handleToggleSelectAll}
            selectAllChecked={selectAllChecked}
            showNoResources={showNoResources}
            showLoading={isLocalStorageLoading}
            email={emailFromLocalStorage}
            school={schoolNameFromLocalStorage}
            schoolId={schoolIdFromLocalStorage}
            setSchool={setSchool}
            showSavedDetails={
              shouldDisplayDetailsCompleted && hasUsableSchoolDetails
            }
            onEditClick={handleEditDetailsCompletedClick}
            register={form.register}
            control={form.control}
            showPostAlbCopyright={!isLegacyDownload}
            triggerForm={form.trigger}
            validationSummaryKey={form.submitCount}
            apiError={apiError}
            copyrightYear={updatedAt}
            withHomeschool={true}
            showTermsAgreement={
              onboardingStatus === "not-onboarded" ||
              onboardingStatus === "unknown" ||
              needsSchoolDetails
            }
            isLoading={onboardingStatus === "loading"}
            cardGroup={
              !showNoResources && (
                <DownloadCardGroup
                  control={form.control}
                  downloads={downloadsFilteredByFeatureFlag}
                  additionalFiles={additionalFiles}
                  fileSizes={fileSizes}
                  hasError={Boolean(form.errors?.resources)}
                  triggerForm={form.trigger}
                />
              )
            }
            cta={
              <OakPrimaryButton
                type="button"
                onClick={(event) => void form.handleSubmit(onFormSubmit)(event)} // https://github.com/orgs/react-hook-form/discussions/8622}
                iconName={"download"}
                isLoading={
                  isAttemptingDownload || !hubspotLoaded // show loading state when waiting for latest school values to be populated from hubspot
                }
                disabled={
                  (hasFormErrors ||
                    noResourcesSelected ||
                    showNoResources ||
                    (!form.formState.isValid && !localStorageDetails)) &&
                  hubspotLoaded
                }
              >
                {downloadButtonText}
              </OakPrimaryButton>
            }
            showRiskAssessmentBanner={showRiskAssessmentBanner}
            lessonDownloads={downloadsFilteredByFeatureFlag}
            additionalFiles={additionalFiles}
            showGeoBlocked={showGeoBlocked}
          />
        )}
      </OakMaxWidth>
    </OakBox>
  );
}
