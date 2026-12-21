import { caseStudiesFixture } from "./CaseStudies.fixtures";

import CaseStudies from ".";

import renderWithTheme from "@/__tests__/__helpers__/renderWithTheme";

describe("CaseStudies", () => {
  it("renders case studies correctly", () => {
    const { baseElement, getAllByRole, getAllByText } = renderWithTheme(
      <CaseStudies {...caseStudiesFixture} />,
    );

    expect(baseElement).toMatchSnapshot();
    expect(getAllByRole("listitem")).toHaveLength(2);
    expect(getAllByText("Primary")).toHaveLength(2);
  });

  it("renders subject title correctly using helper", () => {
    const { getByRole } = renderWithTheme(
      <CaseStudies {...caseStudiesFixture} />,
    );

    expect(getByRole("heading", { level: 2 })).toHaveTextContent(
      "See how other schools have implemented Oak's maths curriculum",
    );
  });
});
