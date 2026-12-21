import type { Meta, StoryObj } from "@storybook/react";

import { caseStudiesFixture } from "./CaseStudies.fixtures"; 


import CaseStudies from ".";

const meta = {
  component: CaseStudies,
  title: "Components/SubjectPage/CaseStudies",
  tags: ["autodocs"],
  parameters: {
    controls: {
      exclude: ["_key", "__typename", "slug", "phases", "keystages","ks4_options", "non_curriculum", "state"],
      sort: "none",
    },
  },
} satisfies Meta<typeof CaseStudies>;

export default meta;

export const Default: StoryObj<typeof meta> = {
  args: { ...caseStudiesFixture },
};
