import type { Meta, StoryObj } from "@storybook/react";

import {
  exploreTheSubjectCurriculumFixtureBothPhases,
  exploreTheSubjectCurriculumFixtureOnePhase,
} from "./ExploreTheSubjectCurriculum.fixtures";

import ExploreTheSubjectCurriculum from ".";

const meta = {
  component: ExploreTheSubjectCurriculum,
  title: "Components/SubjectPage/ExploreTheSubjectCurriculum",
  tags: ["autodocs"],
  parameters: {
    controls: {
      exclude: ["_key", "__typename"],
      sort: "none",
    },
  },
} satisfies Meta<typeof ExploreTheSubjectCurriculum>;

export default meta;

export const Default: StoryObj<typeof meta> = {
  args: { ...exploreTheSubjectCurriculumFixtureBothPhases },
};

export const OnlyPrimary: StoryObj<typeof meta> = {
  args: { ...exploreTheSubjectCurriculumFixtureOnePhase },
};
