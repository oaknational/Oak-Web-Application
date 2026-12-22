import type { Meta, StoryObj } from "@storybook/nextjs";

import { caseStudyPageFixture } from "./[slug].fixture";

import CaseStudy from "@/pages/about-us/case-studies/[slug]";
import {
  fullPageDecorators,
  pagesRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const meta = {
  component: CaseStudy,
  title: "Full Pages/About us/Case study",
  decorators: fullPageDecorators,
  parameters: {
    ...pagesRouterParameters,
    nextjs: {
      appDirectory: false,
      router: {
        pathname: "/about-us/case-studies/[slug]",
        asPath:
          "/about-us/case-studies/how-lift-schools-are-using-oak-to-build-strong-foundations-for-language-learning",
        query: {
          slug: "how-lift-schools-are-using-oak-to-build-strong-foundations-for-language-learning",
        },
      },
    },
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof CaseStudy>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: caseStudyPageFixture,
};
