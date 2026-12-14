import {
  formatContentGuidanceText,
  getStrictestSupervisionLevel,
} from "./formatContentGuidanceText";

const guidance = (
  position: number,
  contentGuidanceLabel: string,
  supervisionLevelsTitle: string,
  supervisionLevelsSupervisionLevelRating: number,
) => ({
  position,
  contentGuidanceLabel,
  supervisionLevelsTitle,
  supervisionLevelsSupervisionLevelRating,
});

describe("formatContentGuidanceText", () => {
  it("adds punctuation and appends the supervision level", () => {
    expect(
      formatContentGuidanceText([
        guidance(1, "Threat", "Adult supervision recommended", 2),
        guidance(2, "Mild violence.", "Adult supervision recommended", 2),
      ]),
    ).toBe("Threat. Mild violence. Adult supervision recommended.");
  });

  it("lists the labels in position order", () => {
    expect(
      formatContentGuidanceText([
        guidance(2, "Mild violence", "Adult supervision recommended", 2),
        guidance(1, "Threat", "Adult supervision recommended", 2),
      ]),
    ).toBe("Threat. Mild violence. Adult supervision recommended.");
  });

  it("shows only the strictest supervision level", () => {
    expect(
      formatContentGuidanceText([
        guidance(1, "Contains conflict", "Adult supervision recommended", 2),
        guidance(2, "Uses equipment", "Adult supervision required", 3),
        guidance(3, "Mentions feelings", "Adult support advised", 1),
      ]),
    ).toBe(
      "Contains conflict. Uses equipment. Mentions feelings. Adult supervision required.",
    );
  });

  it("omits the supervision level when there is none", () => {
    expect(
      formatContentGuidanceText([guidance(1, "Scenes of conflict", "", 0)]),
    ).toBe("Scenes of conflict.");
  });
});

describe("getStrictestSupervisionLevel", () => {
  it("is null without content guidance", () => {
    expect(getStrictestSupervisionLevel([])).toBeNull();
  });
});
