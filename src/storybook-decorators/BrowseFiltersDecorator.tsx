import { StoryFn, StoryContext } from "@storybook/react";
import { useState } from "react";

import {
  BrowseFiltersStoreContext,
  createBrowseFiltersStore,
} from "@/context/BrowseFilters";
import { BrowseFilters } from "@/context/BrowseFilters/types";

const defaultFilter: BrowseFilters = {
  childSubjects: [],
  subjectCategories: [],
  tiers: [],
  years: [],
  threads: [],
  pathways: [],
  keystages: [],
};

export default function BrowseFiltersDecorator(
  Story: StoryFn,
  context: StoryContext,
) {
  const { filters } = context.parameters.browseFilters ?? defaultFilter;
  const [store] = useState(() =>
    createBrowseFiltersStore({
      defaultFilter,
      initialFilter: { ...filters },
    }),
  );

  return (
    <BrowseFiltersStoreContext.Provider value={store}>
      <Story />
    </BrowseFiltersStoreContext.Provider>
  );
}
