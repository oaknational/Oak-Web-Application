import {
  exploreTheSubjectCurriculumFixtureBothPhases,
  exploreTheSubjectCurriculumFixtureOnePhase,
} from "./ExploreTheSubjectCurriculum.fixtures";

import ExploreTheSubjectCurriculum from ".";

import renderWithTheme from "@/__tests__/__helpers__/renderWithTheme";

describe("ExploreTheSubjectCurriculum", () => {
  it("renders correctly for both phases", () => {
    const { baseElement, getAllByRole, queryByText } = renderWithTheme(
      <ExploreTheSubjectCurriculum
        {...exploreTheSubjectCurriculumFixtureBothPhases}
      />,
    );

    expect(baseElement).toMatchSnapshot();
    expect(getAllByRole("heading", { level: 3 })).toHaveLength(2);
    expect(queryByText("Primary")).toBeInTheDocument();
    expect(queryByText("Secondary")).toBeInTheDocument();
  });

  it("renders correctly for only one phase", () => {
    const { baseElement, getAllByRole, queryByText } = renderWithTheme(
      <ExploreTheSubjectCurriculum
        {...exploreTheSubjectCurriculumFixtureOnePhase}
      />,
    );

    expect(baseElement).toMatchSnapshot();
    expect(getAllByRole("heading", { level: 3 })).toHaveLength(1);
    expect(queryByText("Primary")).toBeInTheDocument();
    expect(queryByText("Secondary")).not.toBeInTheDocument();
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
