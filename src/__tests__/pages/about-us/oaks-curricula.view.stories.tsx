import type { Meta, StoryObj } from "@storybook/nextjs";

import { oaksCurriculaPageFixture } from "./oaks-curricula.fixture";

import OaksCurricula from "@/pages/about-us/oaks-curricula";
import {
  fullPageDecorators,
  pagesRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const meta = {
  component: OaksCurricula,
  title: "Full Pages/About us/Oak's curricula",
  decorators: fullPageDecorators,
  parameters: {
    ...pagesRouterParameters,
    nextjs: {
      appDirectory: false,
      router: {
        pathname: "/about-us/oaks-curricula",
        asPath: "/about-us/oaks-curricula",
      },
    },
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof OaksCurricula>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: oaksCurriculaPageFixture,
};
