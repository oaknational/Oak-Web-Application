/**
 * Provides a mapping between 3rd party services and the policy
 * needed to grant consent for it.
 */
export const ServicePolicyMap = {
  POSTHOG: "statistics",
  GLEAP: "statistics",
  BUGSNAG: "statistics",
  SENTRY: "statistics",
  HUBSPOT: "statistics",
  // Not a 3rd party service: first-party local storage of the last unit/lesson
  // a signed-in teacher viewed. Gated on statistics consent to be safe.
  LAST_VISITED: "statistics",
} as const;
