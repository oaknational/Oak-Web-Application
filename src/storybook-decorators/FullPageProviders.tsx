import type { Parameters } from "@storybook/nextjs";

import AnalyticsDecorator from "./AnalyticsDecorator";
import CookieConsentDecorator from "./CookieConsentDecorator";
import CoreLayoutDecorator from "./CoreLayoutDecorator";
import MenuDecorator from "./MenuDecorator";
import NotificationsDecorator from "./NotificationsDecorator";
import SaveCountDecorator from "./SaveCountDecorator";
import SavedUnitsDecorator from "./SavedUnitsDecorator";
import TeacherBrowseAnalyticsDecorator from "./TeacherBrowseAnalyticsDecorator";
import ToastDecorator from "./ToastDecorator";

import type { MockAuthState } from "@/storybook-mocks/clerk";

/**
 * Providers that every full-page story needs. Page-specific ones
 * (e.g. BrowseFiltersDecorator, ProgrammeNavigationDecorator) go on the story's meta.
 *
 * Decorators listed first sit innermost, so these wrap anything listed before them.
 */
export const fullPageDecorators = [
  AnalyticsDecorator,
  CookieConsentDecorator,
  MenuDecorator,
  NotificationsDecorator,
  SaveCountDecorator,
  SavedUnitsDecorator,
  TeacherBrowseAnalyticsDecorator,
  ToastDecorator,
];

/**
 * For app-router pages render header/footer that the core layout provides.
 */
export const coreLayoutPageDecorators = [
  CoreLayoutDecorator,
  ...fullPageDecorators,
];

/**
 * Everything a full-page story can configure through `parameters`.
 * Each key is read by one decorator (or by `beforeEach` in .storybook/preview.tsx for auth).
 */
export type FullPageParameters = Parameters & {
  auth?: Partial<MockAuthState>;
  cookieConsent?: { requiresInteraction?: boolean };
  nextjs?: {
    appDirectory?: boolean;
    // App router
    navigation?: {
      pathname?: string;
      query?: Record<string, string>;
      segments?: Array<string | [string, string]>;
    };
    // Pages router
    router?: {
      pathname?: string;
      asPath?: string;
      query?: Record<string, string>;
    };
  };
  saveCount?: { savedUnitsCount?: number };
  tags?: string[];
};

const defaultParameters: FullPageParameters = {
  auth: { isSignedIn: true },
  cookieConsent: { requiresInteraction: false },
  layout: "fullscreen",
  memoryRouter: { url: "/" },
  nextjs: { appDirectory: true },
  saveCount: { savedUnitsCount: 0 },
};

export const appRouterParameters: FullPageParameters = {
  ...defaultParameters,
  nextjs: { appDirectory: true },
};

export const pagesRouterParameters: FullPageParameters = {
  ...appRouterParameters,
  nextjs: { appDirectory: false },
};
