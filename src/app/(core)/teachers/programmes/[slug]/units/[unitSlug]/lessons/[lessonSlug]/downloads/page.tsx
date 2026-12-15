import { Metadata } from "next";
import { cache } from "react";

import { Breadcrumbs } from "../../Components/Breadcrumbs/Breadcrumbs";

import { getOpenGraphMetadata, getTwitterMetadata } from "@/app/metadata";
import { LessonDownloads } from "@/components/TeacherViews/LessonDownloads.view";
import withPageErrorHandling, {
  AppPageProps,
} from "@/hocs/withPageErrorHandling";
import { resolveOakHref } from "@/common-lib/urls";
import { getTeacherSubjectPhaseSlug } from "@/utils/curriculum/slugs";
import { cacheData, CURRICULUM_API_CACHE_TAG } from "@/node-lib/cache";
import curriculumApi2023 from "@/node-lib/curriculum-api-2023";
import { TeacherBrowseAnalyticsStoreProvider } from "@/context/TeacherBrowseAnalytics/TeacherBrowseAnalyticsProvider";
import { getProgrammeStateForLesson } from "@/context/TeacherBrowseAnalytics/utils/getProgrammeState";

type LessonDownloadsPageParams = {
  slug: string;
  unitSlug: string;
  lessonSlug: string;
};

export const dynamic = "force-static";

const PAGE_KEY = "lesson-downloads";

export const getCachedLessonDownloadsData = cache(
  cacheData(
    async (programmeSlug: string, unitSlug: string, lessonSlug: string) => {
      return curriculumApi2023.lessonDownloads({
        programmeSlug,
        unitSlug,
        lessonSlug,
      });
    },
    [PAGE_KEY],
    {
      tags: [PAGE_KEY, CURRICULUM_API_CACHE_TAG],
    },
  ),
);

export async function generateMetadata(
  props: AppPageProps<LessonDownloadsPageParams>,
): Promise<Metadata> {
  const { slug: programmeSlug, unitSlug, lessonSlug } = await props.params;

  try {
    const data = await getCachedLessonDownloadsData(
      programmeSlug,
      unitSlug,
      lessonSlug,
    );
    const title = `Lesson Download: ${data.lessonTitle} | ${data.keyStageSlug.toUpperCase()} ${data.subjectTitle}`;
    const description =
      "Select and download free lesson resources, including slide decks, worksheets and quizzes";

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

const InnerLessonDownloadsPage = async (
  props: AppPageProps<LessonDownloadsPageParams>,
) => {
  const { slug: programmeSlug, unitSlug, lessonSlug } = await props.params;
  const data = await getCachedLessonDownloadsData(
    programmeSlug,
    unitSlug,
    lessonSlug,
  );
  const breadcrumbsSubjectPhaseSlug = getTeacherSubjectPhaseSlug({
    subjectSlug: data.subjectSlug,
    phaseSlug: data.phaseSlug,
    subjectParentTitle: data.subjectParent,
    examboardSlug: data.examBoardSlug,
    pathwaySlug: data.pathwaySlug,
  });

  return (
    <TeacherBrowseAnalyticsStoreProvider
      accessLevel="lesson"
      programmeState={getProgrammeStateForLesson(data)}
    >
      <LessonDownloads
        lesson={data}
        breadcrumbsSlot={
          <Breadcrumbs
            key="lesson-downloads-breadcrumbs"
            subjectPhaseSlug={breadcrumbsSubjectPhaseSlug}
            mode="downloads"
          />
        }
        successRedirect={resolveOakHref({
          page: "lesson-downloads-success",
          programmeSlug,
          unitSlug,
          lessonSlug,
        })}
      />
    </TeacherBrowseAnalyticsStoreProvider>
  );
};

const LessonDownloadsPage = withPageErrorHandling(
  InnerLessonDownloadsPage,
  "lesson-downloads-page::app",
);

export default LessonDownloadsPage;
