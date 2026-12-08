import { Sdk } from "../../sdk";

import searchPageQuery from "./searchPage.query";

describe("searchPageQuery", () => {
  const mockSearchPageData = {
    keyStages: [
      { slug: "ks1", title: "Key stage 1", shortCode: "KS1" },
      { slug: "ks2", title: "Key stage 2", shortCode: "KS2" },
    ],
    contentTypes: [
      { slug: "unit", title: "Units" },
      { slug: "lesson", title: "Lessons" },
    ],
    examBoards: [{ slug: "aqa", title: "AQA" }],
    yearGroups: [
      { slug: "year-1", title: "Year 1" },
      { slug: "year-2", title: "Year 2" },
      { slug: "reception", title: "Reception" },
    ],
  };

  const mockBaseResponse = {
    searchPage: [mockSearchPageData],
    subjects: [
      { slug: "science", title: "Science" },
      { slug: "english", title: "English" },
      { slug: "maths", title: "Maths" },
    ],
  };

  describe("subjects sorting", () => {
    it("should return subjects in alphabetical order", async () => {
      const mockSdk = {
        searchPage: jest.fn(() => Promise.resolve(mockBaseResponse)),
      } as unknown as Sdk;

      const result = await searchPageQuery(mockSdk)();

      expect(result.subjects).toEqual([
        { slug: "english", title: "English" },
        { slug: "maths", title: "Maths" },
        { slug: "science", title: "Science" },
      ]);
    });

    it("should handle subjects with null titles or undefined slugs", async () => {
      const response = {
        searchPage: [mockSearchPageData],
        subjects: [
          { slug: "science", title: "Science" },
          { slug: "unknown", title: null },
          { slug: undefined, title: "Undefined Slug" },
          { slug: "english", title: "English" },
        ],
      };

      const mockSdk = {
        searchPage: jest.fn(() => Promise.resolve(response)),
      } as unknown as Sdk;

      const result = await searchPageQuery(mockSdk)();

      expect(result.subjects).toHaveLength(2);
      expect(result.subjects[0]!.slug).toBe("english");
      expect(result.subjects[1]!.slug).toBe("science");
    });
  });

  describe("error handling", () => {
    it("should throw OakError when searchPage response is empty", async () => {
      const mockSdk = {
        searchPage: jest.fn(() =>
          Promise.resolve({ searchPage: [], subjects: [] }),
        ),
      } as unknown as Sdk;

      await expect(searchPageQuery(mockSdk)()).rejects.toThrow(
        "Resource not found",
      );
    });

    it("should throw OakError when searchPage is null", async () => {
      const mockSdk = {
        searchPage: jest.fn(() =>
          Promise.resolve({ searchPage: [null], subjects: [] }),
        ),
      } as unknown as Sdk;

      await expect(searchPageQuery(mockSdk)()).rejects.toThrow(
        "Resource not found",
      );
    });
  });
});
