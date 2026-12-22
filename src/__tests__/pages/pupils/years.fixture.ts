import type { ComponentProps } from "react";

import type YearListingPage from "@/pages/pupils/years";
import { topNavFixture } from "@/node-lib/curriculum-api-2023/fixtures/topNav.fixture";

export const pupilYearsPageFixture: ComponentProps<typeof YearListingPage> = {
  topNav: topNavFixture,
};
