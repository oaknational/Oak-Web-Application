import { cache } from "react";

import { SearchPageData } from "../..";
import { Sdk } from "../../sdk";

import { searchPageMVSchema } from "./searchPage.schema";

import {
  CURRICULUM_API_CACHE_TAG,
  curriculumApiWithCache,
} from "@/node-lib/cache";
import OakError from "@/errors/OakError";


const searchPageQuery = (sdk: Sdk) => {
  const cachedSearchQuery = cache(() =>
    curriculumApiWithCache({
      queryKey: "searchPage",
      args: [],
      tags: ["search-page", CURRICULUM_API_CACHE_TAG],
    }),
  );

  /**
   * @param withCache - whether to cache the query results
   */
  return async (options?: { withCache?: boolean }): Promise<SearchPageData> => {
    let res;

    if (options?.withCache) {
      res = await cachedSearchQuery();
    } else {
      res = await sdk.searchPage();
    }

    const searchResponse = res;
    const parsed = searchPageMVSchema.parse(searchResponse);
    const {
      searchPage: [searchPage],
      programmes,
    } = parsed;

    if (!searchPage) {
      throw new OakError({ code: "curriculum-api/not-found" });
    }

    const subjectsBySlug = new Map<
      string,
      SearchPageData["subjects"][number]
    >();
    const keystagesBySlug = new Map<
      string,
      SearchPageData["keyStages"][number]
    >();
    const examBoardsBySlug = new Map<
      string,
      SearchPageData["examBoards"][number]
    >();

    const yearsByKeystage: Record<string, readonly number[] | undefined> = {
      ks1: [1, 2],
      ks2: [3, 4, 5, 6],
      ks3: [7, 8, 9],
      ks4: [10, 11],
    };

    for (const { programme_fields: fields } of programmes) {
      if (fields.keystage_slug === "early-years-foundation-stage") {
        continue;
      }

      subjectsBySlug.set(fields.subject_slug, {
        slug: fields.subject_slug,
        title: fields.subject,
      });

      keystagesBySlug.set(fields.keystage_slug, {
        slug: fields.keystage_slug,
        title: fields.keystage_description,
        shortCode: fields.keystage,
      });

      if (fields.examboard_slug && fields.examboard) {
        examBoardsBySlug.set(fields.examboard_slug, {
          slug: fields.examboard_slug,
          title: fields.examboard,
        });
      }
    }

    const subjects = [...subjectsBySlug.values()].sort((a, b) =>
      a.title.localeCompare(b.title),
    );

    const keyStages = [...keystagesBySlug.values()].sort((a, b) =>
      a.slug.localeCompare(b.slug),
    );

    const examBoards = [...examBoardsBySlug.values()].sort((a, b) =>
      a.title.localeCompare(b.title),
    );

    const yearGroups = [...keystagesBySlug.keys()]
      .flatMap((keystage) => yearsByKeystage[keystage] ?? [])
      .sort((a, b) => a - b)
      .map((year) => ({
        slug: `year-${year}`,
        title: `Year ${year}`,
      }));

    return {
      contentTypes: searchPage.contentTypes,
      yearGroups,
      subjects,
      keyStages,
      examBoards,
    };
  };
};

export default searchPageQuery;
