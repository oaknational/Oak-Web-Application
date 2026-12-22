import type { Meta, StoryObj } from "@storybook/nextjs";

import { caseStudiesPageFixture } from "./index.fixture";

import CaseStudies from "@/pages/about-us/case-studies";
import {
  fullPageDecorators,
  pagesRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const meta = {
  component: CaseStudies,
  title: "Full Pages/About us/Case studies",
  decorators: fullPageDecorators,
  parameters: {
    ...pagesRouterParameters,
    nextjs: {
      appDirectory: false,
      router: {
        pathname: "/about-us/case-studies",
        asPath: "/about-us/case-studies",
      },
    },
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof CaseStudies>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: caseStudiesPageFixture,
};
