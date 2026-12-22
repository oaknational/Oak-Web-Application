import type { Meta, StoryObj } from "@storybook/nextjs";

import { pupilOptionsPageFixture } from "./options.fixture";

import PupilProgrammeListingPage from "@/pages/pupils/programmes/[programmeSlug]/options";
import {
  fullPageDecorators,
  pagesRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const meta = {
  component: PupilProgrammeListingPage,
  title: "Full Pages/Pupils/Exam board options",
  decorators: fullPageDecorators,
  parameters: {
    ...pagesRouterParameters,
    auth: { isSignedIn: false },
    nextjs: {
      appDirectory: false,
      router: {
        pathname: "/pupils/programmes/[programmeSlug]/options",
        asPath: "/pupils/programmes/combined-science-secondary-year-10/options",
        query: { programmeSlug: "combined-science-secondary-year-10" },
      },
    },
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof PupilProgrammeListingPage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: pupilOptionsPageFixture,
};
