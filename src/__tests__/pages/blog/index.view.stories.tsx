import type { Meta, StoryObj } from "@storybook/nextjs";

import { blogIndexPageFixture } from "./index.fixture";

import BlogIndex from "@/pages/blog";
import {
  fullPageDecorators,
  pagesRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const meta = {
  component: BlogIndex,
  title: "Full Pages/Blog/Blog listing",
  decorators: fullPageDecorators,
  parameters: {
    ...pagesRouterParameters,
    nextjs: {
      appDirectory: false,
      router: { pathname: "/blog", asPath: "/blog" },
    },
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof BlogIndex>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: blogIndexPageFixture,
};
