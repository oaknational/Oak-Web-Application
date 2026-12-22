import { Meta, StoryObj } from "@storybook/nextjs";

import type { TabSlug } from "../tabSchema";

import { ProgrammeView, type ProgrammePageProps } from "./ProgrammeView";

import {
  artPrimaryProps,
  mathsSecondaryProps,
  pePrimaryProps,
  historyPrimaryProps,
} from "@/fixtures/teachers/programme/programme";
import { getBrowseFilterState } from "@/context/BrowseFilters/utils/getBrowseFilterState";
import BrowseFiltersDecorator from "@/storybook-decorators/BrowseFiltersDecorator";
import ProgrammeNavigationDecorator from "@/storybook-decorators/ProgrammeNavigationDecorator";
import {
  coreLayoutPageDecorators,
  appRouterParameters,
  type FullPageParameters,
} from "@/storybook-decorators/FullPageProviders";

const meta = {
  component: ProgrammeView,
  title: "Full Pages/Programme Page",
  decorators: [
    ...coreLayoutPageDecorators,
    BrowseFiltersDecorator,
    ProgrammeNavigationDecorator,
  ],
  parameters: {
    ...appRouterParameters,
    nextjs: {
      appDirectory: true,
    },
  } satisfies FullPageParameters,
  tags: ["!autodocs"],
} satisfies Meta<typeof ProgrammeView>;

export default meta;

type Story = StoryObj<typeof ProgrammeView>;

const programmeStory = (
  props: ProgrammePageProps,
  {
    tab = "units",
    query = {},
  }: { tab?: TabSlug; query?: Record<string, string> } = {},
): Story => {
  const { resolvedFilter } = getBrowseFilterState({
    data: props.curriculumUnitsFormattedData,
    searchParams: query,
  });
  return {
    args: { ...props, tabSlug: tab },
    parameters: {
      browseFilters: { filters: resolvedFilter },
      nextjs: {
        appDirectory: true,
        navigation: {
          pathname: `/teachers/programmes/${props.subjectPhaseSlug}/${tab}`,
          query,
        },
      },
    } satisfies FullPageParameters,
  };
};

export const HistoryPrimary = programmeStory(historyPrimaryProps);

export const PEPrimary = programmeStory(pePrimaryProps);

export const ArtPrimaryKeyStageFilter = programmeStory(artPrimaryProps, {
  query: { keystages: "ks1" },
});

export const ArtPrimaryYearFilter = programmeStory(artPrimaryProps, {
  query: { years: "2" },
});

export const MathsSecondaryTiers = programmeStory(mathsSecondaryProps);

export const HistoryPrimaryExplainer = programmeStory(historyPrimaryProps, {
  tab: "curriculum-explainer",
});

export const HistoryPrimaryDownloads = programmeStory(historyPrimaryProps, {
  tab: "download",
});
