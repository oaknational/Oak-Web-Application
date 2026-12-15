import type { Meta, StoryObj } from "@storybook/nextjs";

import { PupilLessonOverviewContentGuidance } from "./PupilLessonOverviewContentGuidance";

const meta = {
  component: PupilLessonOverviewContentGuidance,
} satisfies Meta<typeof PupilLessonOverviewContentGuidance>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    heading: "Content guidance",
    contentGuidances: [
      {
        position: 1,
        contentGuidanceLabel: "Depiction",
        supervisionLevelsTitle: "Adult supervision recommended.",
        supervisionLevelsSupervisionLevelRating: 2,
      },
      {
        position: 2,
        contentGuidanceLabel: "Themes",
        supervisionLevelsTitle: "Adult support advised.",
        supervisionLevelsSupervisionLevelRating: 1,
      },
    ],
  },
};

export const Empty: Story = {
  args: {
    contentGuidances: [],
  },
};
