import type { Meta, StoryObj } from "@storybook/nextjs";

import { lessonPlanningPageFixture } from "./lesson-planning.fixture";

import PlanALesson from "@/pages/lesson-planning";
import {
  fullPageDecorators,
  pagesRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const meta = {
  component: PlanALesson,
  title: "Full Pages/Lesson planning",
  decorators: fullPageDecorators,
  parameters: {
    ...pagesRouterParameters,
    nextjs: {
      appDirectory: false,
      router: { pathname: "/lesson-planning", asPath: "/lesson-planning" },
    },
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof PlanALesson>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: lessonPlanningPageFixture,
};
