import { Meta, StoryObj } from "@storybook/react";

import { topNavFixture } from "@/node-lib/curriculum-api-2023/fixtures/topNav.fixture";
import ErrorPage from "@/pages/_error";

const meta = {
  component: ErrorPage,
  title: "Full Pages/404",
  parameters: {
    nextjs: {
      appDirectory: false,
    },
    layout: "fullscreen",
  },
} satisfies Meta<typeof ErrorPage>;

export default meta;

export const Default: StoryObj<typeof ErrorPage> = {
  args: {
    statusCode: 404,
    topNav: topNavFixture,
  },
};
