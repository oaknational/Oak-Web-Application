import type { Meta, StoryObj } from "@storybook/react";

import {
  exploreTheSubjectCurriculumFixtureBothPhases,
  exploreTheSubjectCurriculumFixtureOnlyPrimary,
} from "./ExploreTheSubjectCurriculum.fixtures";

import ExploreTheSubjectCurriculum from ".";

const meta = {
  component: ExploreTheSubjectCurriculum,
  title: "Components/SubjectPage/ExploreTheSubjectCurriculum",
  tags: ["autodocs"],
} satisfies Meta<typeof ExploreTheSubjectCurriculum>;

export default meta;

export const Default: StoryObj<typeof meta> = {
  args: { ...exploreTheSubjectCurriculumFixtureBothPhases },
};

export const OnlyPrimary: StoryObj<typeof meta> = {
  args: { ...exploreTheSubjectCurriculumFixtureOnlyPrimary },
};
