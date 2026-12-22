import { Meta, StoryObj } from "@storybook/nextjs";

import { McpView } from "./McpView";

import {
  coreLayoutPageDecorators,
  appRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const meta = {
  component: McpView,
  title: "Full Pages/AI plugin (MCP)",
  decorators: [...coreLayoutPageDecorators],
  parameters: {
    ...appRouterParameters,
    nextjs: {
      appDirectory: true,
      navigation: { pathname: "/ai-plugin" },
    },
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof McpView>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
