/**
 * @jest-environment node
 */
import { GET } from "./route";

import {
  mockGetAuthSignedOut,
  mockGetAuthSignedIn,
} from "@/__tests__/__helpers__/mockClerkServer";

const mockAuth = jest.fn();
jest.mock("@clerk/nextjs/server", () => ({
  auth: () => mockAuth(),
}));

jest.mock("@/node-lib/educator-api", () => ({
  getAuthenticatedEducatorApi: jest.fn().mockResolvedValue({
    getUserListContent: jest.fn().mockResolvedValue({
      content_lists: [
        {
          content: {
            browse_mv: [
              {
                unit_title: "Mock Unit",
                year: "1",
                year_slug: "year-1",
                keystage: "KS2",
                keystage_slug: "ks2",
                tier: null,
                examboard: null,
                examboard_slug: null,
                subject: "Maths",
                subject_slug: "maths",
                phase_slug: "primary",
                unit_order: 1,
                year_order: 1,
                lessons: [
                  {
                    slug: "lesson-1",
                    title: "Lesson 1",
                    _state: "published",
                    order: 1,
                  },
                  {
                    slug: "lesson-2",
                    title: "Lesson 2",
                    _state: "published",
                    order: 2,
                  },
                ],
              },
            ],
            programme_slug: "mock-programme",
            unit_slug: "mock-unit",
          },
          created_at: new Date().toISOString(),
        },
      ],
    }),
  }),
}));

describe("api/educator-api/getSavedContentLists", () => {
  beforeEach(() => {
    mockAuth.mockResolvedValue(mockGetAuthSignedIn);
  });

  it("should return 200 with valid response for a signed in user", async () => {
    const response = await GET();

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({
      "mock-programme": {
        programmeSlug: "mock-programme",
        keystage: "KS2",
        keystageSlug: "ks2",
        subject: "Maths",
        subjectSlug: "maths",
        phaseSlug: "primary",
        tier: null,
        examboard: null,
        examboardSlug: null,
        subjectCategory: null,
        units: [
          {
            unitSlug: "mock-unit",
            unitTitle: "Mock Unit",
            optionalityTitle: null,
            unitOrder: 1,
            yearOrder: 1,
            year: "1",
            tier: null,
            examboard: null,
            yearSlug: "year-1",
            savedAt: expect.any(String), // Date string
            lessons: [
              {
                slug: "lesson-1",
                title: "Lesson 1",
                state: "published",
                order: 1,
              },
              {
                slug: "lesson-2",
                title: "Lesson 2",
                state: "published",
                order: 2,
              },
            ],
          },
        ],
      },
    });
  });
  it("should return 401 with an empty record for a signed out user", async () => {
    mockAuth.mockResolvedValue(mockGetAuthSignedOut);
    const response = await GET();
    expect(response.status).toBe(401);
    await expect(response.json()).resolves.toEqual({});
  });
});
