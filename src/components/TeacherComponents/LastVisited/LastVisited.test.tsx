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
import { SESSION_INACTIVITY_TIMEOUT_MS } from "./lastVisitedSession";

import { setUseUserReturn } from "@/__tests__/__helpers__/mockClerk";
import { mockLoggedIn, mockLoggedOut } from "@/__tests__/__helpers__/mockUser";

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

const otherUnitItem: LastVisitedItem = {
  ...unitItem,
  unitSlug: "place-value",
  unitTitle: "Place value",
};

const renderWithTheme = (ui: React.ReactElement) =>
  render(<OakThemeProvider theme={oakDefaultTheme}>{ui}</OakThemeProvider>);

const stored = () => window.localStorage.getItem(LAST_VISITED_STORAGE_KEY);
const banner = () => screen.queryByTestId("last-visited-banner");

let now = 0;
const advance = (ms: number) => {
  now += ms;
  jest.setSystemTime(now);
};

/** Simulates the teacher having been on `item` in an earlier session */
const visitInPreviousSession = (item: LastVisitedItem) => {
  writeLastVisited(mockLoggedIn.user.id, item, now);
  advance(SESSION_INACTIVITY_TIMEOUT_MS + 1);
};

beforeEach(() => {
  jest.useFakeTimers({ advanceTimers: true });
  now = new Date("2026-12-01T09:00:00Z").getTime();
  jest.setSystemTime(now);
  window.localStorage.clear();
  setUseUserReturn(mockLoggedIn);
});

afterEach(() => {
  jest.useRealTimers();
});

describe("RecordLastVisited", () => {
  it("records the page for a signed-in user", () => {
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
});

describe("LastVisitedBanner", () => {
  it("renders nothing when there is no record", () => {
    renderWithTheme(<LastVisitedBanner />);
    expect(banner()).not.toBeInTheDocument();
  });

  it("does not send the teacher back to a page from the current session", () => {
    // unit page -> homepage, without a break
    const { unmount } = renderWithTheme(<RecordLastVisited item={unitItem} />);
    unmount();
    advance(60 * 1000);
    renderWithTheme(<LastVisitedBanner />);
    expect(banner()).not.toBeInTheDocument();
  });

  it("links back to the last lesson from the previous session", () => {
    visitInPreviousSession(lessonItem);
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

  it("links back to the last unit from the previous session", () => {
    visitInPreviousSession(unitItem);
    renderWithTheme(<LastVisitedBanner />);

    expect(
      screen.getByRole("link", { name: /Go back to Fractions/ }),
    ).toHaveAttribute(
      "href",
      "/teachers/programmes/maths-primary-year-3/units/fractions/lessons",
    );
  });

  it("keeps showing the previous session's page after viewing other pages", () => {
    visitInPreviousSession(unitItem);
    // New session: teacher looks at a different unit first, then goes home
    const { unmount } = renderWithTheme(
      <RecordLastVisited item={otherUnitItem} />,
    );
    unmount();
    advance(60 * 1000);
    renderWithTheme(<LastVisitedBanner />);

    expect(
      screen.getByRole("link", { name: /Go back to Fractions/ }),
    ).toBeInTheDocument();
  });

  it("stops showing once the teacher has gone back to it", () => {
    visitInPreviousSession(unitItem);
    // A lesson in the candidate unit counts as going back
    const { unmount } = renderWithTheme(
      <RecordLastVisited item={lessonItem} />,
    );
    unmount();
    advance(60 * 1000);
    renderWithTheme(<LastVisitedBanner />);
    expect(banner()).not.toBeInTheDocument();
  });

  it("does not show another user's record", () => {
    writeLastVisited("someone-else", lessonItem, now);
    advance(SESSION_INACTIVITY_TIMEOUT_MS + 1);
    renderWithTheme(<LastVisitedBanner />);
    expect(banner()).not.toBeInTheDocument();
  });

  it("does not show for signed-out users", () => {
    visitInPreviousSession(lessonItem);
    setUseUserReturn(mockLoggedOut);
    renderWithTheme(<LastVisitedBanner />);
    expect(banner()).not.toBeInTheDocument();
  });

  it("stays dismissed for the rest of the session", async () => {
    visitInPreviousSession(lessonItem);
    const { unmount } = renderWithTheme(<LastVisitedBanner />);
    await userEvent.click(
      screen.getByRole("button", { name: "Dismiss jump back in banner" }),
    );
    expect(banner()).not.toBeInTheDocument();

    unmount();
    advance(60 * 1000);
    renderWithTheme(<LastVisitedBanner />);
    expect(banner()).not.toBeInTheDocument();
  });
});
