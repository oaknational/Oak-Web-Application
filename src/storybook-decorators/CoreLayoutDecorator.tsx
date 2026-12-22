import { StoryFn } from "@storybook/react";

import LayoutSiteFooter from "@/components/AppComponents/LayoutSiteFooter";
import TopNav from "@/components/AppComponents/TopNav/TopNav";
import { topNavFixture } from "@/node-lib/curriculum-api-2023/fixtures/topNav.fixture";

/**
 * Client-side stand-in for src/app/(core)/layout.tsx: the site header,
 *
 * Needs the providers from `fullPageDecorators`
 */
export default function CoreLayoutDecorator(Story: StoryFn) {
  const { teachers, pupils } = topNavFixture;

  return (
    <>
      <TopNav teachers={teachers} pupils={pupils} />
      <main id="main">
        <Story />
      </main>
      <LayoutSiteFooter />
    </>
  );
}
