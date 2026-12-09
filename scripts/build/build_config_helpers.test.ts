import { getAppVersion } from "./build_config_helpers";

const VERSION_ENV_VARS = [
  "OVERRIDE_APP_VERSION",
  "GCP_TAG_NAME",
  "GCP_COMMIT_SHA",
  "GITHUB_SHA",
  "GIT_SHA_OVERRIDE",
  "VERCEL",
  "VERCEL_GIT_COMMIT_MESSAGE",
  "VERCEL_GIT_COMMIT_SHA",
];

describe("getAppVersion", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
    VERSION_ENV_VARS.forEach((name) => delete process.env[name]);
    jest.spyOn(console, "log").mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  describe("production builds", () => {
    test("uses OVERRIDE_APP_VERSION when set", () => {
      process.env.OVERRIDE_APP_VERSION = "1.2.3";
      process.env.VERCEL_GIT_COMMIT_MESSAGE = "Merge pull request #1";

      expect(getAppVersion(true)).toBe("1.2.3");
    });

    test("parses the version from a semantic-release commit on Vercel", () => {
      process.env.VERCEL = "1";
      process.env.VERCEL_GIT_COMMIT_SHA = "abc123";
      process.env.VERCEL_GIT_COMMIT_MESSAGE =
        "build(release v1.1298.0): See CHANGE_LOG.md";

      expect(getAppVersion(true)).toBe("v1.1298.0-vercel");
    });

    test("falls back to the commit SHA for a non-release commit", () => {
      process.env.VERCEL = "1";
      process.env.VERCEL_GIT_COMMIT_SHA = "58dfa7eb2289";
      process.env.VERCEL_GIT_COMMIT_MESSAGE =
        "Merge pull request #4698 from oaknational/feat/some-branch";

      expect(getAppVersion(true)).toBe("58dfa7eb2289");
    });

    test("throws when there is no commit message", () => {
      expect(() => getAppVersion(true)).toThrow(
        "Could not determine build environment",
      );
    });
  });

  describe("non-production builds", () => {
    test("uses the commit SHA", () => {
      process.env.VERCEL_GIT_COMMIT_SHA = "def456";

      expect(getAppVersion(false)).toBe("def456");
    });
  });
});
