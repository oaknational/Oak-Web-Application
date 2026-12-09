import { NextFetchEvent, NextRequest, NextResponse } from "next/server";

import middleware, { config } from "./middleware";

const mockClerkHandler = jest.fn(() => NextResponse.next());
const mockClerkMiddleware = jest.fn(() => mockClerkHandler);
jest.mock("@clerk/nextjs/server", () => ({
  clerkMiddleware: () => mockClerkMiddleware(),
}));

const mockExperimentMiddleware = jest.fn((..._args: unknown[]) =>
  NextResponse.next(),
);
jest.mock("@/utils/posthogExperiments/experimentMiddleware", () => ({
  __esModule: true,
  default: (...args: unknown[]) => mockExperimentMiddleware(...args),
}));

const mockIsFeatureFlagEnabledServer = jest.fn();
jest.mock("./utils/featureFlagChecks/server", () => ({
  isFeatureFlagEnabledServer: (...args: unknown[]) =>
    mockIsFeatureFlagEnabledServer(...args),
}));

type MockCookies = Record<string, string>;

const buildRequest = (pathname: string, cookies: MockCookies = {}) =>
  ({
    url: `http://localhost${pathname}`,
    nextUrl: { pathname },
    cookies: {
      getAll: () =>
        Object.entries(cookies).map(([name, value]) => ({ name, value })),
      get: (name: string) =>
        name in cookies ? { name, value: cookies[name] } : undefined,
    },
  }) as unknown as NextRequest;

const mockEvent = {} as NextFetchEvent;

describe("middleware", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("falls back to clerkMiddleware for other routes", async () => {
    const req = buildRequest("/api/some-route");

    await middleware(req, mockEvent);

    expect(mockExperimentMiddleware).not.toHaveBeenCalled();
    expect(mockClerkMiddleware).toHaveBeenCalled();
    expect(mockClerkHandler).toHaveBeenCalledWith(req, mockEvent);
  });

  it("runs on the lesson media page so it can resolve the user server-side", () => {
    expect(config.matcher).toContain(
      "/teachers/programmes/:slug/units/:unitSlug/lessons/:lessonSlug/media",
    );
  });

  it.each(["__clerk_handshake", "__clerk_handshake_nonce"])(
    "matches any page carrying a %s param so the handshake can be resolved",
    (key) => {
      expect(config.matcher).toContainEqual(
        expect.objectContaining({ has: [{ type: "query", key }] }),
      );
    },
  );

  it("passes request cookies to the feature flag check for /nc-alignment-checker", async () => {
    mockIsFeatureFlagEnabledServer.mockResolvedValue(true);
    const req = buildRequest("/nc-alignment-checker", {
      ph_test_cookie: "some-value",
    });

    await middleware(req, mockEvent);

    expect(mockIsFeatureFlagEnabledServer).toHaveBeenCalledWith(
      { ph_test_cookie: "some-value" },
      "nc-alignment-checker",
    );
    expect(mockClerkMiddleware).not.toHaveBeenCalled();
  });

  it("rewrites to /404 if feature flag not enabled for /nc-alignment-checker", async () => {
    mockIsFeatureFlagEnabledServer.mockResolvedValue(false);
    const req = buildRequest("/nc-alignment-checker");

    const res = await middleware(req, mockEvent);

    expect(res?.headers.get("x-middleware-rewrite")).toBe(
      "http://localhost/404",
    );
  });

  it("continues if feature flag enabled for /nc-alignment-checker", async () => {
    mockIsFeatureFlagEnabledServer.mockResolvedValue(true);
    const req = buildRequest("/nc-alignment-checker");

    const res = await middleware(req, mockEvent);

    expect(res?.headers.get("x-middleware-rewrite")).toBeNull();
    expect(res?.headers.get("x-middleware-next")).toBe("1");
  });
});
