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

const OverviewContent = ({
  browseData,
  lessonContent,
  sdkLesson,
  backUrl,
}: Pick<
  PupilLessonPageProps,
  "browseData" | "lessonContent" | "sdkLesson" | "backUrl"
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
        }
        header={{
          lessonTitle: lessonTitle ?? "",
          yearDescription,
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

/**
 * Overview page shared by the canonical, browse and preview pupil lesson
 * routes.
 */
const OverviewPageContent = (props: PupilLessonPageProps) => {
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
      <OverviewContent
        browseData={browseData}
        lessonContent={lessonContent}
        sdkLesson={sdkLesson}
        backUrl={backUrl}
      />
    </PupilLayout>
  );
};

export default OverviewPageContent;
