import type { Meta, StoryObj } from "@storybook/nextjs";

import { whoWeArePageFixture } from "./who-we-are.fixture";

import WhoWeAre from "@/pages/about-us/who-we-are";
import {
  fullPageDecorators,
  pagesRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const meta = {
  component: WhoWeAre,
  title: "Full Pages/About us/Who we are",
  decorators: fullPageDecorators,
  parameters: {
    ...pagesRouterParameters,
    nextjs: {
      appDirectory: false,
      router: {
        pathname: "/about-us/who-we-are",
        asPath: "/about-us/who-we-are",
      },
    },
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof WhoWeAre>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: whoWeArePageFixture,
};
