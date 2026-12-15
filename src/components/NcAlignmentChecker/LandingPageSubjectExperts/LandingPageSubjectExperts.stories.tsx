import type { Meta, StoryObj } from "@storybook/react";

import { basic } from "./LandingPageSubjectExpert.fixtures";

import NcAlignmentCheckerLandingPageSubjectExperts from ".";

const meta = {
  component: NcAlignmentCheckerLandingPageSubjectExperts,
  title: "Components/NcAlignmentChecker/LandingPageSubjectExpert",
  tags: ["autodocs"],
} satisfies Meta<typeof NcAlignmentCheckerLandingPageSubjectExperts>;

export default meta;

export const Default: StoryObj<typeof meta> = {
  args: { ...basic },
};
