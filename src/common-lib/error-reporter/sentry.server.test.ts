/**
 * @jest-environment node
 */
import { browserSessionIntegration } from "@sentry/browser";
import * as Sentry from "@sentry/nextjs";

import { initialiseSentry } from "./sentry";

jest.mock("@sentry/browser", () => ({
  browserSessionIntegration: jest.fn(),
}));

jest.mock("@sentry/nextjs", () => ({
  init: jest.fn(),
}));

jest.mock("@/browser-lib/getBrowserConfig", () => jest.fn());

describe("server-side initialiseSentry", () => {
  it("should not configure browser sessions on the server", () => {
    initialiseSentry(null);

    expect(browserSessionIntegration).not.toHaveBeenCalled();
    expect(Sentry.init).toHaveBeenCalledTimes(1);
    expect(Sentry.init).toHaveBeenCalledWith(
      expect.not.objectContaining({ integrations: expect.anything() }),
    );
  });
});
