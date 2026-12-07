import { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  getCachedUnitData,
  getUnitDownloadExistence,
} from "../../../getCachedUnitData";
import { getCachedLessonDownloadsData } from "../page";

import { DownloadSuccessView } from "./Components/DownloadSuccessView";

import withPageErrorHandling, {
  AppPageProps,
} from "@/hocs/withPageErrorHandling";
import { TeacherBrowseAnalyticsStoreProvider } from "@/context/TeacherBrowseAnalytics/TeacherBrowseAnalyticsProvider";
import { getProgrammeStateForLesson } from "@/context/TeacherBrowseAnalytics/utils/getProgrammeState";
import { getUnitDownloadFileId } from "@/utils/getUnitDownloadFileId";

type LessonDownloadsSuccessPageParams = {
  slug: string;
  unitSlug: string;
  lessonSlug: string;
};

export const dynamic = "force-static";

export const getSuccessData = async (
  programmeSlug: string,
  unitSlug: string,
  lessonSlug: string,
) => {
  try {
    const unitData = await getCachedUnitData(programmeSlug, unitSlug);

    const lessonData = await getCachedLessonDownloadsData(
      programmeSlug,
      unitSlug,
      lessonSlug,
    );

    if (!unitData || !lessonData) {
      return null;
    }

    const hasMediaClips = lessonData.downloads.some((download) => {
      return (
        (download.type.startsWith("cycle-") || download.type === "intro") &&
        download.exists === true
      );
    });

    return {
      lessonTitle: lessonData.lessonTitle,
      lessonSlug: lessonData.lessonSlug,
      lessonReleaseDate: lessonData.lessonReleaseDate ?? "unknown",
      hasMediaClips,
      ...unitData,
    };
  } catch {
    return null;
  }
};

export async function generateMetadata(
  props: AppPageProps<LessonDownloadsSuccessPageParams>,
): Promise<Metadata> {
  const { slug: programmeSlug, unitSlug, lessonSlug } = await props.params;

  try {
    const data = await getSuccessData(programmeSlug, unitSlug, lessonSlug);
    if (!data) {
      return {};
    }
    const title = `Thanks for downloading! ${data.lessonTitle} | ${data.keyStageSlug.toUpperCase()} ${data.subjectTitle}`;

    return {
      title,
      robots: {
        index: false,
        follow: false,
      },
    };
  } catch {
    return {};
  }
}

const InnerLessonDownloadsSuccessPage = async (
  props: AppPageProps<LessonDownloadsSuccessPageParams>,
) => {
  const { slug: programmeSlug, unitSlug, lessonSlug } = await props.params;
  const data = await getSuccessData(programmeSlug, unitSlug, lessonSlug);
  if (!data) {
    return notFound();
  }

  const programmeState = getProgrammeStateForLesson(data);
  const unitDownloadExistence = await getUnitDownloadExistence(
    getUnitDownloadFileId(data.unitTitle, data.unitvariantId),
  );

  return (
    <TeacherBrowseAnalyticsStoreProvider
      programmeState={programmeState}
      accessLevel="lesson"
    >
      <DownloadSuccessView
        lesson={data}
        unitDownloadExistence={unitDownloadExistence}
      />
    </TeacherBrowseAnalyticsStoreProvider>
  );
};

const LessonDownloadsSuccessPage = withPageErrorHandling(
  InnerLessonDownloadsSuccessPage,
  "lesson-downloads-success-page::app",
);

export default LessonDownloadsSuccessPage;
