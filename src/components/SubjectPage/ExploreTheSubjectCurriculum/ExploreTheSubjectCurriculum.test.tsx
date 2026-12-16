import {
  exploreTheSubjectCurriculumFixtureBothPhases,
  exploreTheSubjectCurriculumFixtureOnePhase,
} from "./ExploreTheSubjectCurriculum.fixtures";

import ExploreTheSubjectCurriculum from ".";

import renderWithTheme from "@/__tests__/__helpers__/renderWithTheme";

describe("ExploreTheSubjectCurriculum", () => {
  it("renders correctly for both phases", () => {
    const { baseElement, getAllByRole } = renderWithTheme(
      <ExploreTheSubjectCurriculum
        {...exploreTheSubjectCurriculumFixtureBothPhases}
      />,
    );

    expect(baseElement).toMatchSnapshot();
    expect(getAllByRole("heading", { level: 3 })).toHaveLength(2);
  });

  it("renders correctly for one phase", () => {
    const { baseElement, getAllByRole } = renderWithTheme(
      <ExploreTheSubjectCurriculum
        {...exploreTheSubjectCurriculumFixtureOnePhase}
      />,
    );

    expect(baseElement).toMatchSnapshot();
    expect(getAllByRole("heading", { level: 3 })).toHaveLength(1);
  });

  it("renders subject title in lowercase correctly", () => {
    const { getByRole } = renderWithTheme(
      <ExploreTheSubjectCurriculum
        {...exploreTheSubjectCurriculumFixtureBothPhases}
        subjectTitle="Computer Science"
      />,
    );

    expect(getByRole("heading", { level: 2 })).toHaveTextContent(
      "Explore the computer science curriculum",
    );
  });
});
