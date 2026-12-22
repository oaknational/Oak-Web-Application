import type { ReactElement } from "react";

import NcAlignmentChecker, { generateMetadata } from "./page";

import "@/__tests__/__helpers__/ResizeObserverMock";
import { isFeatureFlagEnabledServer } from "@/utils/featureFlagChecks/server";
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

jest.mock("@/utils/featureFlagChecks/server", () => ({
  isFeatureFlagEnabledServer: jest.fn(),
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
    jest.mocked(isFeatureFlagEnabledServer).mockResolvedValue(true);
    jest.mocked(CMSClient.ncAlignmentCheckerLandingPage).mockResolvedValue({
      blocks: [
        {
          _key: "1111",
          __typename: "NcAlignmentCheckerLandingPageQuotes",
          quotes: [
            {
              attribution: "Firstname Surname",
              image: {
                asset: {
                  _id: "1",
                  url: "https://cdn.sanity.io/images/cuvjke51/fix-adopt-2368-add-image-to-quote/fe20f52637a818f5dcb397565b8c7a5d15fb7bba-367x382.png?w=2000&fit=max&auto=format&dpr=2",
                },
                isPresentational: true,
              },
              organisation: "Secondary School",
              role: "Head",
              text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur",
            },
            {
              attribution: "Firstname Surname",
              image: {
                asset: {
                  _id: "2",
                  url: "https://cdn.sanity.io/images/cuvjke51/fix-adopt-2368-add-image-to-quote/fe20f52637a818f5dcb397565b8c7a5d15fb7bba-367x382.png?w=2000&fit=max&auto=format&dpr=2",
                },
                isPresentational: true,
              },
              organisation: "Secondary School",
              role: "Head",
              text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur",
            },
          ],
        },
      ],
    } as never);

    const { container } = render(await renderPage());

    expect(container).toHaveTextContent(
      "Lorem ipsum dolor sit amet, consectetur",
    );
  });

  it("returns not found when the feature flag is disabled", async () => {
    jest.mocked(isFeatureFlagEnabledServer).mockResolvedValue(false);

    await expect(renderPage()).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
    expect(CMSClient.ncAlignmentCheckerLandingPage).not.toHaveBeenCalled();
  });

  it("returns not found when there is no CMS page data", async () => {
    jest.mocked(isFeatureFlagEnabledServer).mockResolvedValue(true);
    jest
      .mocked(CMSClient.ncAlignmentCheckerLandingPage)
      .mockResolvedValue(null as never);

    await expect(renderPage()).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
  });

  it("generateMetadata returns correct metadata", async () => {
    jest.mocked(isFeatureFlagEnabledServer).mockResolvedValue(true);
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
