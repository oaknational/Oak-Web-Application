import { formatContentGuidanceText } from "./formatContentGuidanceText";
import { legacyContentGuidances } from "./legacyContentGuidances";

describe("legacyContentGuidances", () => {
  it("is empty when the lesson has no content guidance", () => {
    expect(
      legacyContentGuidances({ contentGuidance: null, supervisionLevel: null }),
    ).toEqual([]);
  });

  it("formats the same text as the old content guidance did", () => {
    const contentGuidances = legacyContentGuidances({
      contentGuidance: [
        {
          contentguidanceLabel: "Threat",
          contentguidanceDescription: null,
          contentguidanceArea: null,
        },
        {
          contentguidanceLabel: "Mild violence.",
          contentguidanceDescription: null,
          contentguidanceArea: null,
        },
      ],
      supervisionLevel: "Adult supervision recommended",
    });

    expect(formatContentGuidanceText(contentGuidances)).toBe(
      "Threat. Mild violence. Adult supervision recommended.",
    );
  });

  it("has no supervision level when the old content had none", () => {
    const contentGuidances = legacyContentGuidances({
      contentGuidance: [
        {
          contentguidanceLabel: "Scenes of conflict",
          contentguidanceDescription: null,
          contentguidanceArea: null,
        },
      ],
      supervisionLevel: null,
    });

    expect(formatContentGuidanceText(contentGuidances)).toBe(
      "Scenes of conflict.",
    );
  });
});
