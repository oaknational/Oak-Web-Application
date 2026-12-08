/**
 * @jest-environment node
 */
import { GET } from "./route";

import {
  mockGetAuthSignedIn,
  mockGetAuthSignedOut,
} from "@/__tests__/__helpers__/mockClerkServer";
import { getAuthenticatedEducatorApi } from "@/node-lib/educator-api";
import userListContentCountFixture from "@/node-lib/educator-api/fixtures/userListContentCount.fixture";

const mockAuth = jest.fn();
jest.mock("@clerk/nextjs/server", () => ({
  auth: () => mockAuth(),
}));

const mockGetUserListContentCount = jest.fn();

jest.mock("@/node-lib/educator-api", () => ({
  getAuthenticatedEducatorApi: jest.fn().mockResolvedValue({
    getUserListContentCount: () => mockGetUserListContentCount(),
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

describe("/api/educator/getSavedUnitCount", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockAuth.mockResolvedValue(mockGetAuthSignedIn);
    mockGetUserListContentCount.mockResolvedValue(
      userListContentCountFixture(),
    );
  });

  it("should return 200 with valid unit count for a signed in user", async () => {
    const response = await GET();
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual(10);
    expect(getAuthenticatedEducatorApi).toHaveBeenCalledWith(
      mockGetAuthSignedIn.getToken,
    );
  });
  it("should return 401 with 0 for a signed out user", async () => {
    mockAuth.mockResolvedValue(mockGetAuthSignedOut);
    const response = await GET();
    expect(response.status).toBe(401);
    await expect(response.json()).resolves.toEqual(0);
    expect(getAuthenticatedEducatorApi).not.toHaveBeenCalled();
  });
  it("should report an error", async () => {
    mockGetUserListContentCount.mockRejectedValue(new Error("Test error"));
    const response = await GET();
    expect(response.status).toBe(500);
    await expect(response.json()).resolves.toEqual({ error: "{}" });
    expect(mockErrorReporter).toHaveBeenCalled();
  });

  it("should report a token retrieval error and return JSON", async () => {
    jest
      .mocked(getAuthenticatedEducatorApi)
      .mockRejectedValueOnce(new Error("Failed to retrieve token"));

    const response = await GET();

    expect(response.status).toBe(500);
    expect(response.headers.get("content-type")).toContain("application/json");
    await expect(response.json()).resolves.toEqual({ error: "{}" });
    expect(mockErrorReporter).toHaveBeenCalled();
  });
});
