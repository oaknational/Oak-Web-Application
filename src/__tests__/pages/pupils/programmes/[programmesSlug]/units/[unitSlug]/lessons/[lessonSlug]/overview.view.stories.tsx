import type { Meta, StoryObj } from "@storybook/nextjs";

import { pupilLessonOverviewPageFixture } from "./overview.fixture";

// The page module (overview.tsx) only re-exports this component as its default.
// It is imported directly because the page's getStaticProps chain pulls in
// @google-cloud/storage (via utils/gCloudStorage), which webpack can't bundle
// for the browser and which .storybook/main.ts doesn't stub yet.
import PupilLessonOverviewPage from "@/components/PupilComponents/Views/PageContent/OverviewPageContent";
import {
  fullPageDecorators,
  pagesRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const meta = {
  component: PupilLessonOverviewPage,
  title: "Full Pages/Pupils/Lesson overview",
  decorators: fullPageDecorators,
  parameters: {
    ...pagesRouterParameters,
    auth: { isSignedIn: false },
    nextjs: {
      appDirectory: false,
      router: {
        pathname:
          "/pupils/programmes/[programmeSlug]/units/[unitSlug]/lessons/[lessonSlug]/overview",
        asPath:
          "/pupils/programmes/geography-primary-year-5/units/north-and-south-america-how-diverse-are-their-places-and-landscapes/lessons/physical-geography-of-north-and-south-america/overview",
        query: {
          programmeSlug: "geography-primary-year-5",
          unitSlug:
            "north-and-south-america-how-diverse-are-their-places-and-landscapes",
          lessonSlug: "physical-geography-of-north-and-south-america",
        },
      },
    },
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof PupilLessonOverviewPage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: pupilLessonOverviewPageFixture,
};
