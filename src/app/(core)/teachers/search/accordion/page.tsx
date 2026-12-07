import React from "react";
import { Metadata } from "next";

import { getSearchPageData } from "../helpers/getSearchPageData";

import AccordionSearchView from "./AccordionSearchView";

import { TeacherBrowseAnalyticsStoreProvider } from "@/context/TeacherBrowseAnalytics/TeacherBrowseAnalyticsProvider";
import { AppPageProps } from "@/hocs/withPageErrorHandling";

export const metadata: Metadata = {
  title: "Search (accordion filters prototype)",
  robots: { index: false, follow: false },
};

// Prototype: search with filter categories collapsed into accordions
async function AccordionSearchPage(props: Readonly<AppPageProps>) {
  const { curriculumData, query, status, results, timeTaken, searchFilters } =
    await getSearchPageData(await props.searchParams);

  return (
    <TeacherBrowseAnalyticsStoreProvider
      programmeState={null}
      accessLevel={"search"}
    >
      <AccordionSearchView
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

export default AccordionSearchPage;
