"use client";
import { useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { useOakConsent } from "@oaknational/oak-consent-client";

import { clearLastVisited } from "./lastVisitedStorage";

import { ServicePolicyMap } from "@/browser-lib/cookie-consent/ServicePolicyMap";

/**
 * Returns the signed-in user's id when we're allowed to read/write their
 * last-visited record, otherwise null.
 *
 * Requires: a signed-in user AND granted statistics consent.
 * If consent has been explicitly denied, any stored record is removed.
 */
export function useLastVisitedUserId(): string | null {
  const { isLoaded, isSignedIn, user } = useUser();
  const consent = useOakConsent().getConsent(ServicePolicyMap.LAST_VISITED);

  useEffect(() => {
    if (consent === "denied") {
      clearLastVisited();
    }
  }, [consent]);

  if (!isLoaded || !isSignedIn || !user || consent !== "granted") {
    return null;
  }
  return user.id;
}
