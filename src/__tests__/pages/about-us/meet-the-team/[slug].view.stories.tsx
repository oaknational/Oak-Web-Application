import type { Meta, StoryObj } from "@storybook/nextjs";

import { meetTheTeamPersonPageFixture } from "./[slug].fixture";

import MeetTheTeamPerson from "@/pages/about-us/meet-the-team/[slug]";
import {
  fullPageDecorators,
  pagesRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const meta = {
  component: MeetTheTeamPerson,
  title: "Full Pages/About us/Leadership profile",
  decorators: fullPageDecorators,
  parameters: {
    ...pagesRouterParameters,
    nextjs: {
      appDirectory: false,
      router: {
        pathname: "/about-us/meet-the-team/[slug]",
        asPath: "/about-us/meet-the-team/john-roberts?section=leadership",
        query: { slug: "john-roberts", section: "leadership" },
      },
    },
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof MeetTheTeamPerson>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: meetTheTeamPersonPageFixture,
};
