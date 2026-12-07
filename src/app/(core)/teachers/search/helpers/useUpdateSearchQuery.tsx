import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { resolveOakHref } from "@/common-lib/urls";
import { SearchFilterKey, SearchQuery } from "@/context/Search/search.types";

const SEARCH_PATH = resolveOakHref({ page: "search" });

export const useUpdateSearchQuery = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // Keep users on search sub-routes (e.g. prototype variants) when updating the query
  const searchBasePath = pathname?.startsWith(SEARCH_PATH)
    ? pathname
    : SEARCH_PATH;
  const toSearchRoute = (href: string) =>
    href.replace(SEARCH_PATH, searchBasePath);

  const updateSearchTerm = ({ searchTerm }: { searchTerm: string }) => {
    const params = new URLSearchParams(searchParams ?? undefined);
    params.delete("page"); // reset pagination param when term changes
    const newQuery = { ...Object.fromEntries(params), term: searchTerm };
    const url = resolveOakHref({
      page: "search",
      query: newQuery,
    });
    router.push(toSearchRoute(url), { scroll: false });
  };

  const updateSearchFilters = ({
    filterSlug,
    filterType,
  }: {
    filterSlug: string;
    filterType: SearchFilterKey;
  }) => {
    if (!searchParams) {
      return;
    }
    const currentValues = searchParams?.get(filterType)?.split(",") || [];
    const active = currentValues.includes(filterSlug);
    const partialSearchQuery: Partial<SearchQuery> = {
      [filterType]: active
        ? currentValues.filter((filterItem) => filterItem !== filterSlug)
        : [...currentValues, filterSlug].toSorted((a, b) => a.localeCompare(b)),
    };

    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("page");

    const url = resolveOakHref({
      page: "search",
      query: { ...Object.fromEntries(nextParams), ...partialSearchQuery },
    });
    router.push(toSearchRoute(url), { scroll: false });
  };

  return { updateSearchTerm, updateSearchFilters };
};
