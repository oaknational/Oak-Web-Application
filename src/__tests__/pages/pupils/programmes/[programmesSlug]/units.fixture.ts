import type { ProgrammeFieldsCamel } from "@oaknational/oak-curriculum-schema";

import type {
  UnitListingPageProps,
  UnitsSectionData,
} from "@/pages/pupils/programmes/[programmeSlug]/units";
import type { UnitListingBrowseData } from "@/node-lib/curriculum-api-2023/queries/pupilUnitListing/pupilUnitListing.schema";
import { unitBrowseDataFixture } from "@/node-lib/curriculum-api-2023/fixtures/unitBrowseData.fixture";
import { topNavFixture } from "@/node-lib/curriculum-api-2023/fixtures/topNav.fixture";

const programmeSlug = "maths-primary-year-5";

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

type UnitRow = [
  unitSlug: string,
  unitId: number,
  title: string,
  lessonCount: number,
  unitOrder: number,
  features?: UnitListingBrowseData[number]["features"],
];

const unitRows: UnitRow[] = [
  [
    "understand-tenths-as-part-of-a-whole-represent-and-calculate-mentally",
    358,
    "Understand tenths as part of a whole, represent and calculate mentally",
    5,
    1,
  ],
  [
    "compose-and-calculate-with-decimals-including-column-addition-and-subtraction",
    359,
    "Compose and calculate with decimals including column addition and subtraction",
    5,
    2,
  ],
  [
    "understand-hundredths-as-parts-of-a-whole-and-represent",
    360,
    "Understand hundredths as parts of a whole and represent",
    5,
    3,
  ],
  [
    "use-knowledge-of-decimals-to-solve-problems-in-different-contexts-length",
    361,
    "Use knowledge of decimals to solve problems in different contexts: length",
    10,
    4,
  ],
  ["negative-numbers", 364, "Negative numbers", 10, 7],
  [
    "multiplication-by-partitioning-leading-to-short-multiplication-2-by-1-digit",
    365,
    "Multiplication by partitioning leading to short multiplication (2 by 1-digit)",
    10,
    8,
  ],
  [
    "multiplication-by-partitioning-leading-to-short-multiplication-3-by-1-digit",
    366,
    "Multiplication by partitioning leading to short multiplication (3 by 1-digit)",
    5,
    9,
  ],
  [
    "division-by-partitioning-leading-to-short-division-2-and-3-digits-by-1-digit",
    367,
    "Division by partitioning leading to short division (2 and 3-digits by 1-digit)",
    15,
    10,
  ],
  [
    "understand-the-concept-of-area",
    370,
    "Understand the concept of area",
    5,
    13,
  ],
  [
    "link-area-of-rectangles-to-multiplication",
    371,
    "Link area of rectangles to multiplication",
    10,
    14,
  ],
  [
    "compare-and-describe-measurements-using-knowledge-of-multiplication-and-division",
    373,
    "Compare and describe measurements using knowledge of multiplication and division",
    10,
    16,
  ],
  [
    "calculating-with-decimal-fractions",
    374,
    "Calculating with decimal fractions",
    15,
    17,
  ],
  [
    "understand-the-concept-of-volume",
    375,
    "Understand the concept of volume",
    5,
    18,
  ],
  [
    "multiply-3-or-more-numbers-commutative-and-associative-laws",
    376,
    "Multiply 3 or more numbers (commutative and associative laws)",
    5,
    19,
  ],
  [
    "understand-and-use-the-concept-of-factorisation-square-and-prime-numbers",
    377,
    "Understand and use the concept of factorisation (square and prime numbers)",
    5,
    20,
  ],
  [
    "use-common-factors-and-multiples-to-solve-calculations-efficiently",
    378,
    "Use common factors and multiples to solve calculations efficiently",
    5,
    21,
  ],
  [
    "multiply-a-proper-fraction-by-a-whole-number",
    379,
    "Multiply a proper fraction by a whole number",
    5,
    22,
  ],
  [
    "multiply-improper-fractions-and-mixed-numbers-by-a-whole-number",
    380,
    "Multiply improper fractions and mixed numbers by a whole number",
    5,
    23,
  ],
  [
    "find-unit-and-non-unit-fractions-of-whole-numbers-exploring-parts-and-wholes",
    381,
    "Find unit and non-unit fractions of whole numbers exploring parts and wholes",
    10,
    24,
  ],
  [
    "comparing-fractions-using-equivalence-and-decimals",
    383,
    "Comparing fractions using equivalence and decimals",
    15,
    26,
  ],
  ["converting-units", 384, "Converting units", 10, 27],
  [
    "angles-compare-name-estimate-and-measure-angles",
    385,
    "Angles: compare, name, estimate and measure angles",
    15,
    28,
  ],
];

const base = unitBrowseDataFixture({});

const units: UnitListingBrowseData = unitRows.map(
  ([unitSlug, unitId, title, lessonCount, unitOrder, features]) =>
    unitBrowseDataFixture({
      programmeSlug,
      unitSlug,
      isLegacy: false,
      programmeFields,
      lessonCount,
      lessonExpiredCount: 0,
      lessonSensitiveCount: 0,
      ageRestrictedLessonCount: 0,
      complexCopyrightLessonCount: 0,
      expired: false,
      features: features ?? {},
      actions: { relatedSubjectSlugs: ["financial-education"] },
      supplementaryData: { unitOrder },
      unitData: {
        ...base.unitData,
        unitId,
        slug: unitSlug,
        title,
        subjectcategories: null,
        expirationDate: null,
      },
    }),
);

const mainSection: UnitsSectionData = {
  units: units.map((unit) => [unit]),
  phase: "primary",
  icon: "subject-maths",
  breadcrumbs: ["Year 5"],
  counterText: "Choose a unit",
  counterLength: 22,
  title: "Maths",
};

const legacySection: UnitsSectionData = {
  units: [],
  phase: "primary",
  counterText: "Choose a previously released unit",
  counterLength: 0,
  labels: {
    year: "Year 5",
    subject: "Maths",
  },
  title: null,
  breadcrumbs: ["Year 5"],
};

export const pupilUnitsPageFixture: UnitListingPageProps = {
  topNav: topNavFixture,
  subject: "Maths",
  phase: "primary",
  yearDescription: "Year 5",
  backHrefSlugs: {
    baseSlug: "maths-primary-year-5",
    yearSlug: "year-5",
    pathwaySlug: null,
    tierSlug: null,
    examboardSlug: null,
  },
  subjectCategories: [],
  relatedSubjects: ["financial-education"],
  unitSections: [mainSection, legacySection],
  programmeFields,
};
