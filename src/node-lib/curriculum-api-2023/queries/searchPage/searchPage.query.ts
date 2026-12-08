import { SearchPageData } from "../..";
import { Sdk } from "../../sdk";

import { searchPageMVSchema } from "./searchPage.schema";

import OakError from "@/errors/OakError";

const searchPageQuery = (sdk: Sdk) => async (): Promise<SearchPageData> => {
  const res = await sdk.searchPage();
  const [searchPage] = res.searchPage;
  if (!searchPage) {
    throw new OakError({ code: "curriculum-api/not-found" });
  }

  const parsed = searchPageMVSchema.parse(searchPage);
  const availableExamBoardSlugs = new Set<string>();

  const validSubjects: SearchPageData["subjects"] = (res.subjects || []).filter(
    (subject): subject is { title: string; slug: string } => {
      const isValid = Boolean(subject.title && subject.slug);
      if (isValid) {
        subject.ks4_options?.forEach(
          (option: { slug: string; title: string }) => {
            if (option.slug) {
              availableExamBoardSlugs.add(option.slug);
            }
          },
        );
      }
      return isValid;
    },
  );

  const filteredExamBoards = (parsed.examBoards || []).filter((examBoard) =>
    availableExamBoardSlugs.has(examBoard.slug),
  );

  return {
    ...parsed,
    examBoards: filteredExamBoards,
    // Filter reception term times from year filters
    yearGroups: parsed.yearGroups.filter((y) => /^year-\d+$/.test(y.slug)),
    subjects: validSubjects,
  };
};

export default searchPageQuery;
