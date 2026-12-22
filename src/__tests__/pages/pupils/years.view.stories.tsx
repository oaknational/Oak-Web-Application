import type { Meta, StoryObj } from "@storybook/nextjs";

import { pupilYearsPageFixture } from "./years.fixture";

import YearListingPage from "@/pages/pupils/years";
import {
  fullPageDecorators,
  pagesRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const meta = {
  component: YearListingPage,
  title: "Full Pages/Pupils/Years",
  decorators: fullPageDecorators,
  parameters: {
    ...pagesRouterParameters,
    auth: { isSignedIn: false },
    nextjs: {
      appDirectory: false,
      router: { pathname: "/pupils/years", asPath: "/pupils/years" },
    },
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof YearListingPage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: pupilYearsPageFixture,
};
