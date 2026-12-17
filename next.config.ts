import { readFileSync, writeFileSync, appendFileSync } from "node:fs";
import { join } from "node:path";

import { withSentryConfig } from "@sentry/nextjs";
import { sentryWebpackPlugin } from "@sentry/webpack-plugin";
import buildWithBundleAnalyzer from "@next/bundle-analyzer";
import StatoscopeWebpackPlugin from "@statoscope/webpack-plugin";
import CopyPlugin from "copy-webpack-plugin";
import type { NextConfig } from "next";
import { PHASE_TEST, PHASE_PRODUCTION_BUILD } from "next/constants.js";
import type { WebpackConfigContext } from "next/dist/server/config-shared";
import {
  BugsnagBuildReporterPlugin,
  BugsnagSourceMapUploaderPlugin,
} from "webpack-bugsnag-plugins";
import type {
  RuleSetRule,
  Configuration as WebpackConfig,
  WebpackPluginInstance,
} from "webpack";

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

const withBundleAnalyzer = buildWithBundleAnalyzer({
  enabled: process.env.ANALYSE_BUNDLE === "on",
});

// https://nextjs.org/docs/api-reference/next.config.js/introduction
const createNextConfig = async (phase: string): Promise<NextConfig> => {
  let oakConfig: OakConfig;

  let releaseStage;
  let appVersion;
  let isProductionBuild = false;
  const isNextjsProductionBuildPhase = phase === PHASE_PRODUCTION_BUILD;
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
     * Turbopack equivalents of the webpack hook below. Currently covers dev only:
     * production builds still run with `--webpack` (sourcemap uploads, bundle
     * analysis). Keep the SVGR options in step with the webpack rule.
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

    webpack: function getWebpackConfig(
      config: WebpackConfig,
      { dev, defaultLoaders, isServer }: WebpackConfigContext,
    ) {
      /**
       * Enable inlining of SVGs as components
       * @see https://react-svgr.com/docs/next/
       */
      // Grab the existing rule that handles SVG imports
      const fileLoaderRule = config.module?.rules?.find((rule) => {
        if (!rule) {
          return false;
        }
        const test = (rule as RuleSetRule)?.test;
        if (test instanceof RegExp) {
          return test.test(".svg");
        }
        return false;
      });
      if (!fileLoaderRule) {
        console.error("rules", config.module?.rules);
        throw new Error("Could not find file loader rule");
      }
      config.module?.rules?.push(
        // Reapply the existing rule, but only for svg imports ending in ?url
        {
          ...(fileLoaderRule as RuleSetRule),
          test: /\.svg$/i,
          resourceQuery: /url/, // *.svg?url
        },
        // Convert all other *.svg imports to React components
        {
          test: /\.svg$/i,
          issuer: /\.[jt]sx?$/,
          resourceQuery: { not: /url/ }, // exclude if *.svg?url
          use: [
            defaultLoaders.babel,
            {
              loader: "@svgr/webpack",
              options: {
                babel: false,
                svgoConfig: {
                  plugins: [
                    {
                      name: "cleanupIds",
                      params: {
                        active: false,
                      },
                    },
                    {
                      name: "prefixIds",
                      params: {
                        prefixIds: false,
                      },
                    },
                  ],
                },
              },
            },
          ],
        },
      );
      // Modify the file loader rule to ignore *.svg, since we have it handled now.
      (fileLoaderRule as RuleSetRule).exclude = /\.svg$/i;

      if (!dev && !isServer) {
        config.plugins?.push(
          new StatoscopeWebpackPlugin({
            saveReportTo: "./reports/report-[name]-[hash].html",
            saveStatsTo: "./reports/stats-[name]-[hash].json",
            open: false,
            statsOptions: {
              all: true,
              source: true,
            },
          }),
        );
      }

      config.plugins?.push(
        new CopyPlugin({
          patterns: [
            {
              from: join(__dirname, "node_modules/mathjax/es5"),
              to: join(__dirname, "public/mathjax"),
            },
          ],
        }),
      );

      // Production and preview builds
      if (!dev && !isTestBuild && !disableSourceMaps) {
        // Add source maps.
        config.devtool = "source-map";
        console.log("Building source-maps");
      }
      // Production builds only.
      if (
        !dev &&
        isProductionBuild &&
        isNextjsProductionBuildPhase &&
        !disableSourceMaps
      ) {
        // Tell Bugsnag about the build.
        const bugsnagBuildInfo = {
          apiKey: oakConfig.bugsnag.apiKey,
          appVersion,
          releaseStage,
        };
        const bugsnagBuildReporterPlugin = new BugsnagBuildReporterPlugin(
          bugsnagBuildInfo,
          {
            logLevel: "error",
          },
          // Blarg, Bugsnag.
        ) as unknown as WebpackPluginInstance;
        config.plugins?.push(bugsnagBuildReporterPlugin);

        // Upload production sourcemaps
        const bugsnagSourcemapInfo = {
          apiKey: oakConfig.bugsnag.apiKey,
          appVersion,
          publicPath: "https://*/_next/",
          overwrite: true,
        };

        if (process.env.NEXT_PUBLIC_SENTRY_ENABLED === "true") {
          // Upload production sourcemaps to Sentry
          config.plugins?.push(
            sentryWebpackPlugin({
              authToken: process.env.SENTRY_AUTH_TOKEN,
              org: oakConfig.sentry.organisationIdentifier,
              project: oakConfig.sentry.projectIdentifier,
              release: {
                name: appVersion,
              },
              reactComponentAnnotation: {
                enabled: true,
              },
            }) as unknown as WebpackPluginInstance,
          );
        } else {
          const bugsnagSourcemapUploaderPlugin =
            new BugsnagSourceMapUploaderPlugin(
              bugsnagSourcemapInfo,
            ) as unknown as WebpackPluginInstance;
          config.plugins?.push(bugsnagSourcemapUploaderPlugin);
        }
      }

      return config;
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
    // Make sure production source maps exist for e.g. Bugsnag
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

  return withBundleAnalyzer(nextConfig);
};

if (process.env.NEXT_PUBLIC_SENTRY_ENABLED === "true") {
  module.exports = withSentryConfig(module.exports, {
    org: process.env.NEXT_PUBLIC_SENTRY_ORGANISATION_IDENTIFIER,
    project: process.env.NEXT_PUBLIC_SENTRY_PROJECT_IDENTIFIER,

    // Tunnel requests to Sentry through our own server
    tunnelRoute: "/monitoring",

    // Disable sourcemaps as they're handled manually by webpack above
    sourcemaps: {
      disable: true,
    },

    // Automatically tree-shake Sentry logger statements to reduce bundle size
    disableLogger: true,
  });
}

export default createNextConfig;
