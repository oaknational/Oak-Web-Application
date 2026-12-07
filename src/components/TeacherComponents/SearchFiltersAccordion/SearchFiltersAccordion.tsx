import { FC } from "react";
import {
  OakBasicAccordion,
  OakBox,
  OakCheckBox,
  OakFlex,
  OakSpan,
} from "@oaknational/oak-components";

import { SearchFiltersProps } from "@/components/TeacherComponents/SearchFilters/SearchFilters";
import { SearchFilterKey } from "@/context/Search/search.types";
import { FilterTypeValueType } from "@/browser-lib/avo/Avo";
import { toSentenceCase } from "@/node-lib/curriculum-api-2023/helpers";
import { useUpdateSearchQuery } from "@/app/(core)/teachers/search/helpers/useUpdateSearchQuery";

type FilterOption = { slug: string; title: string; checked: boolean };

type Section = {
  title: string;
  filterKey: SearchFilterKey;
  filterType: FilterTypeValueType;
  filters: FilterOption[];
};

/**
 * Prototype: search filters grouped into collapsible accordion sections.
 * Sections start collapsed unless they contain an active filter.
 */
const SearchFiltersAccordion: FC<SearchFiltersProps> = ({
  subjectFilters,
  keyStageFilters,
  yearGroupFilters,
  examBoardFilters,
  isMobileFilter,
  trackSearchModified,
}) => {
  const { updateSearchFilters } = useUpdateSearchQuery();

  const sections: Section[] = [
    {
      title: "Subjects",
      filterKey: "subjects",
      filterType: "Subject filter",
      filters: subjectFilters,
    },
    {
      title: "Key stages",
      filterKey: "keyStages",
      filterType: "Key stage filter",
      filters: keyStageFilters.map((ks) => ({
        ...ks,
        title: toSentenceCase(ks.title),
      })),
    },
    {
      title: "Years",
      filterKey: "yearGroups",
      filterType: "Year filter",
      filters: yearGroupFilters,
    },
    {
      title: "Exam boards",
      filterKey: "examBoards",
      filterType: "Exam board filter",
      filters: examBoardFilters,
    },
  ];

  return (
    <OakFlex
      $flexDirection="column"
      $gap="spacing-16"
      data-testid="search-filters"
    >
      {sections.map(({ title, filterKey, filterType, filters }) => {
        const idPrefix = `search-filters-accordion-${filterKey}`;
        const activeCount = filters.filter((f) => f.checked).length;
        return (
          <OakBox
            key={filterKey}
            $ba="border-solid-s"
            $borderColor="border-neutral-lighter"
            $borderRadius="border-radius-m"
            $ph="spacing-20"
            $pv="spacing-8"
          >
            <OakBasicAccordion
              id={`${idPrefix}:mobile:${isMobileFilter}`}
              initialOpen={activeCount > 0}
              header={
                <OakSpan $font="heading-7">
                  {title}
                  {activeCount > 0 ? ` (${activeCount})` : ""}
                </OakSpan>
              }
            >
              <OakFlex
                role="group"
                aria-label={`${title} filters`}
                $flexDirection="column"
                $gap="spacing-12"
                $pv="spacing-12"
              >
                {filters.map((filter) => (
                  <OakCheckBox
                    key={`${idPrefix}-${filter.slug}`}
                    id={`${idPrefix}-${filter.slug}:mobile:${isMobileFilter}`}
                    name={`${filterKey}Filters`}
                    value={filter.slug}
                    displayValue={filter.title}
                    aria-label={`${filter.title} filter`}
                    checked={filter.checked}
                    onChange={() => {
                      trackSearchModified({
                        checked: filter.checked,
                        filterType,
                        filterValue: filter.title,
                        searchFilterMatchType: "default",
                      });
                      updateSearchFilters({
                        filterSlug: filter.slug,
                        filterType: filterKey,
                      });
                    }}
                  />
                ))}
              </OakFlex>
            </OakBasicAccordion>
          </OakBox>
        );
      })}
    </OakFlex>
  );
};

export default SearchFiltersAccordion;
