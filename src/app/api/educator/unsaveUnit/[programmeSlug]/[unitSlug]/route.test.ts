/**
 * @jest-environment node
 */
import { POST } from "./route";

import {
  mockGetAuthSignedIn,
  mockGetAuthSignedOut,
} from "@/__tests__/__helpers__/mockClerkServer";

const mockAuth = jest.fn();
jest.mock("@clerk/nextjs/server", () => ({
  auth: () => mockAuth(),
}));

const mockDeleteUserListContent = jest.fn();

jest.mock("@/node-lib/educator-api", () => ({
  getAuthenticatedEducatorApi: jest.fn().mockResolvedValue({
    deleteUserListContent: (...args: unknown[]) =>
      mockDeleteUserListContent(...args),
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

describe("/api/educator/unsaveUnit/[programmeSlug]/[unitSlug]", () => {
  const request = new Request(
    "http://localhost/api/educator/unsaveUnit/test-programme/test-unit",
    { method: "POST" },
  );
  const context = {
    params: Promise.resolve({
      programmeSlug: "test-programme",
      unitSlug: "test-unit",
    }),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockAuth.mockResolvedValue(mockGetAuthSignedIn);
    mockDeleteUserListContent.mockResolvedValue({});
  });

  it("should return 200 for a signed in user", async () => {
    const response = await POST(request, context);
    expect(response.status).toBe(200);
    await expect(response.text()).resolves.toBe("");
    expect(mockDeleteUserListContent).toHaveBeenCalledWith({
      userId: mockGetAuthSignedIn.userId,
      programmeSlug: "test-programme",
      unitSlug: "test-unit",
    });
  });
  it("should return 401 for a signed out user", async () => {
    mockAuth.mockResolvedValue(mockGetAuthSignedOut);
    const response = await POST(request, context);
    expect(response.status).toBe(401);
    await expect(response.text()).resolves.toBe("");
    expect(mockDeleteUserListContent).not.toHaveBeenCalled();
  });
  it("should return 400 if programmeSlug is missing or invalid", async () => {
    const response = await POST(request, {
      params: Promise.resolve({ programmeSlug: "", unitSlug: "test-unit" }),
    });

    expect(response.status).toBe(400);
    await expect(response.text()).resolves.toBe("Bad request");
  });
  it("should return 400 if unitSlug is empty", async () => {
    const response = await POST(request, {
      params: Promise.resolve({
        programmeSlug: "test-programme",
        unitSlug: "",
      }),
    });

    expect(response.status).toBe(400);
    expect(mockDeleteUserListContent).not.toHaveBeenCalled();
  });
  it("should report an error if the request fails", async () => {
    const error = new Error("Test error");
    mockDeleteUserListContent.mockRejectedValue(error);

    const response = await POST(request, context);
    expect(response.status).toBe(500);
    await expect(response.json()).resolves.toEqual({ error: {} });
    expect(mockErrorReporter).toHaveBeenCalled();
  });
});
