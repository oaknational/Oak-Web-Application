import type { Meta, StoryObj } from "@storybook/nextjs";

import { accessibilityStatementFixture } from "./[policyPageSlug].fixture";

import Policies from "@/pages/legal/[policyPageSlug]";
import {
  fullPageDecorators,
  pagesRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const meta = {
  component: Policies,
  title: "Full Pages/Legal/Policy page",
  decorators: fullPageDecorators,
  parameters: {
    ...pagesRouterParameters,
    nextjs: {
      appDirectory: false,
      router: {
        pathname: "/legal/[policyPageSlug]",
        asPath: "/legal/accessibility-statement",
        query: { policyPageSlug: "accessibility-statement" },
      },
    },
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof Policies>;

export default meta;

type Story = StoryObj<typeof meta>;

export const AccessibilityStatement: Story = {
  args: accessibilityStatementFixture,
};
