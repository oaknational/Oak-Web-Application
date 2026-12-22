import type { Meta, StoryObj } from "@storybook/nextjs";

import { joinResearchPanelPageFixture } from "./join-research-panel.fixture";

import JoinResearchPanel from "@/pages/about-us/get-involved/join-research-panel";
import {
  fullPageDecorators,
  pagesRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const meta = {
  component: JoinResearchPanel,
  title: "Full Pages/About us/Join the research panel",
  decorators: fullPageDecorators,
  parameters: {
    ...pagesRouterParameters,
    nextjs: {
      appDirectory: false,
      router: {
        pathname: "/about-us/get-involved/join-research-panel",
        asPath: "/about-us/get-involved/join-research-panel",
      },
    },
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof JoinResearchPanel>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: joinResearchPanelPageFixture,
};
