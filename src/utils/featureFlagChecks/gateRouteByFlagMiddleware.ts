import { NextRequest, NextResponse } from "next/server";

import { isFeatureFlagEnabledServer } from "./server";

import { FLAGS } from "@/utils/featureFlagChecks/flags";

type FeatureFlagRoute = {
  path: string;
  flagKey: keyof typeof FLAGS;
};

// Note: the path also needs updating in the middleware.ts matcher list.
const FEATURE_FLAG_ROUTES: FeatureFlagRoute[] = [
  { path: "/nc-alignment-checker", flagKey: "nc-alignment-checker" },
];

/*
 * Middleware to gate routes based on feature flags for use in app router.
 * If the feature flag for a route is not enabled, it rewrites the request to the 404 page.
 *
 * Note: the path also needs updating in the middleware.ts matcher list.
 */

export async function gateRouteByFlagMiddleware(
  req: NextRequest,
): Promise<NextResponse | null> {
  const matched = FEATURE_FLAG_ROUTES.find(
    ({ path }) =>
      req.nextUrl.pathname === path ||
      req.nextUrl.pathname.startsWith(`${path}/`),
  );

  if (!matched) {
    return null;
  }

  const cookies = Object.fromEntries(
    req.cookies.getAll().map((c) => [c.name, c.value]),
  );
  const enabled = await isFeatureFlagEnabledServer(cookies, matched.flagKey);

  if (!enabled) {
    return NextResponse.rewrite(new URL("/404", req.url));
  }

  return null;
}
