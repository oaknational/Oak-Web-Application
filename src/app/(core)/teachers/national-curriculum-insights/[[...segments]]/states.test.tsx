import { screen } from "@testing-library/react";

import NationalCurriculumInsightsNotFound from "./not-found";

import renderWithProviders from "@/__tests__/__helpers__/renderWithProviders";

const render = renderWithProviders();

describe("National Curriculum Insights route states", () => {
  it("renders the standard Oak 404 page for unavailable insights", () => {
    render(<NationalCurriculumInsightsNotFound />);

    expect(
      screen.getByRole("heading", { level: 1, name: "404" }),
    ).toBeVisible();
    expect(screen.getByTestId("homeButton")).toHaveAttribute("href", "/");
    expect(screen.queryByText(/published catalogue/i)).not.toBeInTheDocument();
  });
});
