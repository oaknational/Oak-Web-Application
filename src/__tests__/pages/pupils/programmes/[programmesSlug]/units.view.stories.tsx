import type { Meta, StoryObj } from "@storybook/nextjs";

import { pupilUnitsPageFixture } from "./units.fixture";

import PupilUnitListingPage from "@/pages/pupils/programmes/[programmeSlug]/units";
import {
  fullPageDecorators,
  pagesRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const meta = {
  component: PupilUnitListingPage,
  title: "Full Pages/Pupils/Units",
  decorators: fullPageDecorators,
  parameters: {
    ...pagesRouterParameters,
    auth: { isSignedIn: false },
    nextjs: {
      appDirectory: false,
      router: {
        pathname: "/pupils/programmes/[programmeSlug]/units",
        asPath: "/pupils/programmes/maths-primary-year-5/units",
        query: { programmeSlug: "maths-primary-year-5" },
      },
    },
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof PupilUnitListingPage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: pupilUnitsPageFixture,
};
