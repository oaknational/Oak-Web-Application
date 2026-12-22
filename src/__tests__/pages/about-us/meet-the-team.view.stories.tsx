import type { Meta, StoryObj } from "@storybook/nextjs";

import { meetTheTeamPageFixture } from "./meet-the-team.fixture";

import MeetTheTeam from "@/pages/about-us/meet-the-team";
import {
  fullPageDecorators,
  pagesRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const meta = {
  component: MeetTheTeam,
  title: "Full Pages/About us/Meet the team",
  decorators: fullPageDecorators,
  parameters: {
    ...pagesRouterParameters,
    nextjs: {
      appDirectory: false,
      router: {
        pathname: "/about-us/meet-the-team",
        asPath: "/about-us/meet-the-team",
      },
    },
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof MeetTheTeam>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: meetTheTeamPageFixture,
};
