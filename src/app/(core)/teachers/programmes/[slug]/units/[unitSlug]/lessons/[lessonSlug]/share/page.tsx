import { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";

import { Breadcrumbs } from "../../Components/Breadcrumbs/Breadcrumbs";

import { getOpenGraphMetadata, getTwitterMetadata } from "@/app/metadata";
import { LessonShare } from "@/components/TeacherViews/LessonShare/LessonShare.view";
import withPageErrorHandling, {
  AppPageProps,
} from "@/hocs/withPageErrorHandling";
import { cacheData, CURRICULUM_API_CACHE_TAG } from "@/node-lib/cache";
import curriculumApi2023 from "@/node-lib/curriculum-api-2023";
import type { LessonShareData } from "@/node-lib/curriculum-api-2023/queries/lessonShare/lessonShare.schema";
import { getTeacherSubjectPhaseSlug } from "@/utils/curriculum/slugs";
import { TeacherBrowseAnalyticsStoreProvider } from "@/context/TeacherBrowseAnalytics/TeacherBrowseAnalyticsProvider";
import { getProgrammeStateForLesson } from "@/context/TeacherBrowseAnalytics/utils/getProgrammeState";
import { getCopyrightRestrictionForSubject } from "@/utils/getCopyrightRestrictionForSubject";

type LessonSharePageParams = {
  slug: string;
  unitSlug: string;
  lessonSlug: string;
};

export const dynamic = "force-static";

const PAGE_KEY = "lesson-share";
const getCachedLessonShareData = cache(
  cacheData(
    async (
      programmeSlug: string,
      unitSlug: string,
      lessonSlug: string,
    ): Promise<LessonShareData> => {
      return curriculumApi2023.lessonShare({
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
  props: AppPageProps<LessonSharePageParams>,
): Promise<Metadata> {
  const { slug, unitSlug, lessonSlug } = await props.params;

  try {
    const data = await getCachedLessonShareData(slug, unitSlug, lessonSlug);
    const title = `Lesson Share: ${data.lessonTitle} | ${data.keyStageSlug.toUpperCase()} ${data.subjectTitle}`;
    const description =
      "Share online lesson activities with your students, such as videos, worksheets and quizzes.";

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

const InnerLessonSharePage = async (
  props: AppPageProps<LessonSharePageParams>,
) => {
  const { slug: programmeSlug, unitSlug, lessonSlug } = await props.params;

  const data = await getCachedLessonShareData(
    programmeSlug,
    unitSlug,
    lessonSlug,
  );

  const { resourceIsGeorestricted, resourceRequiresLogin } =
    getCopyrightRestrictionForSubject({
      subjectSlug: data.subjectSlug,
      geoRestricted: data.georestricted,
      loginRequired: data.loginRequired,
    });

  if (resourceIsGeorestricted || resourceRequiresLogin) {
    return notFound();
  }

  const breadcrumbsSubjectPhaseSlug = getTeacherSubjectPhaseSlug({
    subjectSlug: data.subjectSlug,
    phaseSlug: data.phaseSlug,
    subjectParentTitle: data.subjectParent,
    examboardSlug: data.examBoardSlug,
    pathwaySlug: data.pathwaySlug,
  });

  const programmeState = getProgrammeStateForLesson(data);

  return (
    <TeacherBrowseAnalyticsStoreProvider
      accessLevel="lesson"
      programmeState={programmeState}
    >
      <LessonShare
        lesson={data}
        breadcrumbsSlot={
          <Breadcrumbs
            key="lesson-share-breadcrumbs"
            subjectPhaseSlug={breadcrumbsSubjectPhaseSlug}
            mode="share"
          />
        }
      />
    </TeacherBrowseAnalyticsStoreProvider>
  );
};

const LessonSharePage = withPageErrorHandling(
  InnerLessonSharePage,
  "lesson-share-page::app",
);

export default LessonSharePage;
