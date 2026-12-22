import { Meta, StoryObj } from "@storybook/nextjs";
import { expect, userEvent, within } from "storybook/test";

import SearchView from "./SearchView";

import { searchViewProps } from "@/fixtures/teachers/search/search";
import {
  coreLayoutPageDecorators,
  appRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const meta = {
  component: SearchView,
  title: "Full Pages/Teacher search",
  decorators: [...coreLayoutPageDecorators],
  parameters: {
    ...appRouterParameters,
    nextjs: {
      appDirectory: true,
      navigation: {
        pathname: "/teachers/search",
        query: { term: "equate", keyStages: "ks4" },
      },
    },
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof SearchView>;

export default meta;

type Story = StoryObj<typeof meta>;

export const SearchResults: Story = {
  args: searchViewProps,
};

export const SearchWithFilter: Story = {
  args: searchViewProps,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const cardName = /^Select exam board for Chemistry: Electrolysis/;
    // SearchResultsItem re-mounts its card when hover state changes, so hover
    // first, then click the re-mounted card (as a real pointer would).
    await userEvent.hover(canvas.getByRole("button", { name: cardName }));
    await userEvent.click(canvas.getByRole("button", { name: cardName }));
    await expect(
      await canvas.findByRole("link", { name: "AQA Higher" }),
    ).toBeVisible();
  },
};
