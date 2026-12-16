import type { Meta, StoryObj } from "@storybook/react";

import { exploreTheSubjectCurriculumFixtureOnePhase } from "../ExploreTheSubjectCurriculum.fixtures";

import ExploreTheSubjectCurriculumCard from ".";

const meta = {
  component: ExploreTheSubjectCurriculumCard,
  title:
    "Components/SubjectPage/ExploreTheSubjectCurriculum/ExploreTheSubjectCurriculumCard",
  tags: ["autodocs"],
} satisfies Meta<typeof ExploreTheSubjectCurriculumCard>;

export default meta;

export const Default: StoryObj<typeof meta> = {
  args: {
    phase: "Primary",
    body: exploreTheSubjectCurriculumFixtureOnePhase.primaryBodyRaw,
  },
};
