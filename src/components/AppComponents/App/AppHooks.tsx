"use client";

import { watchModals } from "@react-aria/aria-modal-polyfill";
import { useOakConsent } from "@oaknational/oak-consent-client";
import { usePathname } from "next/navigation";

import useAxe from "@/browser-lib/axe/useAxe";
import useBugsnag from "@/browser-lib/bugsnag/useBugsnag";
import useGleap from "@/browser-lib/gleap";
import useSentry from "@/browser-lib/sentry/useSentry";
import isBrowser from "@/utils/isBrowser";
import useAnalytics from "@/context/Analytics/useAnalytics";
import removeDecommissionedKeys from "@/config/removeDecommissionedKeys";
import getBrowserConfig from "@/browser-lib/getBrowserConfig";
import { ServicePolicyMap } from "@/browser-lib/cookie-consent/ServicePolicyMap";
import { useCheckUserMetadata } from "@/hooks/useCheckUserMetadata";
import { usePostHogAlias } from "@/hooks/usePostHogAlias";
import { useTrackSessionActivity } from "@/components/TeacherComponents/LastVisited/useTrackSessionActivity";

/**
 * Anything code that should run once in the browser should be placed here
 */
if (isBrowser) {
  watchModals();
  removeDecommissionedKeys();
}

/**
 * These hooks will generally be used to initialise listeners etc
 * when the app first loads.
 */
const useAppHooks = () => {
  const { getConsent } = useOakConsent();
  const { posthogDistinctId } = useAnalytics();
  const pathname = usePathname();

  useSentry({
    enabled: getConsent(ServicePolicyMap.SENTRY) === "granted",
    userId: posthogDistinctId,
  });

  useBugsnag({
    enabled:
      getBrowserConfig("bugsnagEnabled") === "true" &&
      getConsent(ServicePolicyMap.BUGSNAG) === "granted",
    userId: posthogDistinctId,
  });

  useGleap({
    enabled:
      getConsent(ServicePolicyMap.GLEAP) === "granted" &&
      !pathname?.startsWith("/pupils") && // Disable Gleap for pupils
      !pathname?.startsWith("/videos"), // Disable Gleap for standalone video pages
  });
  useAxe({ enabled: getBrowserConfig("axeA11yLogging") === "on" });
  useCheckUserMetadata();
  usePostHogAlias();
  useTrackSessionActivity();
};

const AppHooks = () => {
  useAppHooks();

  return null;
};
export default AppHooks;
