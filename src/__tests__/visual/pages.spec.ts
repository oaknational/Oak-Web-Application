import pathLib from "node:path";

import { devices, type TestInfo } from "@playwright/test";
import { test, takeSnapshot } from "@chromatic-com/playwright";

const getChromaticSnapshotUrls: () => {
  url: string;
  name: string;
  timeout?: number;
}[] = require("../../common-lib/urls/getChromaticSnapshotUrls");

const visualConfigs = [
  { id: "desktop", ...devices["Desktop Chrome"] },
  {
    id: "mobile",
    ...devices["iPhone 17"],
    defaultBrowserType: "chromium" as const,
  },
  {
    id: "tablet",
    ...devices["iPad Pro 11"],
    defaultBrowserType: "chromium" as const,
  },
] as const;

for (const config of visualConfigs) {
  test.describe(config.id, () => {
    test.use({
      viewport: config.viewport,
      userAgent: config.userAgent,
      deviceScaleFactor: config.deviceScaleFactor,
      isMobile: config.isMobile,
      hasTouch: config.hasTouch,
    });

    for (const entry of getChromaticSnapshotUrls()) {
      const { url, name, timeout = 60_000 } = entry;

      test.use({
        delay: url.includes("/teachers/lessons/") ? 5000 : 0,
      });

      test(
        `[${config.id}] ${name}: ${url}`,
        { tag: "@visual" },
        async ({ page }, testInfo: TestInfo) => {
          await page.goto(url, {
            waitUntil: "domcontentloaded",
            timeout,
          });

          await page.addStyleTag({
            path: pathLib.join(__dirname, "screenshot.css"),
          });

          await page
            .locator("#__next:not(:has([data-testid='loading']))")
            .waitFor();

          await takeSnapshot(page, name, testInfo);
        },
      );
    }
  });
}
