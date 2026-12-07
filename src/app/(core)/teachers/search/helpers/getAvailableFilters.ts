import {
  GetSearchFiltersReturnType,
  SearchHit,
  SearchQuery,
} from "@/context/Search/search.types";

const facetKeys = [
  "subjects",
  "keyStages",
  "yearGroups",
  "examBoards",
] as const;
type FacetKey = (typeof facetKeys)[number];

export type AvailableFilterSlugs = Record<FacetKey, Set<string>>;

const isString = (value: string | null | undefined): value is string =>
  Boolean(value);

const getHitFacetValues = (hit: SearchHit, facet: FacetKey): string[] => {
  const { _source: source } = hit;
  const pathways = source.pathways;
  switch (facet) {
    case "subjects":
      return [source.subject_slug, ...pathways.map((p) => p.subject_slug)];
    case "keyStages":
      return [source.key_stage_slug, ...pathways.map((p) => p.key_stage_slug)];
    case "yearGroups":
      return [source.year_slug, ...pathways.map((p) => p.year_slug)].filter(
        isString,
      );
    case "examBoards":
      return pathways.map((p) => p.exam_board_slug).filter(isString);
  }
};

const hitMatchesFacet = (
  hit: SearchHit,
  facet: FacetKey,
  selected: string[] | undefined,
) =>
  !selected?.length ||
  getHitFacetValues(hit, facet).some((value) => selected.includes(value));

/**
 * For each filter category, returns the slugs that would still yield results.
 * Each category ignores its own selections so users can still multi-select
 * within it (e.g. ticking Maths doesn't hide English).
 */
export const getAvailableFilterSlugs = (
  hits: SearchHit[],
  query: SearchQuery,
): AvailableFilterSlugs => {
  const entries = facetKeys.map((facet) => {
    const slugs = new Set<string>();
    hits
      .filter((hit) =>
        facetKeys.every(
          (other) =>
            other === facet || hitMatchesFacet(hit, other, query[other]),
        ),
      )
      .forEach((hit) =>
        getHitFacetValues(hit, facet).forEach((slug) => slugs.add(slug)),
      );
    return [facet, slugs] as const;
  });

  return Object.fromEntries(entries) as AvailableFilterSlugs;
};

const keepAvailable = <T extends { slug: string; checked: boolean }>(
  filters: T[],
  available: Set<string>,
) => filters.filter((filter) => filter.checked || available.has(filter.slug));

export const pruneSearchFilters = (
  searchFilters: GetSearchFiltersReturnType,
  available: AvailableFilterSlugs,
): GetSearchFiltersReturnType => ({
  ...searchFilters,
  subjectFilters: keepAvailable(
    searchFilters.subjectFilters,
    available.subjects,
  ),
  keyStageFilters: keepAvailable(
    searchFilters.keyStageFilters,
    available.keyStages,
  ),
  yearGroupFilters: keepAvailable(
    searchFilters.yearGroupFilters,
    available.yearGroups,
  ),
  examBoardFilters: keepAvailable(
    searchFilters.examBoardFilters,
    available.examBoards,
  ),
});
