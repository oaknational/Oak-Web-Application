import {
  getAvailableFilterSlugs,
  pruneSearchFilters,
} from "./getAvailableFilters";

import { SearchHit, SearchQuery } from "@/context/Search/search.types";
import { getSearchFilters } from "@/context/Search/getSearchFilters";

type PathwayOverrides = {
  subject_slug?: string;
  key_stage_slug?: string;
  year_slug?: string;
  exam_board_slug?: string | null;
};

const makeHit = (
  source: { subject_slug: string; key_stage_slug: string; year_slug: string },
  pathways: PathwayOverrides[] = [],
): SearchHit => ({
  _id: `${source.subject_slug}-${source.year_slug}`,
  _index: "lessons",
  _score: 1,
  _source: {
    slug: "lesson",
    title: "Lesson",
    type: "lesson",
    subject_title: "",
    key_stage_title: "",
    ...source,
    pathways: pathways.map((p) => ({
      programme_slug: "p",
      unit_slug: "u",
      unit_title: "U",
      key_stage_title: "",
      subject_title: "",
      subject_slug: source.subject_slug,
      key_stage_slug: source.key_stage_slug,
      year_slug: source.year_slug,
      ...p,
    })),
  },
});

const hits = [
  makeHit({
    subject_slug: "maths",
    key_stage_slug: "ks2",
    year_slug: "year-5",
  }),
  makeHit({
    subject_slug: "english",
    key_stage_slug: "ks3",
    year_slug: "year-7",
  }),
  makeHit(
    { subject_slug: "biology", key_stage_slug: "ks4", year_slug: "year-10" },
    [{ exam_board_slug: "aqa" }],
  ),
];

describe("getAvailableFilterSlugs", () => {
  it("returns every value present in the results", () => {
    const available = getAvailableFilterSlugs(hits);

    expect([...available.subjects].sort()).toEqual([
      "biology",
      "english",
      "maths",
    ]);
    expect([...available.keyStages].sort()).toEqual(["ks2", "ks3", "ks4"]);
    expect([...available.examBoards]).toEqual(["aqa"]);
  });

  it("includes values from a hit's pathways", () => {
    const available = getAvailableFilterSlugs([
      makeHit(
        {
          subject_slug: "science",
          key_stage_slug: "ks4",
          year_slug: "year-10",
        },
        [{ subject_slug: "chemistry", exam_board_slug: "ocr" }],
      ),
    ]);

    expect([...available.subjects].sort()).toEqual(["chemistry", "science"]);
    expect(available.examBoards.has("ocr")).toBe(true);
  });
});

describe("pruneSearchFilters", () => {
  it("removes unavailable options but keeps checked ones", () => {
    const query: SearchQuery = { term: "x", subjects: ["geography"] };
    const searchFilters = getSearchFilters({
      allSubjects: [
        { slug: "maths", title: "Maths" },
        { slug: "geography", title: "Geography" },
        { slug: "history", title: "History" },
      ],
      allKeyStages: [],
      allYearGroups: [],
      allContentTypes: [],
      allExamBoards: [],
      query,
    } as unknown as Parameters<typeof getSearchFilters>[0]);

    const pruned = pruneSearchFilters(
      searchFilters,
      getAvailableFilterSlugs(hits),
    );

    expect(pruned.subjectFilters.map((f) => f.slug)).toEqual([
      "maths",
      "geography",
    ]);
  });
});
