import type { Meta, StoryObj } from "@storybook/nextjs";

import { LessonShare } from "./LessonShare.view";

import type { LessonShareData } from "@/node-lib/curriculum-api-2023/queries/lessonShare/lessonShare.schema";
import { lessonFilesLessonShare } from "@/fixtures/teachers/lesson/lessonShare";
import { Breadcrumbs } from "@/app/(core)/teachers/programmes/[slug]/units/[unitSlug]/lessons/Components/Breadcrumbs/Breadcrumbs";
import { TeacherBrowseAnalyticsStoreProvider } from "@/context/TeacherBrowseAnalytics/TeacherBrowseAnalyticsProvider";
import { getProgrammeStateForLesson } from "@/context/TeacherBrowseAnalytics/utils/getProgrammeState";
import { getTeacherSubjectPhaseSlug } from "@/utils/curriculum/slugs";
import {
  coreLayoutPageDecorators,
  appRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const LessonSharePage = ({ lesson }: { lesson: LessonShareData }) => (
  <TeacherBrowseAnalyticsStoreProvider
    accessLevel="lesson"
    programmeState={getProgrammeStateForLesson(lesson)}
  >
    <LessonShare
      lesson={lesson}
      breadcrumbsSlot={
        <Breadcrumbs
          subjectPhaseSlug={getTeacherSubjectPhaseSlug({
            subjectSlug: lesson.subjectSlug,
            phaseSlug: lesson.phaseSlug,
            subjectParentTitle: lesson.subjectParent,
            examboardSlug: lesson.examBoardSlug,
            pathwaySlug: lesson.pathwaySlug,
          })}
          mode="share"
        />
      }
    />
  </TeacherBrowseAnalyticsStoreProvider>
);

const meta = {
  component: LessonSharePage,
  title: "Full Pages/Lesson Share Page",
  decorators: coreLayoutPageDecorators,
  parameters: appRouterParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof LessonSharePage>;

export default meta;

type Story = StoryObj<typeof meta>;

const { programmeSlug, unitSlug, lessonSlug } = lessonFilesLessonShare;

export const Default: Story = {
  args: { lesson: lessonFilesLessonShare },
  parameters: {
    nextjs: {
      appDirectory: true,
      navigation: {
        pathname: `/teachers/programmes/${programmeSlug}/units/${unitSlug}/lessons/${lessonSlug}/share`,
        segments: [
          ["slug", programmeSlug],
          ["unitSlug", unitSlug],
          ["lessonSlug", lessonSlug],
        ],
      },
    },
  } satisfies FullPageParameters,
};
