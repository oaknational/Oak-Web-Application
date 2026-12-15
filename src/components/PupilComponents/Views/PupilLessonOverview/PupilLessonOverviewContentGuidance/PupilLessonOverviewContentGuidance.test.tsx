import { PupilLessonOverviewContentGuidance } from "./PupilLessonOverviewContentGuidance";

import { renderWithProvidersByName } from "@/__tests__/__helpers__/renderWithProviders";

const render = renderWithProvidersByName(["oakTheme"]);

describe("PupilLessonOverviewContentGuidance", () => {
  it("renders formatted content guidance", () => {
    render(
      <PupilLessonOverviewContentGuidance
        heading="Guidance"
        contentGuidances={[
          {
            position: 1,
            contentGuidanceLabel: "Scenes of conflict",
            supervisionLevelsTitle: "Adult supervision recommended",
            supervisionLevelsSupervisionLevelRating: 2,
          },
        ]}
      />,
    );

    expect(document.body).toHaveTextContent("Guidance");
    expect(document.body).toHaveTextContent(
      "Scenes of conflict. Adult supervision recommended.",
    );
  });

  it("does not render without content guidance", () => {
    const { container } = render(
      <PupilLessonOverviewContentGuidance contentGuidances={[]} />,
    );

    expect(container).toBeEmptyDOMElement();
  });
});
