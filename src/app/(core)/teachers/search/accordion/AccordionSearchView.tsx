"use client";
import { FC } from "react";

import SearchView from "../SearchView";

import { SearchViewProps } from "@/components/TeacherViews/Search/search.view.types";
import SearchFiltersAccordion from "@/components/TeacherComponents/SearchFiltersAccordion";

const AccordionSearchView: FC<SearchViewProps> = (props) => (
  <SearchView {...props} FiltersComponent={SearchFiltersAccordion} />
);

export default AccordionSearchView;
