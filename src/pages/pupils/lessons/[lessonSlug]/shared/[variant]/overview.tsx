import { GetStaticProps, GetStaticPropsContext, PreviewData } from "next";
import { OakInlineBanner } from "@oaknational/oak-components";

import getPageProps from "@/node-lib/getPageProps";
import { getStaticPaths as getStaticPathsTemplate } from "@/pages-helpers/get-static-paths";
import {
  getProps,
  PupilLessonPageURLParams,
} from "@/pages-helpers/pupil/lessons-pages/getProps";
import { hasValidSharedVariant } from "@/pages-helpers/pupil/lessons-pages/validateSharedVariant";
import { PupilLayout } from "@/components/PupilComponents/PupilLayout/PupilLayout";
import { getSeoProps } from "@/browser-lib/seo/getSeoProps";
import { ViewAllLessonsButton } from "@/components/PupilComponents/ViewAllLessonsButton/ViewAllLessonsButton";
import {
  PupilLessonOverviewContentGuidance,
  PupilLessonOverviewContentGuidanceModal,
  PupilLessonOverviewOutcomes,
  PupilLessonOverviewView,
  legacyContentGuidances,
} from "@/components/PupilComponents/Views/PupilLessonOverview";
import { getIsLessonExpiring } from "@/components/PupilComponents/Views/ViewHelpers";
import { usePupilOverviewExperience } from "@/components/PupilComponents/Views/Hooks";
import {
  getDoesSubjectHaveNewUnits,
  TakedownBanner,
} from "@/components/SharedComponents/TakedownBanner/TakedownBanner";
import isSlugLegacy from "@/utils/slugModifiers/isSlugLegacy";
import { PupilLessonPageProps } from "@/pages-helpers/pupil/lessons-pages/pupilLessonPage.types";
import { PupilRedirectedOverlay } from "@/components/PupilComponents/PupilRedirectedOverlay/PupilRedirectedOverlay";
import { allLessonReviewSections } from "@/components/PupilComponents/lessonSections";

type OverviewPageURLParams = {
  lessonSlug: string;
};

const OverviewPageContent = ({
  browseData,
  lessonContent,
  sdkLesson,
  backUrl,
  variant,
}: Pick<
  PupilLessonPageProps,
  "browseData" | "lessonContent" | "sdkLesson" | "backUrl" | "variant"
>) => {
  const {
    isClassroomAssignment,
    classroomAssignmentChecked,
    contentGuidanceDismissed,
    contentGuidanceCanOpen,
    isMounted,
    redirectOverlayCleared,
    setRedirectOverlayCleared,
    unitListingHref,
    sectionItems,
    lessonOutcomes,
    proceedLabel,
    handleProceedToNextSectionClick,
    handleContentGuidanceAccept,
    handleContentGuidanceDecline,
    handleViewAllLessonsClick,
  } = usePupilOverviewExperience({ browseData, lessonContent, backUrl });

  const {
    programmeFields: {
      phase = "primary",
      subjectSlug,
      yearDescription,
      subject,
    },
    lessonData: { expirationDate },
    programmeSlug,
    actions,
  } = browseData;

  const { lessonTitle, contentGuidance, supervisionLevel } = lessonContent;
  // Read through the internal curriculum SDK when it has the lesson
  const contentGuidances =
    sdkLesson?.contentGuidances ?? legacyContentGuidances(lessonContent);

  const hideYearGroup = variant?.hideYearGroup ?? false;
  const showSharedActivitiesBanner =
    variant !== null &&
    variant.reviewSections.length < allLessonReviewSections.length;

  return (
    <>
      <PupilLessonOverviewContentGuidanceModal
        redirectOverlayCleared={redirectOverlayCleared}
        contentGuidanceDismissed={contentGuidanceDismissed}
        contentGuidanceCanOpen={contentGuidanceCanOpen}
        contentGuidance={contentGuidance}
        supervisionLevel={supervisionLevel}
        ageRestriction={browseData.features?.ageRestriction}
        isClassroomAssignment={isClassroomAssignment}
        onAccept={handleContentGuidanceAccept}
        onDecline={handleContentGuidanceDecline}
      />
      <PupilLessonOverviewView
        phase={phase as "primary" | "secondary"}
        backButtonSlot={
          classroomAssignmentChecked && !isClassroomAssignment ? (
            <ViewAllLessonsButton
              href={backUrl}
              onClick={handleViewAllLessonsClick}
            />
          ) : undefined
        }
        bannerSlot={
          <>
            <TakedownBanner
              isExpiring={getIsLessonExpiring({
                expirationDate,
                displayExpiringBanner: actions?.displayExpiringBanner,
              })}
              isLegacy={isSlugLegacy(programmeSlug)}
              hasNewUnits={getDoesSubjectHaveNewUnits(subjectSlug)}
              subjectSlug={subjectSlug}
              userType="pupil"
              onwardHref={unitListingHref}
              isSingle
            />
            {showSharedActivitiesBanner && (
              <OakInlineBanner
                message="You can only click on the activities your teacher has shared with you today."
                isOpen={true}
              />
            )}
          </>
        }
        header={{
          lessonTitle: lessonTitle ?? "",
          yearDescription: hideYearGroup ? undefined : yearDescription,
          subject,
          subjectSlug,
          phase: phase as "primary" | "secondary",
        }}
        outcomesSlot={
          lessonOutcomes.length > 0 ? (
            <PupilLessonOverviewOutcomes outcomes={lessonOutcomes} />
          ) : undefined
        }
        contentGuidanceSlot={
          contentGuidances.length > 0 ? (
            <PupilLessonOverviewContentGuidance
              contentGuidances={contentGuidances}
            />
          ) : undefined
        }
        sectionsNav={{ items: sectionItems }}
        bottomNav={{
          proceedLabel,
          onProceed: handleProceedToNextSectionClick,
          disabled: !isMounted,
        }}
      />
      <PupilRedirectedOverlay
        isLessonPage={true}
        onLoaded={(isShowing) => setRedirectOverlayCleared(!isShowing)}
        onClose={() => setRedirectOverlayCleared(true)}
      />
    </>
  );
};

const PupilLessonOverviewNewPage = (props: PupilLessonPageProps) => {
  const { browseData, lessonContent, sdkLesson, backUrl, variant } = props;

  return (
    <PupilLayout
      seoProps={{
        ...getSeoProps({
          title: browseData.lessonData.title,
          description: browseData.lessonData.pupilLessonOutcome,
        }),
        noIndex: true,
      }}
      pupilStores={{ browseData, lessonContent, variant }}
    >
      <OverviewPageContent
        browseData={browseData}
        lessonContent={lessonContent}
        sdkLesson={sdkLesson}
        backUrl={backUrl}
        variant={variant}
      />
    </PupilLayout>
  );
};

export default PupilLessonOverviewNewPage;

export const getStaticPaths = getStaticPathsTemplate<OverviewPageURLParams>;

export const getStaticProps: GetStaticProps<
  PupilLessonPageProps,
  OverviewPageURLParams
> = async (context) => {
  if (!hasValidSharedVariant(context)) {
    return { notFound: true };
  }

  const contextWithSection = {
    ...context,
    params: context.params
      ? {
          ...context.params,
          section: "overview",
        }
      : undefined,
  } as GetStaticPropsContext<PupilLessonPageURLParams, PreviewData>;

  return getPageProps({
    page: "pupils-lesson-new-overview::getStaticProps",
    context,
    getProps: getProps({ context: contextWithSection, page: "canonical" }),
  });
};
