import { FC } from "react";
import {
  OakFlex,
  OakSmallTertiaryInvertedButton,
  OakHeading,
  parseColor,
  parseSpacing,
  OakLink,
} from "@oaknational/oak-components";
import styled from "styled-components";

import { GetSearchFiltersReturnType } from "@/context/Search/search.types";
import {
  getFilterType,
  TrackSearchModifiedProps,
} from "@/app/(core)/teachers/search/helpers/index";
import { useUpdateSearchQuery } from "@/app/(core)/teachers/search/helpers/useUpdateSearchQuery";

type SearchActiveFiltersProps = {
  searchFilters: GetSearchFiltersReturnType;
  trackSearchModified: (props: TrackSearchModifiedProps) => void;
};

const ActiveFilterButton = styled(OakSmallTertiaryInvertedButton)`
  button {
    background-color: ${parseColor("bg-btn-secondary")};
    padding: ${parseSpacing("spacing-4")} ${parseSpacing("spacing-8")};
    margin-right: ${parseSpacing("spacing-12")};
    margin-bottom: ${parseSpacing("spacing-8")};
  }
`;

const SearchActiveFilters: FC<SearchActiveFiltersProps> = (props) => {
  const { searchFilters, trackSearchModified } = props;
  const { updateSearchFilters, clearSearchFilters } = useUpdateSearchQuery();
  const {
    keyStageFilters,
    subjectFilters,
    contentTypeFilters,
    yearGroupFilters,
    examBoardFilters,
  } = searchFilters;

  const activeFilters = [
    ...keyStageFilters.filter((keyStage) => keyStage.checked),
    ...yearGroupFilters.filter((yearGroup) => yearGroup.checked),
    ...subjectFilters.filter((subject) => subject.checked),
    ...contentTypeFilters.filter((contentType) => contentType.checked),
    ...examBoardFilters.filter((examBoard) => examBoard.checked),
  ];

  return (
    <OakFlex
      $flexDirection={"column"}
      $alignContent={"center"}
      $display={activeFilters.length ? "flex" : "none"}
      $background="bg-neutral"
      $pa="spacing-20"
      $borderRadius={[null, "border-radius-m2", "border-radius-m2"]}
    >
      <OakHeading $font="heading-7" tag="h3" $mr="spacing-16" $mb="spacing-24">
        Active filters:
      </OakHeading>
      <OakFlex $flexWrap={"wrap"} $alignItems={"center"} $mb="spacing-20">
        {activeFilters.map(({ slug, title, filterKey, ...props }) => (
          <ActiveFilterButton
            $mr={["spacing-0", "spacing-12", "spacing-12"]}
            aria-label={`Remove ${title} filter`}
            key={`active-filter-${title}-${slug}`}
            onClick={() => {
              trackSearchModified({
                checked: true,
                filterType: getFilterType(slug),
                filterValue: title,
                searchFilterMatchType: "default",
              });
              updateSearchFilters({
                filterType: filterKey,
                filterSlug: slug,
              });
            }}
            iconName="cross"
            $font={"heading-7"}
            isTrailingIcon
          >
            {"shortCode" in props ? (props.shortCode as string) : title}{" "}
          </ActiveFilterButton>
        ))}
      </OakFlex>
      <OakLink
        variant="secondary"
        onClick={() => clearSearchFilters()}
        color="text-link-active"
      >
        Clear all filters
      </OakLink>
    </OakFlex>
  );
};

export default SearchActiveFilters;
