import { basic } from "./LandingPageSubjectExpert.fixtures";

import NcAlignmentCheckerLandingPageSubjectExperts from ".";

import renderWithTheme from "@/__tests__/__helpers__/renderWithTheme";

describe("NcAlignmentCheckerLandingPageSubjectExperts", () => {
  it("renders correct data", () => {
    const { baseElement, getByRole, getAllByRole, getByText } = renderWithTheme(
      <NcAlignmentCheckerLandingPageSubjectExperts {...basic} />,
    );

    expect(baseElement).toMatchSnapshot();
    expect(getByRole("heading", { level: 3 })).toHaveTextContent(basic.title);
    expect(getAllByRole("listitem")).toHaveLength(basic.people.length);
    basic.people.forEach((person) => {
      expect(getByText(person.name)).toBeInTheDocument();
    });
  });
});
