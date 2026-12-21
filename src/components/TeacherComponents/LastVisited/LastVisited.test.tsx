import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { OakThemeProvider, oakDefaultTheme } from "@oaknational/oak-components";

import { LastVisitedBanner } from "./LastVisitedBanner";
import { RecordLastVisited } from "./RecordLastVisited";
import {
  LAST_VISITED_STORAGE_KEY,
  LastVisitedItem,
  writeLastVisited,
} from "./lastVisitedStorage";

import { setUseUserReturn } from "@/__tests__/__helpers__/mockClerk";
import { mockLoggedIn, mockLoggedOut } from "@/__tests__/__helpers__/mockUser";

let mockConsent = "granted";
jest.mock("@oaknational/oak-consent-client", () => ({
  useOakConsent: () => ({ getConsent: () => mockConsent }),
}));

const lessonItem: LastVisitedItem = {
  type: "lesson",
  programmeSlug: "maths-primary-year-3",
  unitSlug: "fractions",
  lessonSlug: "adding-fractions",
  unitTitle: "Fractions",
  lessonTitle: "Adding fractions",
  subjectTitle: "Maths",
  keyStageTitle: "Key Stage 2",
};

const unitItem: LastVisitedItem = {
  type: "unit",
  programmeSlug: "maths-primary-year-3",
  unitSlug: "fractions",
  unitTitle: "Fractions",
  subjectTitle: "Maths",
  keyStageTitle: "Key Stage 2",
};

const renderWithTheme = (ui: React.ReactElement) =>
  render(<OakThemeProvider theme={oakDefaultTheme}>{ui}</OakThemeProvider>);

const stored = () => window.localStorage.getItem(LAST_VISITED_STORAGE_KEY);

describe("RecordLastVisited", () => {
  beforeEach(() => {
    window.localStorage.clear();
    mockConsent = "granted";
  });

  it("records the page for a signed-in, consented user", () => {
    setUseUserReturn(mockLoggedIn);
    renderWithTheme(<RecordLastVisited item={lessonItem} />);
    expect(JSON.parse(stored()!)).toMatchObject({
      userId: mockLoggedIn.user.id,
      item: lessonItem,
    });
  });

  it("does not record for signed-out users", () => {
    setUseUserReturn(mockLoggedOut);
    renderWithTheme(<RecordLastVisited item={lessonItem} />);
    expect(stored()).toBeNull();
  });

  it.each(["pending", "denied"])(
    "does not record when consent is %s",
    (consent) => {
      mockConsent = consent;
      setUseUserReturn(mockLoggedIn);
      renderWithTheme(<RecordLastVisited item={lessonItem} />);
      expect(stored()).toBeNull();
    },
  );

  it("clears an existing record when consent is denied", () => {
    writeLastVisited(mockLoggedIn.user.id, lessonItem);
    mockConsent = "denied";
    setUseUserReturn(mockLoggedIn);
    renderWithTheme(<RecordLastVisited item={unitItem} />);
    expect(stored()).toBeNull();
  });
});

describe("LastVisitedBanner", () => {
  beforeEach(() => {
    window.localStorage.clear();
    mockConsent = "granted";
    setUseUserReturn(mockLoggedIn);
  });

  it("renders nothing when there is no record", () => {
    renderWithTheme(<LastVisitedBanner />);
    expect(screen.queryByTestId("last-visited-banner")).not.toBeInTheDocument();
  });

  it("links back to the last lesson", () => {
    writeLastVisited(mockLoggedIn.user.id, lessonItem);
    renderWithTheme(<LastVisitedBanner />);

    expect(
      screen.getByRole("heading", { level: 2, name: "Jump back in" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Go back to Adding fractions/ }),
    ).toHaveAttribute(
      "href",
      "/teachers/programmes/maths-primary-year-3/units/fractions/lessons/adding-fractions",
    );
  });

  it("links back to the last unit", () => {
    writeLastVisited(mockLoggedIn.user.id, unitItem);
    renderWithTheme(<LastVisitedBanner />);

    expect(
      screen.getByRole("link", { name: /Go back to Fractions/ }),
    ).toHaveAttribute(
      "href",
      "/teachers/programmes/maths-primary-year-3/units/fractions/lessons",
    );
  });

  it("does not show another user's record", () => {
    writeLastVisited("someone-else", lessonItem);
    renderWithTheme(<LastVisitedBanner />);
    expect(screen.queryByTestId("last-visited-banner")).not.toBeInTheDocument();
  });

  it("does not show for signed-out users", () => {
    writeLastVisited(mockLoggedIn.user.id, lessonItem);
    setUseUserReturn(mockLoggedOut);
    renderWithTheme(<LastVisitedBanner />);
    expect(screen.queryByTestId("last-visited-banner")).not.toBeInTheDocument();
  });

  it("can be dismissed", async () => {
    writeLastVisited(mockLoggedIn.user.id, lessonItem);
    renderWithTheme(<LastVisitedBanner />);
    await userEvent.click(
      screen.getByRole("button", { name: "Dismiss jump back in banner" }),
    );
    expect(screen.queryByTestId("last-visited-banner")).not.toBeInTheDocument();
  });
});
