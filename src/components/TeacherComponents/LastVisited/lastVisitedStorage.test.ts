import {
  clearLastVisited,
  LAST_VISITED_STORAGE_KEY,
  LAST_VISITED_TTL_MS,
  LastVisitedItem,
  readLastVisited,
  writeLastVisited,
} from "./lastVisitedStorage";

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

describe("lastVisitedStorage", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("round-trips a record for the same user", () => {
    writeLastVisited("user-a", lessonItem, 1000);
    expect(readLastVisited("user-a", 2000)).toEqual({
      userId: "user-a",
      viewedAt: 1000,
      item: lessonItem,
    });
  });

  it("does not return another user's record", () => {
    writeLastVisited("user-a", lessonItem, 1000);
    expect(readLastVisited("user-b", 2000)).toBeNull();
    // ...and leaves it in place
    expect(
      window.localStorage.getItem(LAST_VISITED_STORAGE_KEY),
    ).not.toBeNull();
  });

  it("expires and removes records older than the TTL", () => {
    writeLastVisited("user-a", lessonItem, 0);
    expect(readLastVisited("user-a", LAST_VISITED_TTL_MS + 1)).toBeNull();
    expect(window.localStorage.getItem(LAST_VISITED_STORAGE_KEY)).toBeNull();
  });

  it("removes invalid records", () => {
    window.localStorage.setItem(LAST_VISITED_STORAGE_KEY, '{"nope":true}');
    expect(readLastVisited("user-a")).toBeNull();
    expect(window.localStorage.getItem(LAST_VISITED_STORAGE_KEY)).toBeNull();
  });

  it("removes unparseable records", () => {
    window.localStorage.setItem(LAST_VISITED_STORAGE_KEY, "{not json");
    expect(readLastVisited("user-a")).toBeNull();
    expect(window.localStorage.getItem(LAST_VISITED_STORAGE_KEY)).toBeNull();
  });

  it("clears the record", () => {
    writeLastVisited("user-a", lessonItem);
    clearLastVisited();
    expect(readLastVisited("user-a")).toBeNull();
  });
});
