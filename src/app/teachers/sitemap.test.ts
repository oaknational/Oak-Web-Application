import sitemap from "./sitemap";

import curriculumApi2023 from "@/node-lib/curriculum-api-2023";
import curriculumPhaseOptionsFixture from "@/node-lib/curriculum-api-2023/fixtures/curriculumPhaseOptions.fixture";
import { teachersSitemapDataFixtureCamelCase } from "@/node-lib/curriculum-api-2023/fixtures/teachersSiteMap.fixture";

const mockReportError = jest.fn();

jest.mock("@/common-lib/error-reporter", () => ({
  __esModule: true,
  default:
    () =>
    (...args: unknown[]) =>
      mockReportError(...args),
}));

// Run queries straight through, as the cache itself isn't under test
jest.mock("@/node-lib/cache", () => ({
  curriculumApiWithCache: ({
    queryKey,
    args,
  }: {
    queryKey: "teachersSitemap" | "curriculumPhaseOptions";
    args: unknown[];
  }) =>
    (curriculumApi2023[queryKey] as (...args: unknown[]) => unknown)(...args),
}));

jest.mock("@/node-lib/curriculum-api-2023", () => ({
  __esModule: true,
  default: {
    teachersSitemap: jest.fn(),
    curriculumPhaseOptions: jest.fn(),
  },
}));

describe("teachers sitemap", () => {
  beforeEach(() => {
    process.env.SITEMAP_BASE_URL = "http://localhost:3000";
    mockReportError.mockReset();
    jest
      .mocked(curriculumApi2023.teachersSitemap)
      .mockResolvedValue(teachersSitemapDataFixtureCamelCase);
    jest
      .mocked(curriculumApi2023.curriculumPhaseOptions)
      .mockResolvedValue(curriculumPhaseOptionsFixture());
  });

  afterEach(() => {
    process.env.SITEMAP_BASE_URL = "";
  });

  it("returns integrated programme, unit, and lesson entries", async () => {
    const entries = await sitemap();

    expect(entries.length).toBeGreaterThan(0);
    expect(entries[0]?.url).toContain("/programmes/");
    expect(curriculumApi2023.teachersSitemap).toHaveBeenCalled();
    expect(curriculumApi2023.curriculumPhaseOptions).toHaveBeenCalledWith({
      includeNonCurriculum: true,
    });
  });

  it("reports errors and rethrows", async () => {
    const apiError = new Error("sitemap API failed");
    jest.mocked(curriculumApi2023.teachersSitemap).mockRejectedValue(apiError);

    await expect(sitemap()).rejects.toThrow("sitemap API failed");

    expect(mockReportError).toHaveBeenCalledWith(apiError, {});
  });

  it("does not report Next prerender control-flow errors, and rethrows them", async () => {
    const hangingPromiseError = Object.assign(
      new Error("During prerendering, fetch() rejects"),
      { digest: "HANGING_PROMISE_REJECTION" },
    );
    jest
      .mocked(curriculumApi2023.teachersSitemap)
      .mockRejectedValue(hangingPromiseError);

    await expect(sitemap()).rejects.toBe(hangingPromiseError);

    expect(mockReportError).not.toHaveBeenCalled();
  });
});
