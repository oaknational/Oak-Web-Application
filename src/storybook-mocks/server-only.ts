/**
 * Stand-in for server-only modules (CMS client, curriculum API, ISR, getPageProps,
 * PostHog server feature flags / A/B tests, Google Cloud Storage)
 * that pages-router pages import for getStaticProps / getServerSideProps.
 *
 * Stories render the page component with fixture props, so these are never
 * called. If called, it throws so the story fails instead of hitting
 * a real API. Aliased in .storybook/main.ts.
 */
const handler: ProxyHandler<object> = {
  get(_target, prop) {
    if (prop === "__esModule") return true;
    if (prop === "then") return undefined;
    return new Proxy(() => {}, {
      ...handler,
      apply() {
        throw new Error(
          `[storybook] Server-only module called (${String(prop)}). ` +
            "Pass fixture props to the story instead.",
        );
      },
    });
  },
};

const serverOnlyStub: any = new Proxy({}, handler); // eslint-disable-line @typescript-eslint/no-explicit-any

export default serverOnlyStub;

export const decorateWithIsr = serverOnlyStub.decorateWithIsr;
export const getFallbackBlockingConfig =
  serverOnlyStub.getFallbackBlockingConfig;
export const getServerSideSitemapFields =
  serverOnlyStub.getServerSideSitemapFields;
// node-lib/posthog/getFeatureFlag (uses Node-only posthog-node)
export const getFeatureFlag = serverOnlyStub.getFeatureFlag;
// node-lib/cms/ab-testing (uses posthog-node)
export const getABTestedLandingPage = serverOnlyStub.getABTestedLandingPage;
// utils/gCloudStorage (uses @google-cloud/storage)
export const getFileFromBucket = serverOnlyStub.getFileFromBucket;
export const shouldSkipInitialBuild = false;
