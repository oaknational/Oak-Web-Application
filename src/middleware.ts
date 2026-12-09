import { clerkMiddleware } from "@clerk/nextjs/server";
import {
  MiddlewareConfig,
  NextFetchEvent,
  NextRequest,
  NextResponse,
} from "next/server";

import { isFeatureFlagEnabledServer } from "./utils/featureFlagChecks/server";

export default async function middleware(
  req: NextRequest,
  event: NextFetchEvent,
) {
  if (req.nextUrl.pathname === "/nc-alignment-checker") {
    const cookies = Object.fromEntries(
      req.cookies.getAll().map((c) => [c.name, c.value]),
    );
    const enabled = await isFeatureFlagEnabledServer(
      cookies,
      "nc-alignment-checker",
    );
    if (!enabled) {
      return NextResponse.rewrite(new URL("/404", req.url));
    }
    return NextResponse.next();
  }

  // Keep server-side redirects pointed at our own sign-in page rather than Clerk's account portal
  return clerkMiddleware({ signInUrl: "/sign-in", signUpUrl: "/sign-in" })(
    req,
    event,
  );
}

export const config: MiddlewareConfig = {
  matcher: [
    "/nc-alignment-checker",
    // Skip Next.js internals and all static files, unless found in search params
    //"/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // API routes except /api/classroom/* which is used for Google Classroom Add-on
    "/(api|trpc)((?!/classroom))(.*)",
    // Pages which resolve the signed-in user on the server
    "/teachers/my-library",
    // Lesson pages - server-side auth checks
    "/teachers/programmes/:slug/units/:unitSlug/lessons/:lessonSlug",
    "/teachers/programmes/:slug/units/:unitSlug/lessons/:lessonSlug/media",
    // Enable middleware when we need to process a clerk handshake token
    {
      source: "/((?!_next).*)",
      has: [{ type: "query", key: "__clerk_handshake" }],
    },
    {
      source: "/((?!_next).*)",
      has: [{ type: "query", key: "__clerk_handshake_nonce" }],
    },
  ],
};
