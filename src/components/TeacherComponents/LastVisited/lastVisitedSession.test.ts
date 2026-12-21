import {
  clearSessionCandidate,
  clearSessionCandidateIfReturnedTo,
  getSessionCandidate,
  SESSION_INACTIVITY_TIMEOUT_MS,
  touchSession,
} from "./lastVisitedSession";
import { LastVisitedItem, writeLastVisited } from "./lastVisitedStorage";

const unitItem: LastVisitedItem = {
  type: "unit",
  programmeSlug: "maths-primary-year-3",
  unitSlug: "fractions",
  unitTitle: "Fractions",
  subjectTitle: "Maths",
};

const lessonItem: LastVisitedItem = {
  type: "lesson",
  programmeSlug: "maths-primary-year-3",
  unitSlug: "fractions",
  lessonSlug: "adding-fractions",
  unitTitle: "Fractions",
  lessonTitle: "Adding fractions",
  subjectTitle: "Maths",
};

const T = SESSION_INACTIVITY_TIMEOUT_MS;

describe("lastVisitedSession", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("snapshots the last-visited record when a session starts", () => {
    writeLastVisited("user-a", unitItem, 0);
    expect(getSessionCandidate("user-a", T + 1)?.item).toEqual(unitItem);
  });

  it("keeps the same candidate while the session is active", () => {
    writeLastVisited("user-a", unitItem, 0);
    touchSession(T + 1); // new session, candidate = unitItem
    writeLastVisited("user-a", lessonItem, T + 2);
    expect(getSessionCandidate("user-a", T + 3)?.item).toEqual(unitItem);
  });

  it("starts a new session, with a new candidate, after inactivity", () => {
    writeLastVisited("user-a", unitItem, 0);
    touchSession(T + 1);
    writeLastVisited("user-a", lessonItem, T + 2);
    expect(getSessionCandidate("user-a", 2 * T + 3)?.item).toEqual(lessonItem);
  });

  it("activity within the timeout extends the session", () => {
    touchSession(0); // session starts with nothing stored
    writeLastVisited("user-a", unitItem, 1);
    touchSession(T); // active
    expect(getSessionCandidate("user-a", 2 * T)).toBeNull();
  });

  it("only returns the candidate for the user it belongs to", () => {
    writeLastVisited("user-a", unitItem, 0);
    expect(getSessionCandidate("user-b", T + 1)).toBeNull();
  });

  it("clears the candidate", () => {
    writeLastVisited("user-a", unitItem, 0);
    touchSession(T + 1);
    clearSessionCandidate();
    expect(getSessionCandidate("user-a", T + 2)).toBeNull();
  });

  describe("clearSessionCandidateIfReturnedTo", () => {
    it("clears a unit candidate when any lesson in that unit is viewed", () => {
      writeLastVisited("user-a", unitItem, 0);
      touchSession(T + 1);
      clearSessionCandidateIfReturnedTo(lessonItem);
      expect(getSessionCandidate("user-a", T + 2)).toBeNull();
    });

    it("keeps a lesson candidate when only its unit page is viewed", () => {
      writeLastVisited("user-a", lessonItem, 0);
      touchSession(T + 1);
      clearSessionCandidateIfReturnedTo(unitItem);
      expect(getSessionCandidate("user-a", T + 2)?.item).toEqual(lessonItem);
    });

    it("keeps the candidate when a different unit is viewed", () => {
      writeLastVisited("user-a", unitItem, 0);
      touchSession(T + 1);
      clearSessionCandidateIfReturnedTo({
        ...unitItem,
        unitSlug: "place-value",
      });
      expect(getSessionCandidate("user-a", T + 2)?.item).toEqual(unitItem);
    });
  });
});
