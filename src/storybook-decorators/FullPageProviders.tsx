import type { Parameters } from "@storybook/nextjs";

import AnalyticsDecorator from "./AnalyticsDecorator";
import CookieConsentDecorator from "./CookieConsentDecorator";
import NotificationsDecorator from "./NotificationsDecorator";
import SaveCountDecorator from "./SaveCountDecorator";
import SavedUnitsDecorator from "./SavedUnitsDecorator";

import type { BrowseFilters } from "@/context/BrowseFilters/types";
import type { MockAuthState } from "@/storybook-mocks/clerk";

/**
 * Providers that every full-page story needs. Page-specific ones
 * (e.g. BrowseFiltersDecorator, ProgrammeNavigationDecorator) go on the story's meta.
 */
export const fullPageDecorators = [
  AnalyticsDecorator,
  CookieConsentDecorator,
  NotificationsDecorator,
  SaveCountDecorator,
  SavedUnitsDecorator,
];

/**
 * Everything a full-page story can configure through `parameters`.
 * Each key is read by one decorator (or by `beforeEach` in .storybook/preview.tsx for auth).
 */
export type FullPageParameters = Parameters & {
  auth?: Partial<MockAuthState>;
  cookieConsent?: { requiresInteraction?: boolean };
  saveCount?: { savedUnitsCount?: number };
  browseFilters?: { filters: BrowseFilters };
  nextjs?: {
    appDirectory?: boolean;
    router?: {
      pathname?: string;
      asPath?: string;
      query?: Record<string, string>;
    };
  };
};

/** Defaults for full-page stories. Spread into meta.parameters, then override. */
export const fullPageParameters: FullPageParameters = {
  layout: "fullscreen",
  auth: { isSignedIn: true },
  cookieConsent: { requiresInteraction: false },
  saveCount: { savedUnitsCount: 0 },
  memoryRouter: { url: "/" },
  nextjs: { appDirectory: true },
};
