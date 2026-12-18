import { readFileSync, writeFileSync, appendFileSync } from "node:fs";
import { join } from "node:path";

import {
  withSentryConfig,
  type SentryBuildOptions,
} from "@sentry/nextjs/config";
import type { NextConfig } from "next";
import { PHASE_TEST } from "next/constants.js";

import {
  getAppVersion,
  getReleaseStage,
  RELEASE_STAGE_PRODUCTION,
  RELEASE_STAGE_TESTING,
} from "./scripts/build/build_config_helpers";
import type { OakConfig } from "./scripts/build/fetch_config/config_types";
import fetchConfig from "./scripts/build/fetch_config";

import {
  cspHeader,
  reportingEndpointsHeader,
} from "@/config/contentSecurityPolicy";

// https://nextjs.org/docs/api-reference/next.config.js/introduction
const createNextConfig = async (phase: string): Promise<NextConfig> => {
  let oakConfig: OakConfig;

  let releaseStage;
  let appVersion;
  let isProductionBuild = false;
  const isTestBuild = phase === PHASE_TEST || process.env.NODE_ENV === "test";
  const disableSourceMaps = process.env.DISABLE_SOURCE_MAPS === "true";

  // If we are in a test phase (or have explicitly declared a this is a test)
  // then use the fake test config values.
  if (isTestBuild) {
    oakConfig = await fetchConfig("oak-config/oak.config.test.json");

    releaseStage = RELEASE_STAGE_TESTING;
    appVersion = RELEASE_STAGE_TESTING;
  } else {
    const configLocation = process.env.OAK_CONFIG_LOCATION;
    if (!configLocation) {
      throw new TypeError("OAK_CONFIG_LOCATION is not set");
    }
    oakConfig = await fetchConfig(configLocation);

    // Figure out the release stage and app version.
    // With this set up, "production" builds can only happen on Vercel because they
    // depend on a Vercel specific env variable.
    // When we come to sort out a failover we may need to tweak this functionality.
    // Defaults to "development".
    releaseStage = getReleaseStage(
      process.env.OVERRIDE_RELEASE_STAGE ||
        process.env.VERCEL_ENV ||
        // Netlify
        process.env.CONTEXT,
    );

    isProductionBuild = releaseStage === RELEASE_STAGE_PRODUCTION;
    appVersion = getAppVersion(isProductionBuild);
    console.log(`Found app version: "${appVersion}"`);
  }

  const SANITY_ASSET_CDN_HOST =
    process.env.SANITY_ASSET_CDN_HOST || oakConfig.sanity.assetCDNHost;

  const imageRemotePatterns = [
    {
      protocol: "https" as const,
      hostname: "**.googleusercontent.com",
    },
    {
      protocol: "https" as const,
      hostname: "storage.googleapis.com",
    },
    {
      protocol: "https" as const,
      hostname: "oaknationalacademy-res.cloudinary.com",
      pathname: "/**",
    },
    {
      protocol: "https" as const,
      hostname: "res.cloudinary.com",
      pathname: "/**",
    },
    {
      protocol: "https" as const,
      hostname: "image.mux.com",
      pathname: "/**",
    },
  ];
  // If the SANITY_ASSET_CDN_HOST is set, add it to the imageRemotePatterns
  if (SANITY_ASSET_CDN_HOST) {
    imageRemotePatterns.push({
      protocol: "https" as const,
      hostname: SANITY_ASSET_CDN_HOST,
      pathname: "/**",
    });
  }

  const nextConfig: NextConfig = {
    cacheComponents: true,
    agentRules: false,
    partialPrefetching: true,
    cacheLife: {
      curriculum: {
        stale: 3600, // 1 hour
        revalidate: 7200, // 2 hours
        expire: 86400, // 1 day
      },
      cms: {
        stale: 300, // 5 minutes
        revalidate: 300, // 5 minutes
        expire: 7200, // 2 hours
      },
    },
    headers: () =>
      Promise.resolve([
        {
          // Advertise the RFC 9727 API catalog from the homepage so discovery
          // agents can find it without guessing (RFC 8288 Link header,
          // RFC 9727 section 3).
          source: "/",
          headers: [
            {
              key: "Link",
              value: [
                '</.well-known/api-catalog>; rel="api-catalog"',
                '</.well-known/ard.json>; rel="ard"',
                '</.well-known/ai-catalog.json>; rel="ai-catalog"',
              ].join(", "),
            },
          ],
        },
        {
          source: "/api/pupil/:path*",
          headers: [
            {
              key: "Access-Control-Allow-Origin",
              value:
                releaseStage === "development"
                  ? "*"
                  : [
                      "*.vercel-preview.thenational.academy",
                      "*.vercel.thenational.academy",
                      "owa.thenational.academy",
                      "owa-vercel.thenational.academy",
                      "www.thenational.academy",
                    ].join(","),
            },
            {
              key: "Access-Control-Allow-Methods",
              value: "GET, POST",
            },
            {
              key: "Access-Control-Allow-Headers",
              value: "Content-Type",
            },
            {
              key: "Content-Security-Policy",
              value: "frame-ancestors 'self' https://classroom.google.com;",
            },
            {
              key: "x-vercel-set-bypass-cookie",
              value: "samesitenone",
            },
          ],
        },
        {
          source: "/(.*)",
          headers: [
            {
              key: "Reporting-Endpoints",
              value: reportingEndpointsHeader,
            },
            {
              key: "Content-Security-Policy-Report-Only",
              value: cspHeader.replaceAll(/\n/g, ""),
            },
            {
              key: "Content-Security-Policy",
              value: "frame-ancestors 'self' https://classroom.google.com;",
            },
            // {
            //   key: "x-vercel-set-bypass-cookie",
            //   value: "samesitenone",
            // },
          ],
        },
      ]),
    // Attempt to reduce the size of the build by excluding some packages.
    serverExternalPackages: ["sharp"],
    outputFileTracingExcludes: {
      "**/*": ["node_modules/@swc/core-*/**/*"],
    },
    outputFileTracingIncludes: {
      "**/*": ["node_modules/@swc/core/**/*", "node_modules/@swc/helpers/**/*"],
      "/api/national-curriculum-insights/download": [
        "./src/pages-helpers/national-curriculum-insights/docx/template.docx/**/*",
      ],
    },

    // See <https://github.com/vercel/next.js/issues/40183#issuecomment-3063588870>
    transpilePackages: [
      "@ooxml-tools/units",
      "@ooxml-tools/xml",
      "@oaknational/oak-components",
      // Under Turbopack, the Pages Router server bundle otherwise resolves a
      // second copy of styled-components for the (bundled) oak-components, so
      // its theme context is empty and token lookups throw, e.g.
      // "Cannot read properties of undefined (reading 'border-neutral-lighter')".
      ...(process.env.TURBOPACK ? ["styled-components"] : []),
    ],

    /**
     * Turbopack loader rules (dev and production builds).
     * Import *.svg as React components via SVGR.
     * @see https://react-svgr.com/docs/next/
     */
    turbopack: {
      rules: {
        // Import *.svg as React components; *.svg?url keeps Next's default
        // static asset handling.
        "*.svg": {
          condition: { not: { query: /url/ } },
          loaders: [
            {
              loader: "@svgr/webpack",
              options: {
                babel: false,
                svgoConfig: {
                  plugins: [
                    { name: "cleanupIds", params: { active: false } },
                    { name: "prefixIds", params: { prefixIds: false } },
                  ],
                },
              },
            },
          ],
          as: "*.js",
        },
      },
    },

    poweredByHeader: false,
    reactStrictMode: true,
    compiler: {
      styledComponents: true,
    },
    // https://nextjs.org/docs/app/api-reference/config/next-config-js/serverActions#allowedorigins
    experimental: {
      serverActions: {
        allowedOrigins: [
          "*.vercel-preview.thenational.academy",
          "*.vercel.thenational.academy",
          "owa.thenational.academy",
          "owa-vercel.thenational.academy",
          "www.thenational.academy",
        ],
      },
      // Dynamic routes (e.g. programme pages, which read cookies()/draftMode()) default to a
      // 0s client router cache, so prefetched RSC payloads are discarded before they can be used.
      // https://nextjs.org/docs/app/api-reference/config/next-config-js/staleTimes
      staleTimes: {
        dynamic: 30,
        static: 300,
      },
    },
    // Need this so static URLs and dynamic URLs match.
    trailingSlash: false,
    // Make sure production source maps exist for e.g. Sentry
    productionBrowserSourceMaps: !disableSourceMaps,
    images: {
      remotePatterns: imageRemotePatterns,
    },
    redirects() {
      const pupilsRedirects = [
        {
          source: "/pupils/lessons/:lessonSlug",
          destination: "/pupils/lessons/:lessonSlug/overview",
          permanent: true,
        },
        {
          source: "/pupils/lessons/:lessonSlug/shared/:variant",
          destination: "/pupils/lessons/:lessonSlug/shared/:variant/overview",
          permanent: true,
        },
        {
          source: "/pupils/beta/previews/lessons/:lessonSlug",
          destination: "/pupils/beta/previews/lessons/:lessonSlug/overview",
          permanent: true,
        },
        {
          source:
            "/pupils/programmes/:programmeSlug/units/:unitSlug/lessons/:lessonSlug",
          destination:
            "/pupils/programmes/:programmeSlug/units/:unitSlug/lessons/:lessonSlug/overview",
          permanent: true,
        },
        {
          source: "/pupils",
          destination: "/pupils/years",
          permanent: true,
        },
        {
          source: "/ai",
          destination: "https://labs.thenational.academy/",
          permanent: true,
        },
      ];

      const campaignRedirects = [
        {
          source: "/campaigns/curriculum-and-assessment-review",
          destination: "/curriculum-change-explained/guidance",
          permanent: true,
        },
        // Keep Insights pages hidden until launch, while allowing draft previews.
        {
          source: "/curriculum-change-explained/:path((?!guidance(?:/|$)).*)?",
          destination: "/curriculum-change-explained/guidance",
          permanent: false,
          has: [
            {
              type: "host" as const,
              value: String.raw`www\.thenational\.academy`,
            },
          ],
          missing: [{ type: "cookie" as const, key: "__prerender_bypass" }],
        },
      ];

      const aboutUsRedirects = [
        {
          source: "/about-us/leadership",
          destination: "/about-us/meet-the-team",
          permanent: true,
        },
        {
          source: "/about-us/board",
          destination: "/about-us/meet-the-team",
          permanent: true,
        },
        {
          source: "/about-us/partners",
          destination: "/about-us/oaks-curricula",
          permanent: true,
        },
        {
          source: "/about-us/work-with-us",
          destination: "/about-us/get-involved",
          permanent: true,
        },
      ];

      const eyfsRedirects = [
        {
          source: "/teachers/key-stages/early-years-foundation-stage/subjects",
          destination: "/teachers/eyfs/maths",
          permanent: true,
        },
        {
          source:
            "/teachers/programmes/:subjectSlug-foundation-early-years-foundation-stage-l/units/:path*",
          destination: "/teachers/eyfs/:subjectSlug",
          permanent: true,
        },
      ];

      const integratedJourneyRedirects = [
        {
          source: "/teachers/curriculum",
          destination: "/about-us/oaks-curricula",
          permanent: true,
        },
        {
          source: "/teachers/curriculum/:subjectPhaseSlug/units/:unitSlug",
          destination:
            "/teachers/programmes/:subjectPhaseSlug/units/:unitSlug/lessons",
          permanent: true,
        },
        {
          source: "/teachers/curriculum/:subjectPhaseSlug/units",
          destination: "/teachers/programmes/:subjectPhaseSlug/units",
          permanent: true,
        },

        {
          source: "/teachers/curriculum/:subjectPhaseSlug/overview",
          destination:
            "/teachers/programmes/:subjectPhaseSlug/curriculum-explainer",
          permanent: true,
        },
        {
          source: "/teachers/curriculum/:subjectPhaseSlug/downloads",
          destination: "/teachers/programmes/:subjectPhaseSlug/download",
          permanent: true,
        },
        {
          source: "/teachers/key-stages/:keyStageSlug/subjects/:path*",
          destination: "/",
          permanent: true,
        },
      ];

      const mcpRedirects = [
        {
          source: "/mcp",
          destination: "/ai-plugin",
          permanent: true,
        },
      ];

      return Promise.resolve([
        ...pupilsRedirects,
        ...campaignRedirects,
        ...aboutUsRedirects,
        ...eyfsRedirects,
        ...integratedJourneyRedirects,
        ...mcpRedirects,
      ]);
    },
    rewrites() {
      // Serve the RFC 9727 API catalog from /.well-known/ — the App Router does
      // not route folders that start with a dot, so the handler lives under /api.
      const wellKnownRewrites = [
        {
          source: "/.well-known/api-catalog",
          destination: "/api/well-known/api-catalog",
        },
        // Both the ARD path and its predecessor: deployed consumers still use
        // the older one, so removing either loses reach. docs/agent-discovery.md.
        {
          source: "/.well-known/ard.json",
          destination: "/api/well-known/ard",
        },
        {
          source: "/.well-known/ai-catalog.json",
          destination: "/api/well-known/ard",
        },
      ];
      // Reverse proxy posthog in development to avoid localhost CORS issues in Chrome https://posthog.com/docs/advanced/proxy/nextjs
      const developmentRewrites =
        releaseStage === "development"
          ? [
              {
                source: "/ingest/static/:path*",
                destination: "https://eu-assets.i.posthog.com/static/:path*",
              },
              {
                source: "/ingest/:path*",
                destination: "https://eu.i.posthog.com/:path*",
              },
              {
                source: "/ingest/decide",
                destination: "https://eu.i.posthog.com/decide",
              },
            ]
          : [];
      return Promise.resolve([...wellKnownRewrites, ...developmentRewrites]);
    },
    // Required for the posthog reverse proxy, but interferes with static URL redirections so we don't want this applied on production
    skipTrailingSlashRedirect: releaseStage === "development",
  };

  // Stick the deployment URL in an env so the site map generation can use it.
  // The sitemap plugin uses @next.env
  // https://github.com/iamvishnusankar/next-sitemap/blob/v3.1.18/packages/next-sitemap/bin/next-sitemap.mjs#L2
  // https://github.com/vercel/next.js/blob/v12.2.5/packages/next-env/index.ts#L100
  try {
    let baseUrl = process.env.NEXT_PUBLIC_CLIENT_APP_BASE_URL;
    if (!baseUrl) {
      throw new TypeError(
        `Could not determine NEXT_PUBLIC_CLIENT_APP_BASE_URL for sitemap generation.`,
      );
    }
    // Not all services prepend the protocol.
    if (!baseUrl.startsWith("http")) {
      baseUrl = `https://${baseUrl}`;
    }

    const baseUrlEnv = `SITEMAP_BASE_URL=${baseUrl}`;

    // Write the value out to the env file.
    const envFileName = ".env.local";
    // Make sure the file exists
    appendFileSync(envFileName, "");
    // Read current values.
    const currentEnv = readFileSync(envFileName, { encoding: "utf-8" });
    let newEnv;
    const sitemapUrlRegex = /^SITEMAP_BASE_URL=.*$/m;
    if (sitemapUrlRegex.test(currentEnv)) {
      // Replace existing value.
      newEnv = currentEnv.replace(sitemapUrlRegex, baseUrlEnv);
    } else {
      // Add new value.
      newEnv = `${currentEnv}\n${baseUrlEnv}`;
    }
    // Write new values.
    writeFileSync(envFileName, newEnv);
    console.log(`Wrote "${baseUrlEnv}" to .env file for sitemap generation.`);

    // Also set on the config and process env. Writing .env.local alone is too late
    // for the current build: Next loads env files before next.config runs. App
    // Router sitemaps prerender during `next build` and need SITEMAP_BASE_URL then.
    process.env.SITEMAP_BASE_URL = baseUrl;
  } catch (err) {
    console.error("Could not write SITEMAP_BASE_URL to env file", err);

    throw err;
  }

  return nextConfig;
};

