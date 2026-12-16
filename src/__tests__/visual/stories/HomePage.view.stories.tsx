import type { Meta, StoryObj } from "@storybook/nextjs";
import { createNavigation } from "@storybook/nextjs/navigation.mock";

import { props as fixture } from "@/__tests__/pages/index.fixture";
import HomePageView from "@/components/GenericPagesViews/HomePage.view";
import AnalyticsDecorator from "@/storybook-decorators/AnalyticsDecorator";
import TeacherBrowseAnalyticsDecorator from "@/storybook-decorators/TeacherBrowseAnalyticsDecorator";
import NotificationsDecorator from "@/storybook-decorators/NotificationsDecorator";
import SaveCountDecorator from "@/storybook-decorators/SaveCountDecorator";
import CookieConsentDecorator from "@/storybook-decorators/CookieConsentDecorator";

const meta = {
  component: HomePageView,
  title: "Full Pages/Home Page",
  decorators: [
    AnalyticsDecorator,
    TeacherBrowseAnalyticsDecorator,
    NotificationsDecorator,
    SaveCountDecorator,
    CookieConsentDecorator,
  ],
  // AppLayout uses the pages router ("next/router"), so appDirectory stays
  // false, but SubjectPhasePicker also calls useRouter from "next/navigation".
  // Storybook only creates one set of router mocks, so add the app router ones.
  beforeEach: () => {
    createNavigation({});
  },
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
