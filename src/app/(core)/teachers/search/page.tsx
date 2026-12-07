import React from "react";
import { Metadata } from "next";

import SearchView from "./SearchView";
import { getSearchPageData } from "./helpers/getSearchPageData";

import { TeacherBrowseAnalyticsStoreProvider } from "@/context/TeacherBrowseAnalytics/TeacherBrowseAnalyticsProvider";
import { AppPageProps } from "@/hocs/withPageErrorHandling";

export const metadata: Metadata = {
  title: "Search for Free Teaching Resources",
  description: "Search for Free Teaching Resources",
  robots: {
    index: false,
    follow: true,
  },
};

async function SearchPage(props: Readonly<AppPageProps>) {
  const { curriculumData, query, status, results, timeTaken, searchFilters } =
    await getSearchPageData(await props.searchParams);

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
        searchFilters={searchFilters}
        timeTaken={timeTaken}
      />
    </TeacherBrowseAnalyticsStoreProvider>
  );
}

export default SearchPage;
