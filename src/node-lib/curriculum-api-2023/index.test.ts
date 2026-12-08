import searchPageFixture from "./fixtures/searchPage.fixture";

import curriculumApi from ".";

jest.unmock(".");

const searchPage = jest.fn(() => ({
  searchPage: [
    {
      ...searchPageFixture(),
      yearGroups: [
        ...searchPageFixture().yearGroups,
        { slug: "autumn-1", title: "Autumn 1" },
        { slug: "spring-2", title: "Spring 2" },
        { slug: "summer-1", title: "Summer 1" },
      ],
    },
  ],
  subjects: [
    { slug: "maths", title: "Maths" },
    { slug: "citizenship", title: "Citizenship" },
    { slug: "computing", title: "Computing" },
    { slug: "art", title: "Art and design" },
    { slug: "foundational-learning", title: "EYFS" },
    { slug: "english", title: "English" },
  ],
}));

jest.mock("./generated/sdk", () => ({
  __esModule: true,
  getSdk: () => ({
    searchPage: (...args: []) => searchPage(...args),
  }),
}));

describe("curriculum-api", () => {
  test("searchPage removes reception year groups", async () => {
    const res = await curriculumApi.searchPage();
    expect(searchPage).toHaveBeenCalled();
    expect(res.yearGroups).toEqual(searchPageFixture().yearGroups);
  });
  test("searchPage returns subjects in alphabetical order", async () => {
    const res = await curriculumApi.searchPage();
    expect(searchPage).toHaveBeenCalled();
    expect(res.subjects.map((s) => s.title)).toEqual([
      "Art and design",
      "Citizenship",
      "Computing",
      "English",
      "Maths",
    ]);
  });
});
