import { Sdk } from "../../sdk";

import searchPageQuery from "./searchPage.query";

describe("searchPageQuery", () => {
  const mockResponse = {
    searchPage: [
      {
        keyStages: [
          { slug: "ks1", title: "Key stage 1", shortCode: "KS1" },
          { slug: "ks2", title: "Key stage 2", shortCode: "KS2" },
        ],
        contentTypes: [
          { slug: "unit", title: "Units" },
          { slug: "lesson", title: "Lessons" },
        ],
        examBoards: [
          { slug: "aqa", title: "AQA" },
          { slug: "ocr", title: "OCR" },
        ],
        yearGroups: [
          { slug: "year-1", title: "Year 1" },
          { slug: "year-2", title: "Year 2" },
          { slug: "reception", title: "Reception" },
        ],
      },
    ],
    subjects: [
      { slug: "english", title: "English" },
      { slug: "maths", title: "Maths" },
      {
        slug: "science",
        title: "Science",
        ks4_options: [{ slug: "aqa", title: "AQA" }],
      },
      { slug: "unknown", title: null },
      { slug: undefined, title: "Undefined Slug" },
    ],
  };

  it("should handle subjects with null titles or undefined slugs", async () => {
    const mockSdk = {
      searchPage: jest.fn(() => Promise.resolve(mockResponse)),
    } as unknown as Sdk;

    const result = await searchPageQuery(mockSdk)();

    expect(result.subjects).toHaveLength(3);
    expect(result.subjects[0]!.slug).toBe("english");
    expect(result.subjects[1]!.slug).toBe("maths");
  });

  it("does not show exam boards with no content", async () => {
    const mockSdk = {
      searchPage: jest.fn(() => Promise.resolve(mockResponse)),
    } as unknown as Sdk;

    const result = await searchPageQuery(mockSdk)();

    expect(result.examBoards).toHaveLength(1);
    expect(result.examBoards[0]!.slug).toBe("aqa");
    expect(result.examBoards).not.toContainEqual(
      expect.objectContaining({ slug: "ocr" }),
    );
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
