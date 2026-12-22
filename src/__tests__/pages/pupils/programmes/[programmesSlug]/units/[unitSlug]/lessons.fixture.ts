import type { ProgrammeFieldsCamel } from "@oaknational/oak-curriculum-schema";

import type { LessonListingPageProps } from "@/pages/pupils/programmes/[programmeSlug]/units/[unitSlug]/lessons";
import type { LessonListingBrowseData } from "@/node-lib/curriculum-api-2023/queries/pupilLessonListing/pupilLessonListing.schema";
import { lessonBrowseDataFixture } from "@/node-lib/curriculum-api-2023/fixtures/lessonBrowseData.fixture";
import { topNavFixture } from "@/node-lib/curriculum-api-2023/fixtures/topNav.fixture";

const programmeSlug = "maths-primary-year-5";
const unitSlug =
  "multiplication-by-partitioning-leading-to-short-multiplication-3-by-1-digit";

const programmeFields: ProgrammeFieldsCamel = {
  tier: null,
  year: "5",
  phase: "primary",
  pathway: null,
  subject: "Maths",
  tierId: null,
  yearId: 5,
  keystage: "KS2",
  phaseId: 2,
  examboard: null,
  tierSlug: null,
  yearSlug: "year-5",
  pathwayId: null,
  phaseSlug: "primary",
  subjectId: 4,
  keystageId: 2,
  examboardId: null,
  pathwaySlug: null,
  subjectSlug: "maths",
  keystageSlug: "ks2",
  examboardSlug: null,
  tierDescription: null,
  yearDescription: "Year 5",
  phaseDescription: "Primary",
  tierDisplayOrder: null,
  yearDisplayOrder: 6,
  pathwayDescription: null,
  phaseDisplayOrder: 2,
  subjectDescription: "",
  keystageDescription: "Key Stage 2",
  examboardDescription: null,
  pathwayDisplayOrder: null,
  subjectDisplayOrder: 22,
  keystageDisplayOrder: 3,
  examboardDisplayOrder: null,
};

const unitData: LessonListingBrowseData[number]["unitData"] = {
  slug: "multiplication-by-partitioning-leading-to-short-multiplication-3-by-1-digit",
  tags: [],
  title:
    "Multiplication by partitioning leading to short multiplication (3 by 1-digit)",
  _state: "published",
  _cohort: "2023-2024",
  unitId: 366,
  unitUid: "UNIT-RVXCY-QB366",
  description:
    "In this unit pupils will multiply a 3-digit number by a single-digit number using expanded and short multiplication.",
  expirationDate: null,
  deprecatedFields: {
    legacyNationalcurriculumList: [],
    nationalCurriculumList240613: [],
    nationalCurriculumSquashed240613: [],
  },
  subjectcategories: null,
  priorKnowledgeRequirements: [
    "Recall multiplication facts",
    "Partition numbers into hundreds, tens, and ones",
    "Multiply each part and recombine to solve",
  ],
};

type LessonRow = [
  lessonSlug: string,
  lessonId: number,
  lessonUid: string,
  title: string,
  pupilLessonOutcome: string,
  orderInUnit: number,
  features?: LessonListingBrowseData[number]["features"],
];

const lessonRows: LessonRow[] = [
  [
    "multiply-a-3-digit-by-a-1-digit-number-using-partitioning",
    3918,
    "LESS-FDRON-D3918",
    "Multiply a 3-digit by a 1-digit number using partitioning",
    "I can multiply a 3-digit by a 1-digit number using partitioning.",
    1,
  ],
  [
    "multiply-a-3-digit-by-a-1-digit-number-with-no-regroups",
    3919,
    "LESS-YGTBI-K3919",
    "Multiply a 3-digit by a 1-digit number with no regroups",
    "I can multiply a 3-digit by a 1-digit number using expanded and short multiplication (no regroups).",
    2,
    { agfGeoRestricted: false, agfLoginRequired: false },
  ],
  [
    "multiply-a-3-digit-by-a-1-digit-number-with-one-or-two-regroups",
    3920,
    "LESS-PFVSR-B3920",
    "Multiply a 3-digit by a 1-digit number with one or two regroups",
    "I can multiply a 3-digit by a 1-digit number using expanded and short multiplication (one or two regroups).",
    3,
    { agfGeoRestricted: false, agfLoginRequired: false },
  ],
  [
    "multiply-a-3-digit-by-a-1-digit-number-with-multiple-regroups",
    3921,
    "LESS-DAURW-B3921",
    "Multiply a 3-digit by a 1-digit number with multiple regroups",
    "I can multiply a 3-digit by a 1-digit number using expanded and short multiplication (multiple regroups).",
    4,
  ],
  [
    "use-estimation-to-support-accurate-calculation",
    3922,
    "LESS-MDFBX-E3922",
    "Use estimation to support accurate calculation",
    "I can use estimation to support accurate calculation",
    5,
  ],
];

const base = lessonBrowseDataFixture({});

const browseData: LessonListingBrowseData = lessonRows.map(
  ([
    lessonSlug,
    lessonId,
    lessonUid,
    title,
    pupilLessonOutcome,
    orderInUnit,
    features,
  ]) =>
    lessonBrowseDataFixture({
      lessonSlug,
      unitSlug,
      programmeSlug,
      isLegacy: false,
      programmeFields,
      unitData,
      supplementaryData: { unitOrder: 9, orderInUnit },
      features: features ?? {},
      actions: {
        relatedSubjectSlugs: ["financial-education"],
      },
      lessonData: {
        ...base.lessonData,
        lessonId,
        lessonUid,
        slug: lessonSlug,
        title,
        pupilLessonOutcome,
        expirationDate: null,
        deprecatedFields: null,
      },
    }),
);

export const pupilLessonsPageFixture: LessonListingPageProps = {
  topNav: topNavFixture,
  browseData,
  backLink: {
    programmeSlug: "maths-primary-year-5",
  },
};
