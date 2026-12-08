import { programmeFieldsFixture } from "@oaknational/oak-curriculum-schema";

import searchPageFixture from "./fixtures/searchPage.fixture";

import curriculumApi from ".";

jest.unmock(".");

const searchPage = jest.fn(() => ({
  searchPage: [
    {
      contentTypes: searchPageFixture().contentTypes,
    },
  ],
  programmes: (
    [
      { slug: "maths", title: "Maths" },
      { slug: "english", title: "English" },
      { slug: "art", title: "Art and design" },
    ] as const
  ).map(({ slug, title }) => ({
    programme_fields: programmeFieldsFixture({
      overrides: {
        subject_slug: slug,
        subject: title,
        keystage_slug: "ks1",
        keystage: "KS1",
        keystage_description: "Key Stage 1",
        examboard: null,
        examboard_slug: null,
      },
    }),
    actions: {},
  })),
}));

jest.mock("./generated/sdk", () => ({
  __esModule: true,
  getSdk: () => ({
    searchPage: (...args: []) => searchPage(...args),
  }),
}));

describe("curriculum-api", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("searchPage infers years from programme keystages", async () => {
    const res = await curriculumApi.searchPage();

    expect(searchPage).toHaveBeenCalledTimes(1);
    expect(res.yearGroups).toEqual([
      { slug: "year-1", title: "Year 1" },
      { slug: "year-2", title: "Year 2" },
    ]);
  });

  test("searchPage returns programme subjects in alphabetical order", async () => {
    const res = await curriculumApi.searchPage();

    expect(res.subjects).toEqual([
      { slug: "art", title: "Art and design" },
      { slug: "english", title: "English" },
      { slug: "maths", title: "Maths" },
    ]);
  });
});
