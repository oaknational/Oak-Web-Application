import { FC } from "react";
import {
  OakFlex,
  OakBox,
  OakCheckBox,
  OakHeading,
  OakBasicAccordion,
  OakFieldset,
  OakScreenReader,
} from "@oaknational/oak-components";

import {
  ExamBoard,
  GetSearchFiltersReturnType,
  SearchCheckBoxProps,
  SearchFilterKey,
  Subject,
  YearGroup,
} from "@/context/Search/search.types";
import { toSentenceCase } from "@/node-lib/curriculum-api-2023/helpers";
import { TrackSearchModifiedProps } from "@/app/(core)/teachers/search/helpers/index";
import { FilterTypeValueType } from "@/browser-lib/avo/Avo";
import { useUpdateSearchQuery } from "@/app/(core)/teachers/search/helpers/useUpdateSearchQuery";

type SearchFiltersProps = GetSearchFiltersReturnType & {
  isMobileFilter?: boolean;
  trackSearchModified: (props: TrackSearchModifiedProps) => void;
};

const DropdownFilterSection = ({
  filterKey,
  filterType,
  filters,
  trackSeachModified,
  isMobileFilter,
  updateSearchFilters,
  title,
}: {
  title: string;
  filterKey: SearchFilterKey;
  filters: ((ExamBoard | YearGroup | Subject) & SearchCheckBoxProps)[];
  trackSeachModified: (props: TrackSearchModifiedProps) => void;
  filterType: FilterTypeValueType;
  updateSearchFilters: (props: {
    filterSlug: string;
    filterType: SearchFilterKey;
  }) => void;
  isMobileFilter?: boolean;
}) => {
  return (
    <OakBasicAccordion
      id={`${filterKey}-filter-section:mobile:${isMobileFilter}`}
      header={
        <OakBox $ph="spacing-20">
          <OakHeading tag="h3" $font="heading-7">
            {title}
          </OakHeading>
        </OakBox>
      }
      $ba="border-solid-s"
      $borderRadius="border-radius-m2"
      $borderColor="border-neutral-lighter"
    >
      <OakFieldset>
        <OakScreenReader as="legend">{title}</OakScreenReader>
        <OakFlex $gap="spacing-16" $flexDirection="column" $pa="spacing-20">
          {filters.map((filter) => (
            <OakCheckBox
              name={`${title.toLowerCase()}Filters`}
              displayValue={
                filterKey === "keyStages"
                  ? toSentenceCase(filter.title)
                  : filter.title
              }
              key={`search-filters-${title.toLowerCase()}-${filter.slug}`}
              aria-label={`${filter.title} filter`}
              id={`search-filters-${title.toLowerCase()}-${
                filter.slug
              }:mobile:${isMobileFilter}`}
              value={`${title} filter`}
              checked={filter.checked}
              onChange={() => {
                trackSeachModified({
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
      </OakFieldset>
    </OakBasicAccordion>
  );
};

const SearchFilters: FC<SearchFiltersProps> = (props) => {
  const {
    keyStageFilters,
    yearGroupFilters,
    subjectFilters,
    examBoardFilters,
    isMobileFilter,
    trackSearchModified,
  } = props;

  const { updateSearchFilters } = useUpdateSearchQuery();

  return (
    <OakFlex $gap={"spacing-16"} $flexDirection="column">
      <DropdownFilterSection
        title="Subjects"
        filterKey="subjects"
        filters={subjectFilters}
        trackSeachModified={trackSearchModified}
        filterType="Subject filter"
        updateSearchFilters={updateSearchFilters}
        isMobileFilter={isMobileFilter}
      />
      <DropdownFilterSection
        title="Key stages"
        filterKey="keyStages"
        filters={keyStageFilters}
        trackSeachModified={trackSearchModified}
        filterType="Key stage filter"
        updateSearchFilters={updateSearchFilters}
        isMobileFilter={isMobileFilter}
      />
      <DropdownFilterSection
        title="Years"
        filterKey="yearGroups"
        filters={yearGroupFilters}
        trackSeachModified={trackSearchModified}
        filterType="Year filter"
        updateSearchFilters={updateSearchFilters}
        isMobileFilter={isMobileFilter}
      />
      <DropdownFilterSection
        title="Exam boards"
        filterKey="examBoards"
        filters={examBoardFilters}
        trackSeachModified={trackSearchModified}
        filterType="Exam board filter"
        updateSearchFilters={updateSearchFilters}
        isMobileFilter={isMobileFilter}
      />
    </OakFlex>
  );
};

export default SearchFilters;
