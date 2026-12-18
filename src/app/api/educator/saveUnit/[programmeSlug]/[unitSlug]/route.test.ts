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

const mockCreateUserListContent = jest.fn();
const mockGetUser = jest.fn();
const mockCreateUser = jest.fn();

jest.mock("@/node-lib/educator-api", () => ({
  getAuthenticatedEducatorApi: jest.fn().mockResolvedValue({
    createUserListContent: (...args: unknown[]) =>
      mockCreateUserListContent(...args),
    getUser: (...args: unknown[]) => mockGetUser(...args),
    createUser: (...args: unknown[]) => mockCreateUser(...args),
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

describe("/api/educator/saveUnit/[programmeSlug]/[unitSlug]", () => {
  const request = new Request(
    "http://localhost/api/educator/saveUnit/test-programme/test-unit",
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
    mockCreateUserListContent.mockResolvedValue({});
    mockGetUser.mockResolvedValue({
      user: [{ id: "test-user-id" }],
    });
  });

  it("should return 200 for a signed in user", async () => {
    const response = await POST(request, context);
    expect(response.status).toBe(200);
    await expect(response.text()).resolves.toBe("");
    expect(mockCreateUser).not.toHaveBeenCalled();
    expect(mockCreateUserListContent).toHaveBeenCalledWith({
      userId: mockGetAuthSignedIn.userId,
      programmeSlug: "test-programme",
      unitSlug: "test-unit",
      listTitle: "Saved content",
    });
  });
  it("should create a user if it does not exist", async () => {
    mockGetUser.mockResolvedValue({ user: [] });
    mockAuth.mockResolvedValue({
      ...mockGetAuthSignedIn,
      sessionClaims: {
        ...mockGetAuthSignedIn.sessionClaims,
        sourceApp: "test-source",
      },
    });

    await POST(request, context);
    expect(mockCreateUser).toHaveBeenCalledWith({
      userId: mockGetAuthSignedIn.userId,
      sourceApp: "test-source",
    });
  });
  it("should return 401 for a signed out user", async () => {
    mockAuth.mockResolvedValue(mockGetAuthSignedOut);
    const response = await POST(request, context);
    expect(response.status).toBe(401);
    await expect(response.text()).resolves.toBe("");
    expect(mockCreateUserListContent).not.toHaveBeenCalled();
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
    expect(mockCreateUserListContent).not.toHaveBeenCalled();
  });
  it("should report an error if the request fails", async () => {
    const error = new Error("Test error");
    mockCreateUserListContent.mockRejectedValue(error);

    const response = await POST(request, context);
    expect(response.status).toBe(500);
    await expect(response.json()).resolves.toEqual({ error: {} });
    expect(mockErrorReporter).toHaveBeenCalled();
  });
});