// Sourcemaps are only uploaded for production releases. Sentry uploads them
// itself after `next build` (via `compiler.runAfterProductionCompile`).
const isProductionRelease =
  getReleaseStage(
    process.env.OVERRIDE_RELEASE_STAGE ||
      process.env.VERCEL_ENV ||
      // Netlify
      process.env.CONTEXT,
  ) === RELEASE_STAGE_PRODUCTION;
const uploadSentrySourcemaps =
  isProductionRelease && process.env.DISABLE_SOURCE_MAPS !== "true";

const sentryBuildOptions: SentryBuildOptions = {
  org: process.env.NEXT_PUBLIC_SENTRY_ORGANISATION_IDENTIFIER,
  project: process.env.NEXT_PUBLIC_SENTRY_PROJECT_IDENTIFIER,

  // Tunnel requests to Sentry through our own server
  tunnelRoute: "/monitoring",

  sourcemaps: {
    disable: !uploadSentrySourcemaps,
  },
  ...(uploadSentrySourcemaps && {
    release: { name: getAppVersion(true) },
  }),
};

// Wrap the resolved config rather than `module.exports`: under Next's TS config
// loading, `module.exports` is the exports object, whose `default` getter is not
// initialised yet when this module is first evaluated.
export default async function getNextConfig(
  phase: string,
): Promise<NextConfig> {
  const nextConfig = await createNextConfig(phase);

  return process.env.NEXT_PUBLIC_SENTRY_ENABLED === "true"
    ? withSentryConfig(nextConfig, sentryBuildOptions)
    : nextConfig;
}
