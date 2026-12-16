import type { Meta, StoryObj } from "@storybook/nextjs";

import { props as fixture } from "@/__tests__/pages/index.fixture";
import HomePageView from "@/components/GenericPagesViews/HomePage.view";
import AnalyticsDecorator from "@/storybook-decorators/AnalyticsDecorator";
import TeacherBrowseAnalyticsDecorator from "@/storybook-decorators/TeacherBrowseAnalyticsDecorator";

const meta = {
  component: HomePageView,
  title: "Full Pages/Home Page",
  decorators: [AnalyticsDecorator, TeacherBrowseAnalyticsDecorator],
  parameters: {
    nextjs: {
      appDirectory: false,
      router: { pathname: "/", asPath: "/" },
    },
    layout: "fullscreen",
  },
} satisfies Meta<typeof HomePageView>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    ...fixture,
  },
};
