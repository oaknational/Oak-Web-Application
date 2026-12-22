import { Meta, StoryObj } from "@storybook/nextjs";

import {
  getSubjectHeroImageUrl,
  SubjectName,
} from "../../../../../[tab]/Components/ProgrammeHeader/getSubjectHeroImageUrl";
import { Breadcrumbs } from "../../Components/Breadcrumbs/Breadcrumbs";

import LessonView from "./LessonView";
import LessonHeader from "./LessonHeader/LessonHeader";

import type { TeachersLessonOverviewPageData } from "@/node-lib/curriculum-api-2023/queries/teachersLessonOverview/teachersLessonOverview.schema";
import {
  englishKS3Lesson,
  combinedScienceKS4HigherLesson,
  pePracticalLesson,
  mediaClipsAndAdditionalMaterialsLesson,
  lessonFilesLesson,
} from "@/fixtures/teachers/lesson/lesson";
import { TeacherBrowseAnalyticsStoreProvider } from "@/context/TeacherBrowseAnalytics/TeacherBrowseAnalyticsProvider";
import { getProgrammeStateForLesson } from "@/context/TeacherBrowseAnalytics/utils/getProgrammeState";
import { getTeacherSubjectPhaseSlug } from "@/utils/curriculum/slugs";
import {
  coreLayoutPageDecorators,
  appRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

/** Mirrors the JSX in ../page.tsx, so the story renders the whole page body. */
const LessonPage = (data: TeachersLessonOverviewPageData) => (
  <TeacherBrowseAnalyticsStoreProvider
    programmeState={getProgrammeStateForLesson(data)}
    accessLevel="lesson"
  >
    <LessonHeader
      heroImage={getSubjectHeroImageUrl(data.subjectSlug as SubjectName)}
      heading={data.lessonTitle}
      currentLessonSlug={data.lessonSlug}
      unitSlug={data.unitSlug}
      nextLesson={data.nextLesson}
      prevLesson={data.previousLesson}
      programmeSlug={data.programmeSlug}
      headerSlot={
        <Breadcrumbs
          subjectPhaseSlug={getTeacherSubjectPhaseSlug({
            subjectSlug: data.subjectSlug,
            phaseSlug: data.phaseSlug,
            subjectParentTitle: data.subjectParent,
            examboardSlug: data.examBoardSlug,
            pathwaySlug: data.pathwaySlug,
          })}
          mode="lesson"
        />
      }
      georestricted={data.geoRestricted}
      loginRequired={data.loginRequired}
    />
    <LessonView {...data} />
  </TeacherBrowseAnalyticsStoreProvider>
);

/** `nextjs.navigation` for the lesson URL, so usePathname/useParams match. */
const lessonNavigation = (
  data: TeachersLessonOverviewPageData,
): FullPageParameters["nextjs"] => ({
  appDirectory: true,
  navigation: {
    pathname: `/teachers/programmes/${data.programmeSlug}/units/${data.unitSlug}/lessons/${data.lessonSlug}`,
    segments: [
      ["slug", data.programmeSlug],
      ["unitSlug", data.unitSlug],
      ["lessonSlug", data.lessonSlug],
    ],
  },
});

const meta = {
  component: LessonView,
  title: "Full Pages/Lesson Page",
  decorators: coreLayoutPageDecorators,
  render: (args) => <LessonPage {...args} />,
  parameters: appRouterParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof LessonView>;

export default meta;

type Story = StoryObj<typeof meta>;

export const EnglishKS3: Story = {
  args: englishKS3Lesson,
  parameters: {
    nextjs: lessonNavigation(englishKS3Lesson),
  } satisfies FullPageParameters,
};

export const CombinedScienceKS4Higher: Story = {
  args: combinedScienceKS4HigherLesson,
  parameters: {
    nextjs: lessonNavigation(combinedScienceKS4HigherLesson),
  } satisfies FullPageParameters,
};

export const PEPractical: Story = {
  args: pePracticalLesson,
  parameters: {
    nextjs: lessonNavigation(pePracticalLesson),
  } satisfies FullPageParameters,
};

export const MediaClipsAndAdditionalMaterials: Story = {
  args: mediaClipsAndAdditionalMaterialsLesson,
  parameters: {
    nextjs: lessonNavigation(mediaClipsAndAdditionalMaterialsLesson),
  } satisfies FullPageParameters,
};

export const LessonFiles: Story = {
  args: lessonFilesLesson,
  parameters: {
    nextjs: lessonNavigation(lessonFilesLesson),
  } satisfies FullPageParameters,
};
