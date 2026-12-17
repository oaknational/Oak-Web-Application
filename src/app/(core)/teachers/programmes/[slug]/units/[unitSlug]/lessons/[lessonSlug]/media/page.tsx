import { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";

import { Breadcrumbs } from "../../Components/Breadcrumbs/Breadcrumbs";

import { getOpenGraphMetadata, getTwitterMetadata } from "@/app/metadata";
import { LessonMedia } from "@/components/TeacherViews/LessonMedia/LessonMedia.view";
import withPageErrorHandling, {
  AppPageProps,
} from "@/hocs/withPageErrorHandling";
import { populateMediaClipsWithTranscripts } from "@/utils/handleTranscript";
import { getTeacherSubjectPhaseSlug } from "@/utils/curriculum/slugs";
import { LessonMediaClipsData } from "@/node-lib/curriculum-api-2023/queries/lessonMediaClips/lessonMediaClips.schema";
import { cacheData, CURRICULUM_API_CACHE_TAG } from "@/node-lib/cache";
import curriculumApi2023 from "@/node-lib/curriculum-api-2023";
import { getProgrammeStateForLesson } from "@/context/TeacherBrowseAnalytics/utils/getProgrammeState";
import { TeacherBrowseAnalyticsStoreProvider } from "@/context/TeacherBrowseAnalytics/TeacherBrowseAnalyticsProvider";
import { filterRestrictedLessonMediaData } from "@/utils/complexCopyright/filterRestrictedLessonMediaData";
import { getLessonCopyrightState } from "@/utils/complexCopyright/getLessonCopyrightState";
import { getServerAuthState } from "@/utils/complexCopyright/getServerAuthState";

type LessonMediaPageParams = {
  slug: string;
  unitSlug: string;
  lessonSlug: string;
};

export const dynamic = "force-dynamic";

const PAGE_KEY = "lesson-media-clips";
const getCachedLessonMediaClipsData = cache(
  cacheData(
    async (programmeSlug: string, unitSlug: string, lessonSlug: string) => {
      return curriculumApi2023.lessonMediaClips<LessonMediaClipsData>({
        programmeSlug,
        unitSlug,
        lessonSlug,
      });
    },
    [PAGE_KEY],
    { tags: [PAGE_KEY, CURRICULUM_API_CACHE_TAG] },
  ),
);

export async function generateMetadata(
  props: AppPageProps<LessonMediaPageParams>,
): Promise<Metadata> {
  const { slug: programmeSlug, unitSlug, lessonSlug } = await props.params;

  try {
    const data = await getCachedLessonMediaClipsData(
      programmeSlug,
      unitSlug,
      lessonSlug,
    );
    const title = `Lesson Media: ${data.lessonTitle} | ${data.keyStageSlug.toUpperCase()} ${data.subjectTitle}`;
    const description = "Extra video and audio for the lesson";

    return {
      title,
      description,
      robots: {
        index: false,
        follow: false,
      },
      openGraph: getOpenGraphMetadata({ title, description }),
      twitter: getTwitterMetadata({ title, description }),
    };
  } catch {
    return {};
  }
}

const InnerLessonMediaPage = async (
  props: AppPageProps<LessonMediaPageParams>,
) => {
  const { slug: programmeSlug, unitSlug, lessonSlug } = await props.params;

  const data = await getCachedLessonMediaClipsData(
    programmeSlug,
    unitSlug,
    lessonSlug,
  );

  if (!data.mediaClips) {
    return notFound();
  }

  const authState = await getServerAuthState({
    subjectSlug: data.subjectSlug,
    geoRestricted: data.geoRestricted,
    loginRequired: data.loginRequired,
  });
  const filteredData = filterRestrictedLessonMediaData(data, authState);

  const lessonData: LessonMediaClipsData = {
    ...filteredData,
    mediaClips: await populateMediaClipsWithTranscripts(
      filteredData.mediaClips,
    ),
  };

  const breadcrumbsSubjectPhaseSlug = getTeacherSubjectPhaseSlug({
    subjectSlug: data.subjectSlug,
    phaseSlug: data.phaseSlug,
    subjectParentTitle: data.subjectParent,
    examboardSlug: data.examBoardSlug,
    pathwaySlug: data.pathwaySlug,
  });

  const programmeState = getProgrammeStateForLesson(lessonData);

  return (
    <TeacherBrowseAnalyticsStoreProvider
      programmeState={programmeState}
      accessLevel="lesson"
    >
      <LessonMedia
        lesson={lessonData}
        copyrightState={getLessonCopyrightState(data, authState)}
        breadcrumbsSlot={
          <Breadcrumbs
            key="lesson-media-breadcrumbs"
            subjectPhaseSlug={breadcrumbsSubjectPhaseSlug}
            mode="media"
          />
        }
      />
    </TeacherBrowseAnalyticsStoreProvider>
  );
};

const LessonMediaPage = withPageErrorHandling(
  InnerLessonMediaPage,
  "lesson-media-page::app",
);

export default LessonMediaPage;
