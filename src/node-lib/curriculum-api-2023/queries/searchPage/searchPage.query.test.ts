import { programmeFieldsFixture } from "@oaknational/oak-curriculum-schema";
import { z } from "zod";

import { Sdk } from "../../sdk";

import searchPageQuery from "./searchPage.query";
import { contentTypesSchema, searchPageMVSchema } from "./searchPage.schema";

describe("searchPageQuery", () => {
  const englishProgramme = {
    programme_fields: programmeFieldsFixture({
      overrides: {
        subject: "English",
        subject_slug: "english",
        keystage: "KS4",
        keystage_slug: "ks4",
        keystage_description: "Key Stage 4",
        examboard: "OCR",
        examboard_slug: "ocr",
      },
    }),
    actions: {},
  };

  const contentTypes: z.infer<typeof contentTypesSchema>[] = [
    { slug: "unit", title: "Units" },
    { slug: "lesson", title: "Lessons" },
  ];

  const mockResponse: z.infer<typeof searchPageMVSchema> = {
    searchPage: [{ contentTypes }],
    programmes: [
      englishProgramme,
      { ...englishProgramme },
      {
        programme_fields: programmeFieldsFixture({
          overrides: {
            subject: "Biology",
            subject_slug: "biology",
            keystage: "KS4",
            keystage_slug: "ks4",
            keystage_description: "Key Stage 4",
            examboard: "AQA",
            examboard_slug: "aqa",
          },
        }),
        actions: {
          programme_field_overrides: {
            subject: "Biology resources",
          },
        },
      },
      {
        programme_fields: programmeFieldsFixture({
          overrides: {
            subject: "Literacy",
            subject_slug: "literacy",
            keystage: "EYFS",
            keystage_slug: "early-years-foundation-stage",
            examboard: null,
            examboard_slug: null,
          },
        }),
        actions: {},
      },
    ],
  };

  const createMockSdk = () => {
    const searchPageMock = jest.fn().mockResolvedValue(mockResponse);

    return {
      sdk: {
        searchPage: searchPageMock,
      } as unknown as Sdk,
      searchPage: searchPageMock,
    };
  };

  it("derives unique subjects, uses display overrides and excludes EYFS", async () => {
    const { sdk } = createMockSdk();

    const result = await searchPageQuery(sdk)();

    expect(result.subjects).toEqual([
      { slug: "biology", title: "Biology resources" },
      { slug: "english", title: "English" },
    ]);
  });

  it("derives unique keystages and inferred years, excluding EYFS", async () => {
    const { sdk } = createMockSdk();

    const result = await searchPageQuery(sdk)();

    expect(result.keyStages).toEqual([
      { slug: "ks4", title: "Key Stage 4", shortCode: "KS4" },
    ]);
    expect(result.yearGroups).toEqual([
      { slug: "year-10", title: "Year 10" },
      { slug: "year-11", title: "Year 11" },
    ]);
  });

  it("returns unique exam boards in alphabetical order", async () => {
    const { sdk } = createMockSdk();

    const result = await searchPageQuery(sdk)();

    expect(result.examBoards).toEqual([
      { slug: "aqa", title: "AQA" },
      { slug: "ocr", title: "OCR" },
    ]);
  });

  it("returns empty derived filters when there are no programmes", async () => {
    const { sdk, searchPage } = createMockSdk();
    searchPage.mockResolvedValue({
      ...mockResponse,
      programmes: [],
    });

    const result = await searchPageQuery(sdk)();

    expect(result).toEqual({
      subjects: [],
      keyStages: [],
      examBoards: [],
      yearGroups: [],
      contentTypes,
    });
  });

  it.each([
    { description: "empty", response: [] },
    { description: "null", response: [null] },
  ])(
    "throws OakError when the searchPage entry is $description",
    async ({ response }) => {
      const { sdk, searchPage } = createMockSdk();
      searchPage.mockResolvedValue({
        ...mockResponse,
        searchPage: response,
      });

      await expect(searchPageQuery(sdk)()).rejects.toThrow(
        "Resource not found",
      );
    },
  );
});
