import type { StoryContext, StoryFn } from "@storybook/react";
import { MockOakConsentClient } from "@oaknational/oak-consent-client";

import CookieConsentProvider from "@/browser-lib/cookie-consent/CookieConsentProvider";

export default function CookieConsentDecorator(
  Story: StoryFn,
  context: StoryContext,
) {
  const requiresInteraction =
    context.parameters.cookieConsent?.requiresInteraction ?? true;

  return (
    <CookieConsentProvider
      client={
        new MockOakConsentClient({ requiresInteraction, policyConsents: [] })
      }
    >
      <Story />
    </CookieConsentProvider>
  );
}
