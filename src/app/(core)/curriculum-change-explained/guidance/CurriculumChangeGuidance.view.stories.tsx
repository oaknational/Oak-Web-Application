import { Meta, StoryObj } from "@storybook/nextjs";

import { NationalCurriculumInsightsView } from "@/app/(core)/teachers/national-curriculum-insights/[[...segments]]/components/View";
import { curriculumChangeGuidanceData } from "@/fixtures/curriculum-change-explained/guidance";
import {
  coreLayoutPageDecorators,
  appRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const meta = {
  component: NationalCurriculumInsightsView,
  title: "Full Pages/Curriculum change explained guidance",
  decorators: [...coreLayoutPageDecorators],
  parameters: {
    ...appRouterParameters,
    nextjs: {
      appDirectory: true,
      navigation: { pathname: "/curriculum-change-explained/guidance" },
    },
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof NationalCurriculumInsightsView>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { data: curriculumChangeGuidanceData },
};
