import { exploreTheSubjectCurriculumFixtureBothPhases } from "../ExploreTheSubjectCurriculum.fixtures";

import ExploreTheSubjectCurriculumCard from ".";

import renderWithTheme from "@/__tests__/__helpers__/renderWithTheme";

describe("ExploreTheSubjectCurriculumCard", () => {
  it("renders correct data for Primary phase", () => {
    const { baseElement, getByRole } = renderWithTheme(
      <ExploreTheSubjectCurriculumCard
        phase="Primary"
        body={exploreTheSubjectCurriculumFixtureBothPhases.primaryBodyRaw}
      />,
    );

    expect(baseElement).toMatchSnapshot();
    expect(getByRole("heading", { level: 3 })).toHaveTextContent("Primary");
    expect(getByRole("presentation")).toHaveAttribute(
      "src",
      expect.stringContaining("ks1.png"),
    );
  });

  it("renders correct data for Secondary phase", () => {
    const { baseElement, getByRole } = renderWithTheme(
      <ExploreTheSubjectCurriculumCard
        phase="Secondary"
        body={exploreTheSubjectCurriculumFixtureBothPhases.secondaryBodyRaw}
      />,
    );

    expect(baseElement).toMatchSnapshot();
    expect(getByRole("heading", { level: 3 })).toHaveTextContent("Secondary");
    expect(getByRole("presentation")).toHaveAttribute(
      "src",
      expect.stringContaining("teacher-whiteboard-illustration_qumdkt.svg"),
    );
  });
});
