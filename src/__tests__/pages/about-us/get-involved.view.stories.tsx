import type { Meta, StoryObj } from "@storybook/nextjs";

import { getInvolvedPageFixture } from "./get-involved.fixture";

import GetInvolved from "@/pages/about-us/get-involved";
import {
  fullPageDecorators,
  pagesRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const meta = {
  component: GetInvolved,
  title: "Full Pages/About us/Get involved",
  decorators: fullPageDecorators,
  parameters: {
    ...pagesRouterParameters,
    nextjs: {
      appDirectory: false,
      router: {
        pathname: "/about-us/get-involved",
        asPath: "/about-us/get-involved",
      },
    },
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof GetInvolved>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: getInvolvedPageFixture,
};
