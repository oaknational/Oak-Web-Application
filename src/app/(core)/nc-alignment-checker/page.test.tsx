import type { ReactElement } from "react";

import NcAlignmentChecker, { generateMetadata } from "./page";

import "@/__tests__/__helpers__/ResizeObserverMock";
import CMSClient from "@/node-lib/cms";
import renderWithProviders from "@/__tests__/__helpers__/renderWithProviders";

const render = renderWithProviders();

jest.mock("next/headers", () => ({
  cookies: jest.fn(() => Promise.resolve({ getAll: () => [] })),
  draftMode: jest.fn(() => Promise.resolve({ isEnabled: false })),
}));

jest.mock("@/node-lib/cms", () => ({
  __esModule: true,
  default: {
    ncAlignmentCheckerLandingPage: jest.fn(),
  },
}));

jest.mock("@/node-lib/cache", () => ({
  cacheData: (fn: unknown) => fn,
}));

jest.mock("next/navigation", () => ({
  usePathname: jest.fn(),
  useRouter: jest.fn(),
  useSearchParams: jest.fn(),
  notFound: jest.fn(() => {
    throw new Error("NEXT_HTTP_ERROR_FALLBACK;404");
  }),
}));

jest.mock("@/hocs/withPageErrorHandling", () => ({
  __esModule: true,
  default: (Page: unknown) => Page,
}));

/**
 * The default export returns `<NcAlignmentChecker />`, an async server component,
 * which React 18 can't render client-side, so resolve it manually.
 */
const renderPage = async () => {
  const element = (await NcAlignmentChecker({
    params: Promise.resolve({}),
  })) as ReactElement;
  const Inner = element.type as (props: unknown) => Promise<ReactElement>;
  return Inner(element.props);
};

describe("/nc-alignment-checker", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders the CMS blocks when the feature flag is enabled", async () => {
    jest.mocked(CMSClient.ncAlignmentCheckerLandingPage).mockResolvedValue({
      blocks: [
        {
          _key: "1111",
          __typename: "NcAlignmentCheckerLandingPageQuotes",
          quotes: [],
        },
      ],
    } as never);

    const { container } = render(await renderPage());

    expect(container).toHaveTextContent("NcAlignmentCheckerLandingPageQuotes");
  });

  it("returns not found when there is no CMS page data", async () => {
    jest
      .mocked(CMSClient.ncAlignmentCheckerLandingPage)
      .mockResolvedValue(null as never);

    await expect(renderPage()).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
  });

  it("generateMetadata returns correct metadata", async () => {
    jest.mocked(CMSClient.ncAlignmentCheckerLandingPage).mockResolvedValue({
      blocks: [],
      seo: {
        title: "Test SEO Title",
        description: "Test SEO Description",
      },
    } as never);

    expect(await generateMetadata()).toEqual({
      title: "Test SEO Title",
      description: "Test SEO Description",
    });
  });
});
