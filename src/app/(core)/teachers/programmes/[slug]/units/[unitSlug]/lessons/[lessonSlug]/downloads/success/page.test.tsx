/**
 * @jest-environment node
 */
import LessonDownloadsSuccessPage, { generateMetadata } from "./page";
import { getSuccessData } from "./getSuccessData";

import { LessonDownloadsPageData } from "@/node-lib/curriculum-api-2023/queries/lessonDownloads/lessonDownloads.schema";
import teachersUnitOverviewFixture from "@/node-lib/curriculum-api-2023/fixtures/teachersUnitOverview.fixture";

const unitFixture = {
  ...teachersUnitOverviewFixture(),
  lessons: [
    {
      lessonSlug: "solid-and-liquid-states",
      lessonTitle: "Solid and liquid states",
      isUnpublished: false,
      geoRestricted: false,
      loginRequired: false,
      lessonReleaseDate: "2026-01-01",
    },
  ],
};

const lessonDownloadsFixture: Partial<LessonDownloadsPageData> = {
  ...unitFixture,
  lessonSlug: "solid-and-liquid-states",
  lessonTitle: "Solid and liquid states",
  downloads: [],
};

jest.mock("next/navigation", () => ({
  __esModule: true,
  notFound: () => {
    throw new Error("NEXT_HTTP_ERROR_FALLBACK;404");
  },
  unstable_rethrow: jest.fn(),
}));

const mockTeachersUnitOverview = jest.fn();
const mockLessonDownloads = jest.fn();
jest.mock("@/node-lib/curriculum-api-2023", () => ({
  __esModule: true,
  default: {
    teachersUnitOverview: (...args: unknown[]) =>
      mockTeachersUnitOverview(...args),
    lessonDownloads: () => mockLessonDownloads(),
  },
}));

const mockGetUnitDownloadFileExistence = jest.fn();
jest.mock(
  "@/components/SharedComponents/helpers/downloadAndShareHelpers/getDownloadResourcesExistence",
  () => ({
    getUnitDownloadFileExistence: (...args: unknown[]) =>
      mockGetUnitDownloadFileExistence(...args),
  }),
);

const defaultParams = {
  slug: unitFixture.programmeSlug,
  unitSlug: unitFixture.unitSlug,
  lessonSlug: "solid-and-liquid-states",
};

describe("LessonDownloadsSuccessPage", () => {
  beforeEach(() => {
    mockTeachersUnitOverview.mockResolvedValue(unitFixture);
    mockLessonDownloads.mockResolvedValue(lessonDownloadsFixture);
    mockGetUnitDownloadFileExistence.mockResolvedValue({
      exists: true,
      fileSize: "1.2MB",
    });
  });

  it("fetches unit data and renders success confirmation", async () => {
    const result = await LessonDownloadsSuccessPage({
      params: Promise.resolve(defaultParams),
      searchParams: Promise.resolve({}),
    });

    expect(result).toBeDefined();
    expect(mockTeachersUnitOverview).toHaveBeenCalledWith({
      programmeSlug: defaultParams.slug,
      unitSlug: defaultParams.unitSlug,
    });
    expect(result).toMatchSnapshot();
  });
  it("returns not found if curriculum api throws an error", async () => {
    mockTeachersUnitOverview.mockRejectedValueOnce(new Error("Not found"));

    await expect(
      LessonDownloadsSuccessPage({
        params: Promise.resolve(defaultParams),
        searchParams: Promise.resolve({}),
      }),
    ).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
  });
  it("returns not found if unit data is not found", async () => {
    mockTeachersUnitOverview.mockRejectedValueOnce(null);

    await expect(
      LessonDownloadsSuccessPage({
        params: Promise.resolve(defaultParams),
        searchParams: Promise.resolve({}),
      }),
    ).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
  });
  it("returns not found if lesson data is not found", async () => {
    mockLessonDownloads.mockRejectedValueOnce(null);

    await expect(
      LessonDownloadsSuccessPage({
        params: Promise.resolve(defaultParams),
        searchParams: Promise.resolve({}),
      }),
    ).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
  });
});

describe("getSuccessData", () => {
  it("returns hasMediaClips false", async () => {
    mockTeachersUnitOverview.mockResolvedValue(unitFixture);
    mockLessonDownloads.mockResolvedValue(lessonDownloadsFixture);
    const result = await getSuccessData(
      "programme-slug",
      "unit-slug",
      "lesson-slug",
    );
    expect(result?.hasMediaClips).toBeFalsy();
  });
  it("returns hasMediaClips true", async () => {
    mockTeachersUnitOverview.mockResolvedValue(unitFixture);
    mockLessonDownloads.mockResolvedValue({
      ...lessonDownloadsFixture,
      downloads: [{ type: "cycle-1", exists: true }],
    });

    const result = await getSuccessData(
      "programme-slug",
      "unit-slug",
      "lesson-slug",
    );
    expect(result?.hasMediaClips).toBeTruthy();
  });
});

describe("generateMetadata", () => {
  it("returns empty object when fetch fails", async () => {
    mockTeachersUnitOverview.mockRejectedValue(new Error("Not found"));

    const result = await generateMetadata({
      params: Promise.resolve(defaultParams),
      searchParams: Promise.resolve({}),
    });

    expect(result).toEqual({});
  });

  it("returns metadata with noindex and nofollow when fetch succeeds", async () => {
    mockTeachersUnitOverview.mockResolvedValue(unitFixture);

    const result = await generateMetadata({
      params: Promise.resolve(defaultParams),
      searchParams: Promise.resolve({}),
    });

    expect(result).toMatchObject({
      title: "Thanks for downloading! Solid and liquid states | KS3 Biology",
      robots: {
        index: false,
        follow: false,
      },
    });
  });
});
