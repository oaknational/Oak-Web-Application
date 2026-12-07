import React from "react";
import { Metadata } from "next";

import SearchView from "../SearchView";
import {
  fetchSearchResults,
  getSearchPageData,
} from "../helpers/getSearchPageData";
import {
  getAvailableFilterSlugs,
  pruneSearchFilters,
} from "../helpers/getAvailableFilters";

import { TeacherBrowseAnalyticsStoreProvider } from "@/context/TeacherBrowseAnalytics/TeacherBrowseAnalyticsProvider";
import { AppPageProps } from "@/hocs/withPageErrorHandling";

export const metadata: Metadata = {
  title: "Search (filtered filters prototype)",
  robots: { index: false, follow: false },
};

// Prototype: search that only shows filter options matching the search term
async function FilteredFiltersSearchPage(props: Readonly<AppPageProps>) {
  const { curriculumData, query, status, results, timeTaken, searchFilters } =
    await getSearchPageData(await props.searchParams);

  let visibleSearchFilters = searchFilters;

  if (status === "success") {
    // Fetch with the search term only, so the available options depend on
    // the term and not on any other selected filters.
    const facetSource = await fetchSearchResults({ term: query.term });
    if (facetSource.status === "success") {
      visibleSearchFilters = pruneSearchFilters(
        searchFilters,
        getAvailableFilterSlugs(facetSource.results),
      );
    }
  }

  return (
    <TeacherBrowseAnalyticsStoreProvider
      programmeState={null}
      accessLevel={"search"}
    >
      <SearchView
        allKeyStages={curriculumData.keyStages}
        results={results}
        query={query}
        status={status}
        searchFilters={visibleSearchFilters}
        timeTaken={timeTaken}
      />
    </TeacherBrowseAnalyticsStoreProvider>
  );
}

export default FilteredFiltersSearchPage;
