import { cache } from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";

import { constructSearchQuery } from "./helpers/constructSearchQuery";
import SearchView from "./SearchView";

import { TeacherBrowseAnalyticsStoreProvider } from "@/context/TeacherBrowseAnalytics/TeacherBrowseAnalyticsProvider";
import {
  CURRICULUM_API_CACHE_TAG,
  curriculumApiWithCache,
} from "@/node-lib/cache";
import { AppPageProps } from "@/hocs/withPageErrorHandling";
import { fetchResultsWithCache } from "@/context/Search/search-api/2023/fetchResults";
import {
  RequestStatus,
  SearchHit,
  searchPageParamsSchema,
} from "@/context/Search/search.types";
import { getSearchFilters } from "@/context/Search/getSearchFilters";
import errorReporter from "@/common-lib/error-reporter";
import OakError from "@/errors/OakError";

// We are using search params so we can't enable instant navigation as-is.
export const instant = false;

export const metadata: Metadata = {
  title: "Search for Free Teaching Resources",
  description: "Search for Free Teaching Resources",
  robots: {
    index: false,
    follow: true,
  },
};

const reportError = errorReporter("search-page::app");

const getCachedSearchPage = cache(async () =>
  curriculumApiWithCache({
    queryKey: "searchPage",
    args: [],
    tags: ["search-page", CURRICULUM_API_CACHE_TAG],
  }),
);

async function SearchPage(props: Readonly<AppPageProps>) {
  const curriculumData = await getCachedSearchPage();
  const searchParams = await props.searchParams;
  const validatedSearchParams = searchPageParamsSchema.safeParse(searchParams);

  if (validatedSearchParams.error) {
    void reportError(
      new OakError({
        code: "search/unknown-filter-type",
        meta: { searchParams },
      }),
    );
    return notFound();
  }

  const query = constructSearchQuery({
    data: curriculumData,
    searchQuery: validatedSearchParams.data,
  });

  let status: RequestStatus = "not-asked";
  let results: SearchHit[] = [];
  let timeTaken = 0;

  if (query.term) {
    try {
      const res = await fetchResultsWithCache({
        ...query,
        term: query.term.toLocaleLowerCase(), // normalise search term for caching
      });
      results = res.hitList;
      timeTaken = res.took;
      status = "success";
    } catch (error) {
      status = "fail";
      void reportError(error);
    }
  }

  const searchFilters = getSearchFilters({
    allKeyStages: curriculumData.keyStages,
    allYearGroups: curriculumData.yearGroups,
    allSubjects: curriculumData.subjects,
    allContentTypes: curriculumData.contentTypes,
    allExamBoards: curriculumData.examBoards,
    query,
  });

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
