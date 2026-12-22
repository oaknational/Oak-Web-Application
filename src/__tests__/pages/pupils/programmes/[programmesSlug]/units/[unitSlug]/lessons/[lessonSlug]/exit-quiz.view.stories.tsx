import type { Meta, StoryObj } from "@storybook/nextjs";

import { pupilExitQuizPageFixture } from "./exit-quiz.fixture";

import PupilLessonExitQuizPage from "@/components/PupilComponents/Views/PageContent/ExitQuizPageContent";
import {
  fullPageDecorators,
  pagesRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const meta = {
  component: PupilLessonExitQuizPage,
  title: "Full Pages/Pupils/Exit quiz",
  decorators: fullPageDecorators,
  parameters: {
    ...pagesRouterParameters,
    auth: { isSignedIn: false },
    nextjs: {
      appDirectory: false,
      router: {
        pathname:
          "/pupils/programmes/[programmeSlug]/units/[unitSlug]/lessons/[lessonSlug]/exit-quiz",
        asPath:
          "/pupils/programmes/maths-secondary-year-7/units/expressions-and-equations/lessons/simplifying-before-multiplying-with-multiple-expressions/exit-quiz",
        query: {
          programmeSlug: "maths-secondary-year-7",
          unitSlug: "expressions-and-equations",
          lessonSlug:
            "simplifying-before-multiplying-with-multiple-expressions",
        },
      },
    },
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof PupilLessonExitQuizPage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: pupilExitQuizPageFixture,
};
