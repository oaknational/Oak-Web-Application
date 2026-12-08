/**
 * @jest-environment node
 */
import { GET } from "./route";

import {
  mockGetAuthSignedIn,
  mockGetAuthSignedOut,
} from "@/__tests__/__helpers__/mockClerkServer";
import userContentFixture from "@/node-lib/educator-api/fixtures/userContent.fixture";

const mockAuth = jest.fn();
jest.mock("@clerk/nextjs/server", () => ({
  auth: () => mockAuth(),
}));
const mockGetUserContent = jest.fn();

jest.mock("@/node-lib/educator-api", () => ({
  getAuthenticatedEducatorApi: jest.fn().mockResolvedValue({
    getUserContent: (...args: unknown[]) => mockGetUserContent(...args),
  }),
}));

const mockErrorReporter = jest.fn();
jest.mock("@/common-lib/error-reporter", () => ({
  __esModule: true,
  default:
    () =>
    (...args: []) =>
      mockErrorReporter(...args),
}));

describe("/api/educator/getSavedUnits/[programmeSlug]", () => {
  const request = new Request(
    "http://localhost/api/educator/getSavedUnits/test-programme",
  );
  const context = {
    params: Promise.resolve({ programmeSlug: "test-programme" }),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockAuth.mockResolvedValue(mockGetAuthSignedIn);
    mockGetUserContent.mockResolvedValue(userContentFixture());
  });

  it("should return 200 with valid unit slugs for a signed in user", async () => {
    const response = await GET(request, context);
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual(["unit1", "unit2"]);
    expect(mockGetUserContent).toHaveBeenCalledWith({
      userId: mockGetAuthSignedIn.userId,
      programmeSlug: "test-programme",
    });
  });
  it("should return 401 with empty array for a signed out user", async () => {
    mockAuth.mockResolvedValue(mockGetAuthSignedOut);
    const response = await GET(request, context);
    expect(response.status).toBe(401);
    await expect(response.json()).resolves.toEqual([]);
    expect(mockGetUserContent).not.toHaveBeenCalled();
  });
  it("should return 400 if programmeSlug is missing or invalid", async () => {
    const response = await GET(request, {
      params: Promise.resolve({ programmeSlug: "" }),
    });

    expect(response.status).toBe(400);
    await expect(response.text()).resolves.toBe("Bad request");
  });
  it("should return an empty array when no units are saved", async () => {
    mockGetUserContent.mockResolvedValue({ users_content: [] });

    const response = await GET(request, context);

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual([]);
  });
  it("should report an error", async () => {
    mockGetUserContent.mockRejectedValue(new Error("Test error"));
    const response = await GET(request, context);
    expect(response.status).toBe(500);
    await expect(response.json()).resolves.toEqual({ error: "{}" });
    expect(mockErrorReporter).toHaveBeenCalled();
  });
});
