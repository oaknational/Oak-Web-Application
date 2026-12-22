import type { SearchViewProps } from "@/components/TeacherViews/Search/search.view.types";
import type { SearchHit, SearchQuery } from "@/context/Search/search.types";

type Pathway = SearchHit["_source"]["pathways"][number];
type Subject = "maths" | "chemistry" | "combined-science" | "physics";
type Tier = "foundation" | "higher";
type ExamBoard = "aqa" | "edexcel" | "ocr";

const subjectTitles: Record<Subject, string> = {
  maths: "Maths",
  chemistry: "Chemistry",
  "combined-science": "Combined science",
  physics: "Physics",
};
const tierTitles: Record<Tier, string> = {
  foundation: "Foundation",
  higher: "Higher",
};
const examBoardTitles: Record<ExamBoard, string> = {
  aqa: "AQA",
  edexcel: "Edexcel",
  ocr: "OCR",
};

const unit =
  (subject: Subject, year: number, slug: string, title: string) =>
  (tier: Tier, examBoard: ExamBoard | null = null): Pathway => ({
    programme_slug: [subject, "secondary-ks4", tier, examBoard]
      .filter(Boolean)
      .join("-"),
    unit_slug: slug,
    unit_title: title,
    key_stage_slug: "ks4",
    key_stage_title: "KS4",
    subject_slug: subject,
    subject_title: subjectTitles[subject],
    tier_slug: tier,
    tier_title: tierTitles[tier],
    exam_board_slug: examBoard,
    exam_board_title: examBoard && examBoardTitles[examBoard],
    year_slug: `year-${year}`,
    year_title: `Year ${year}`,
  });

const fromFirstPathway = ([first]: Pathway[]) => ({
  programme_slug: first!.programme_slug,
  unit_slug: first!.unit_slug,
  unit_title: first!.unit_title,
  subject_slug: first!.subject_slug,
  subject_title: first!.subject_title,
  key_stage_slug: first!.key_stage_slug,
  key_stage_title: first!.key_stage_title,
  year_slug: first!.year_slug,
  year_title: first!.year_title,
});

const highlightTerm = (text: string) =>
  text.replace(/\b(equations?)\b/gi, "<b>$1</b>");

let hitIndex = 0;
const lesson = (
  slug: string,
  title: string,
  pupilLessonOutcome: string,
  pathways: Pathway[],
  { highlight = true } = {},
): SearchHit => {
  hitIndex += 1;
  return {
    _id: `lesson-${hitIndex}`,
    _index: "lessons",
    _score: 100 - hitIndex,
    _source: {
      type: "lesson",
      slug,
      title,
      pupil_lesson_outcome: pupilLessonOutcome,
      ...fromFirstPathway(pathways),
      pathways,
      cohort: "2023-2024",
    },
    highlight: highlight
      ? { pupil_lesson_outcome: highlightTerm(pupilLessonOutcome) }
      : undefined,
  };
};

const unitResult = (pathways: Pathway[]): SearchHit => {
  hitIndex += 1;
  const source = fromFirstPathway(pathways);
  return {
    _id: `unit-${hitIndex}`,
    _index: "units",
    _score: 100 - hitIndex,
    _source: {
      type: "unit",
      slug: source.unit_slug,
      title: source.unit_title,
      ...source,
      pathways,
      cohort: "2023-2024",
    },
    highlight: {},
  };
};

const simultaneousEquations2Variables = unit(
  "maths",
  10,
  "simultaneous-equations-2-variables",
  "Simultaneous equations: 2 variables",
);
const electrolysis = unit("chemistry", 11, "electrolysis", "Electrolysis");
const combinedScienceElectrolysis = unit(
  "combined-science",
  11,
  "electrolysis",
  "Electrolysis",
);
const iteration = unit("maths", 11, "iteration", "Iteration");
const surds = unit("maths", 10, "surds", "Surds");
const angles = unit("maths", 10, "angles", "Angles");
const calculationsInvolvingMasses = unit(
  "chemistry",
  10,
  "calculations-involving-masses",
  "Calculations involving masses",
);
const combinedScienceCalculationsInvolvingMasses = unit(
  "combined-science",
  10,
  "calculations-involving-masses",
  "Calculations involving masses",
);

