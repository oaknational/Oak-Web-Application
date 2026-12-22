import type { Meta, StoryObj } from "@storybook/nextjs";

import { pupilLessonsPageFixture } from "./lessons.fixture";

import PupilLessonListingPage from "@/pages/pupils/programmes/[programmeSlug]/units/[unitSlug]/lessons";
import {
  fullPageDecorators,
  pagesRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const meta = {
  component: PupilLessonListingPage,
  title: "Full Pages/Pupils/Lessons",
  decorators: fullPageDecorators,
  parameters: {
    ...pagesRouterParameters,
    auth: { isSignedIn: false },
    nextjs: {
      appDirectory: false,
      router: {
        pathname: "/pupils/programmes/[programmeSlug]/units/[unitSlug]/lessons",
        asPath:
          "/pupils/programmes/maths-primary-year-5/units/multiplication-by-partitioning-leading-to-short-multiplication-3-by-1-digit/lessons",
        query: {
          programmeSlug: "maths-primary-year-5",
          unitSlug:
            "multiplication-by-partitioning-leading-to-short-multiplication-3-by-1-digit",
        },
      },
    },
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof PupilLessonListingPage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: pupilLessonsPageFixture,
};
