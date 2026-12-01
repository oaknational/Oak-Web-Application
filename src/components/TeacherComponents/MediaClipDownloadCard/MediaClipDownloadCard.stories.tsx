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
  args: {},
} satisfies Story;