const equateSearchResults: SearchHit[] = [
  unitResult([
    simultaneousEquations2Variables("foundation"),
    simultaneousEquations2Variables("higher"),
  ]),
  lesson(
    "combining-equations",
    "Combining equations",
    "I can additively combine two equations to create a third valid equation.",
    [
      simultaneousEquations2Variables("foundation"),
      simultaneousEquations2Variables("higher"),
    ],
  ),
  lesson(
    "forming-simultaneous-equations",
    "Forming simultaneous equations",
    "I can derive two different simultaneous equations from a context.",
    [
      simultaneousEquations2Variables("foundation"),
      simultaneousEquations2Variables("higher"),
    ],
  ),
  lesson(
    "problem-solving-with-simultaneous-equations",
    "Problem solving with simultaneous equations",
    "I can use my knowledge of simultaneous equations to solve problems.",
    [simultaneousEquations2Variables("foundation")],
  ),
  lesson(
    "solving-simultaneous-linear-equations-by-substitution",
    "Solving simultaneous linear equations by substitution",
    "I can solve two linear simultaneous equations algebraically using substitution.",
    [
      simultaneousEquations2Variables("higher"),
      simultaneousEquations2Variables("foundation"),
    ],
  ),
  lesson(
    "solving-algebraic-simultaneous-equations-by-elimination",
    "Solving algebraic simultaneous equations by elimination",
    "I can solve two linear simultaneous equations algebraically using elimination.",
    [
      simultaneousEquations2Variables("foundation"),
      simultaneousEquations2Variables("higher"),
    ],
  ),
  lesson(
    "solving-simultaneous-linear-equations-graphically",
    "Solving simultaneous linear equations graphically",
    "I can solve two linear simultaneous equations graphically (0 or 1 or infinitely many solutions).",
    [
      simultaneousEquations2Variables("foundation"),
      simultaneousEquations2Variables("higher"),
    ],
  ),
  lesson(
    "solving-more-complex-simultaneous-equations-by-elimination",
    "Solving more complex simultaneous equations by elimination",
    "I can solve two complex linear simultaneous equations algebraically using elimination.",
    [
      simultaneousEquations2Variables("foundation"),
      simultaneousEquations2Variables("higher"),
    ],
  ),
  lesson(
    "solving-simultaneous-equations-by-elimination-from-a-context",
    "Solving simultaneous equations by elimination from a context",
    "I can solve two linear simultaneous equations given in context using elimination.",
    [
      simultaneousEquations2Variables("higher"),
      simultaneousEquations2Variables("foundation"),
    ],
  ),
  lesson(
    "problem-solving-with-linear-and-quadratic-simultaneous-equations",
    "Problem solving with linear and quadratic simultaneous equations",
    "I can use my knowledge of simultaneous equations to solve problems in context and interpret the solutions.",
    [simultaneousEquations2Variables("higher")],
  ),
  lesson(
    "half-equations-electrolysis",
    "Half equations: electrolysis",
    "I can write half–equations and balanced ionic equations.",
    [
      electrolysis("higher", "ocr"),
      electrolysis("higher", "edexcel"),
      electrolysis("higher", "aqa"),
    ],
  ),
  lesson(
    "solving-a-quadratic-and-linear-pair-of-simultaneous-equations-graphically",
    "Solving a quadratic and linear pair of simultaneous equations graphically",
    "I can relate the solutions (0, 1 or 2) of a linear and quadratic pair of simultaneous equations to the graphs of these equations.",
    [simultaneousEquations2Variables("higher")],
  ),
  lesson(
    "half-equations-electrolysis",
    "Half equations: electrolysis",
    "I can write half–equations and balanced ionic equations.",
    [
      combinedScienceElectrolysis("higher", "ocr"),
      combinedScienceElectrolysis("higher", "edexcel"),
      combinedScienceElectrolysis("higher", "aqa"),
    ],
  ),
  lesson(
    "solving-simultaneous-equations-via-any-method",
    "Solving simultaneous equations via any method",
    "I can determine which method of solving is most appropriate and interpret the solutions (in context).",
    [
      simultaneousEquations2Variables("foundation"),
      simultaneousEquations2Variables("higher"),
    ],
    { highlight: false },
  ),
  lesson(
    "approximating-solutions-to-equations",
    "Approximating solutions to equations",
    "I can use iteration to find approximate solutions to equations.",
    [iteration("higher")],
  ),
  lesson(
    "solving-equations-with-surds",
    "Solving equations with surds",
    "I can solve an equation where some of the coefficients or terms are surds.",
    [surds("higher")],
  ),
  lesson(
    "forming-equations-with-angles",
    "Forming equations with angles",
    "I can form and solve equations using my knowledge of angles and polygons.",
    [angles("foundation"), angles("higher")],
  ),
  lesson(
    "solving-a-quadratic-and-linear-pair-of-simultaneous-equations-using-elimination",
    "Solving a quadratic and linear pair of simultaneous equations using elimination",
    "I can solve two (one linear, one quadratic) simultaneous equations algebraically using elimination.",
    [simultaneousEquations2Variables("higher")],
  ),
  lesson(
    "solving-a-quadratic-and-linear-pair-of-simultaneous-equations-using-substitution",
    "Solving a quadratic and linear pair of simultaneous equations using substitution",
    "I can solve two (one linear, one quadratic) simultaneous equations algebraically using substitution.",
    [simultaneousEquations2Variables("higher")],
  ),
  lesson(
    "balancing-equations",
    "Balancing equations",
    "I can balance chemical equations, and explain why it is important to ensure symbol equations are balanced.",
    [
      calculationsInvolvingMasses("foundation", "aqa"),
      calculationsInvolvingMasses("foundation", "edexcel"),
      calculationsInvolvingMasses("higher", "aqa"),
      calculationsInvolvingMasses("higher", "ocr"),
      calculationsInvolvingMasses("higher", "edexcel"),
      calculationsInvolvingMasses("foundation", "ocr"),
    ],
  ),
  lesson(
    "balancing-equations",
    "Balancing equations",
    "I can balance chemical equations, and explain why it is important to ensure symbol equations are balanced.",
    [
      combinedScienceCalculationsInvolvingMasses("foundation", "aqa"),
      combinedScienceCalculationsInvolvingMasses("foundation", "edexcel"),
      combinedScienceCalculationsInvolvingMasses("higher", "aqa"),
      combinedScienceCalculationsInvolvingMasses("higher", "ocr"),
      combinedScienceCalculationsInvolvingMasses("higher", "edexcel"),
      combinedScienceCalculationsInvolvingMasses("foundation", "ocr"),
    ],
  ),
];

