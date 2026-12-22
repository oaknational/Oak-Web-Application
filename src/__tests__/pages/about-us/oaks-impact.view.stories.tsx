import type { Meta, StoryObj } from "@storybook/nextjs";

import { oaksImpactPageFixture } from "./oaks-impact.fixture";

import OaksImpact from "@/pages/about-us/oaks-impact";
import {
  fullPageDecorators,
  pagesRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const meta = {
  component: OaksImpact,
  title: "Full Pages/About us/Oak's impact",
  decorators: fullPageDecorators,
  parameters: {
    ...pagesRouterParameters,
    nextjs: {
      appDirectory: false,
      router: {
        pathname: "/about-us/oaks-impact",
        asPath: "/about-us/oaks-impact",
      },
    },
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof OaksImpact>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: oaksImpactPageFixture,
};
