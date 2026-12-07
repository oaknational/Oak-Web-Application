import { notFound } from "next/navigation";

import { constructSearchQuery } from "./constructSearchQuery";

import curriculumApi2023 from "@/node-lib/curriculum-api-2023";
import { AppPageProps } from "@/hocs/withPageErrorHandling";
import { fetchResultsWithCache } from "@/context/Search/search-api/2023/fetchResults";
import {
  RequestStatus,
  SearchHit,
  SearchQuery,
  searchPageParamsSchema,
} from "@/context/Search/search.types";
import { getSearchFilters } from "@/context/Search/getSearchFilters";
import errorReporter from "@/common-lib/error-reporter";
import OakError from "@/errors/OakError";

const reportError = errorReporter("search-page::app");

export const fetchSearchResults = async (query: SearchQuery) => {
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

  return { status, results, timeTaken };
};

export const getSearchPageData = async (
  searchParams: Awaited<AppPageProps["searchParams"]>,
) => {
  const curriculumData = await curriculumApi2023.searchPage();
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

  const { status, results, timeTaken } = await fetchSearchResults(query);

  const searchFilters = getSearchFilters({
    allKeyStages: curriculumData.keyStages,
    allYearGroups: curriculumData.yearGroups,
    allSubjects: curriculumData.subjects,
    allContentTypes: curriculumData.contentTypes,
    allExamBoards: curriculumData.examBoards,
    query,
  });

  return { curriculumData, query, status, results, timeTaken, searchFilters };
};
