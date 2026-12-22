import { Meta, StoryObj } from "@storybook/react";

import ErrorView from "./ErrorView";

import { topNavFixture } from "@/node-lib/curriculum-api-2023/fixtures/topNav.fixture";

const meta = {
  component: ErrorView,
  title: "Full Pages/Error Page",
  parameters: {
    nextjs: {
      appDirectory: false,
    },
    layout: "fullscreen",
  },
  tags: ["!autodocs"],
} satisfies Meta<typeof ErrorView>;

export default meta;

export const Default: StoryObj<typeof ErrorView> = {
  args: {
    statusCode: 404,
    topNav: topNavFixture,
  },
};
