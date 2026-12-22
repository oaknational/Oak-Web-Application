import type { Meta, StoryObj } from "@storybook/nextjs";

import { pupilSubjectsPageFixture } from "./subjects.fixture";

import PupilSubjectListing from "@/pages/pupils/years/[yearSlug]/subjects";
import {
  fullPageDecorators,
  pagesRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const meta = {
  component: PupilSubjectListing,
  title: "Full Pages/Pupils/Subjects",
  decorators: fullPageDecorators,
  parameters: {
    ...pagesRouterParameters,
    auth: { isSignedIn: false },
    nextjs: {
      appDirectory: false,
      router: {
        pathname: "/pupils/years/[yearSlug]/subjects",
        asPath: "/pupils/years/year-10/subjects",
        query: { yearSlug: "year-10" },
      },
    },
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof PupilSubjectListing>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: pupilSubjectsPageFixture,
};
