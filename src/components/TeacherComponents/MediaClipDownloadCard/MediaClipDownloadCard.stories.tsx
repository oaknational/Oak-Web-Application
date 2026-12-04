import type { Meta, StoryObj } from "@storybook/react";

import MediaClipDownloadCard from "./MediaClipDownloadCard";

import TeacherBrowseAnalyticsDecorator from "@/storybook-decorators/TeacherBrowseAnalyticsDecorator";

const meta: Meta<typeof MediaClipDownloadCard> = {
  component: MediaClipDownloadCard,
  decorators: [TeacherBrowseAnalyticsDecorator],
};

export default meta;
type Story = StoryObj<typeof MediaClipDownloadCard>;

export const Default = {
  args: {
    lessonSlug: "therapiehunde-nouns-and-adjectives-with-prepositions",
    programmeSlug: "german-secondary-ks3",
    unitSlug: "people-and-lifestyle-das-schulleben",
  },
} satisfies Story;
