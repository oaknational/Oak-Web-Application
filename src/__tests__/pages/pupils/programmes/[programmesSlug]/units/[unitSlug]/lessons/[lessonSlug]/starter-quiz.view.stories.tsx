import type { Meta, StoryObj } from "@storybook/nextjs";

import { pupilStarterQuizPageFixture } from "./starter-quiz.fixture";

import PupilLessonStarterQuizPage from "@/components/PupilComponents/Views/PageContent/StarterQuizPageContent";
import {
  fullPageDecorators,
  pagesRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const meta = {
  component: PupilLessonStarterQuizPage,
  title: "Full Pages/Pupils/Starter quiz",
  decorators: fullPageDecorators,
  parameters: {
    ...pagesRouterParameters,
    auth: { isSignedIn: false },
    nextjs: {
      appDirectory: false,
      router: {
        pathname:
          "/pupils/programmes/[programmeSlug]/units/[unitSlug]/lessons/[lessonSlug]/starter-quiz",
        asPath:
          "/pupils/programmes/maths-secondary-year-7/units/expressions-and-equations/lessons/highest-common-factor-with-algebraic-terms/starter-quiz",
        query: {
          programmeSlug: "maths-secondary-year-7",
          unitSlug: "expressions-and-equations",
          lessonSlug: "highest-common-factor-with-algebraic-terms",
        },
      },
    },
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof PupilLessonStarterQuizPage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: pupilStarterQuizPageFixture,
};
