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

  const validSubjects: SearchPageData["subjects"] = (res.subjects || []).filter(
    (subject): subject is { title: string; slug: string } =>
      Boolean(
        subject.title &&
          subject.slug &&
          subject.slug !== "foundational-learning",
      ),
  );

  const sortedSubjects = validSubjects.toSorted((a, b) => {
    return a.title.localeCompare(b.title, undefined, {
      sensitivity: "base",
    });
  });

  return {
    ...parsed,
    // Filter reception term times from year filters
    yearGroups: parsed.yearGroups.filter((y) => /^year-\d+$/.test(y.slug)),
    subjects: sortedSubjects,
  };
};

export default searchPageQuery;