const filters = <K extends string, S extends string, T extends string>(
  filterKey: K,
  options: [slug: S, title: T][],
) =>
  options.map(([slug, title]) => ({ slug, title, filterKey, checked: false }));

const equateQuery: SearchQuery = {
  term: "equate",
  keyStages: ["ks4"],
  yearGroups: [],
  subjects: [],
  contentTypes: [],
  examBoards: [],
};

export const searchViewProps: SearchViewProps = {
  allKeyStages: [
    { slug: "ks1", title: "Key Stage 1", shortCode: "KS1" },
    { slug: "ks2", title: "Key Stage 2", shortCode: "KS2" },
    { slug: "ks3", title: "Key Stage 3", shortCode: "KS3" },
    { slug: "ks4", title: "Key Stage 4", shortCode: "KS4" },
  ],
  query: equateQuery,
  results: equateSearchResults,
  status: "success",
  timeTaken: 35,
  searchFilters: {
    subjectFilters: filters("subjects", [
      ["art", "Art and design"],
      ["biology", "Biology"],
      ["chemistry", "Chemistry"],
      ["citizenship", "Citizenship"],
      ["combined-science", "Combined science"],
      ["computing", "Computing"],
      ["cooking-nutrition", "Cooking and nutrition"],
      ["design-technology", "Design and technology"],
      ["digital-literacy", "Digital literacy"],
      ["english", "English"],
      ["financial-education", "Financial education"],
      ["french", "French"],
      ["geography", "Geography"],
      ["german", "German"],
      ["history", "History"],
      ["maths", "Maths"],
      ["music", "Music"],
      ["physical-education", "Physical education"],
      ["physics", "Physics"],
      ["religious-education", "Religious education"],
      ["rshe-pshe", "RSHE (PSHE)"],
      ["rule-of-law", "Rule of law"],
      ["science", "Science"],
      ["spanish", "Spanish"],
    ]),
    keyStageFilters: [
      {
        slug: "ks1",
        title: "Key Stage 1",
        shortCode: "KS1",
        filterKey: "keyStages",
        checked: false,
      },
      {
        slug: "ks2",
        title: "Key Stage 2",
        shortCode: "KS2",
        filterKey: "keyStages",
        checked: false,
      },
      {
        slug: "ks3",
        title: "Key Stage 3",
        shortCode: "KS3",
        filterKey: "keyStages",
        checked: false,
      },
      {
        slug: "ks4",
        title: "Key Stage 4",
        shortCode: "KS4",
        filterKey: "keyStages",
        checked: true,
      },
    ],
    yearGroupFilters: filters("yearGroups", [
      ["year-1", "Year 1"],
      ["year-2", "Year 2"],
      ["year-3", "Year 3"],
      ["year-4", "Year 4"],
      ["year-5", "Year 5"],
      ["year-6", "Year 6"],
      ["year-7", "Year 7"],
      ["year-8", "Year 8"],
      ["year-9", "Year 9"],
      ["year-10", "Year 10"],
      ["year-11", "Year 11"],
    ]),
    contentTypeFilters: filters("contentTypes", [
      ["unit", "Units"],
      ["lesson", "Lessons"],
    ]),
    examBoardFilters: filters("examBoards", [
      ["aqa", "AQA"],
      ["edexcel", "Edexcel"],
      ["edexcelb", "Edexcel B"],
      ["eduqas", "Eduqas"],
      ["ocr", "OCR"],
    ]),
  },
};
