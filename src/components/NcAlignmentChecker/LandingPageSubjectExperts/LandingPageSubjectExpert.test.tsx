import { render } from "@testing-library/react";

import NcAlignmentCheckerLandingPageSubjectExperts from ".";

it("displays title and all people", () => {
  const { getByText, getAllByRole } = render(
    <NcAlignmentCheckerLandingPageSubjectExperts
      title="Test Title"
      bodyRaw={[]}
      people={[
        { name: "Mary Jane", role: "Expert", id: "1" },
        { name: "Luke Triton", role: "Advisor", id: "2" },
      ]}
    />,
  );
  expect(getByText("Test Title")).toBeInTheDocument();
  expect(getByText("Mary Jane")).toBeInTheDocument();
  expect(getByText("Luke Triton")).toBeInTheDocument();
  expect(getAllByRole("listitem")).toHaveLength(2);
});

it("renders snapshot with people", () => {
  const { container } = render(
    <NcAlignmentCheckerLandingPageSubjectExperts
      title="Test Title"
      bodyRaw={[]}
      people={[{ name: "Luke Triton", role: "Expert", id: "2" }]}
    />,
  );
  expect(container).toMatchSnapshot();
});

it("renders title as h3 with correct text", () => {
  const { getByRole } = render(
    <NcAlignmentCheckerLandingPageSubjectExperts
      title="Test Title"
      bodyRaw={[]}
      people={[{ name: "Mary Jane", role: "Expert", id: "1" }]}
    />,
  );
  const heading = getByRole("heading", { level: 3 });
  expect(heading).toHaveTextContent("Test Title");
});
