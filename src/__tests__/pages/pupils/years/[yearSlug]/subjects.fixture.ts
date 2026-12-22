import type { ComponentProps } from "react";
import type { ProgrammeFieldsCamel } from "@oaknational/oak-curriculum-schema";

import type PupilSubjectListing from "@/pages/pupils/years/[yearSlug]/subjects";
import type { PupilSubjectListingData } from "@/node-lib/curriculum-api-2023/queries/pupilSubjectListing/pupilSubjectListing.schema";
import { topNavFixture } from "@/node-lib/curriculum-api-2023/fixtures/topNav.fixture";

const year10Fields = {
  year: "10",
  phase: "secondary",
  yearId: 10,
  keystage: "KS4",
  phaseId: 3,
  yearSlug: "year-10",
  phaseSlug: "secondary",
  keystageId: 4,
  keystageSlug: "ks4",
  yearDescription: "Year 10",
  phaseDescription: "Secondary",
  yearDisplayOrder: 11,
  phaseDisplayOrder: 3,
  keystageDescription: "Key Stage 4",
  keystageDisplayOrder: 5,
} satisfies Partial<ProgrammeFieldsCamel>;

const subjects = {
  "physical-education": {
    subject: "Physical education",
    subjectId: 25,
    subjectSlug: "physical-education",
    subjectDescription: "",
    subjectDisplayOrder: 25,
  },
  "religious-education": {
    subject: "Religious education",
    subjectId: 27,
    subjectSlug: "religious-education",
    subjectDescription: "",
    subjectDisplayOrder: 30,
  },
  maths: {
    subject: "Maths",
    subjectId: 4,
    subjectSlug: "maths",
    subjectDescription: "",
    subjectDisplayOrder: 22,
  },
  citizenship: {
    subject: "Citizenship",
    subjectId: 12,
    subjectSlug: "citizenship",
    subjectDescription: "",
    subjectDisplayOrder: 2,
  },
  biology: {
    subject: "Biology",
    subjectId: 7,
    subjectSlug: "biology",
    subjectDescription: "KS4",
    subjectDisplayOrder: 34,
    subjectParent: "Science",
  },
  chemistry: {
    subject: "Chemistry",
    subjectId: 9,
    subjectSlug: "chemistry",
    subjectDescription: "KS4",
    subjectDisplayOrder: 35,
    subjectParent: "Science",
  },
  geography: {
    subject: "Geography",
    subjectId: 2,
    subjectSlug: "geography",
    subjectDescription: "",
    subjectDisplayOrder: 17,
  },
  "combined-science": {
    subject: "Combined science",
    subjectId: 10,
    subjectSlug: "combined-science",
    subjectDescription: "KS4",
    subjectDisplayOrder: 36,
    subjectParent: "Science",
  },
  history: {
    subject: "History",
    subjectId: 3,
    subjectSlug: "history",
    subjectDescription: "",
    subjectDisplayOrder: 19,
  },
  "design-technology": {
    subject: "Design and technology",
    subjectId: 15,
    subjectSlug: "design-technology",
    subjectDescription: "",
    subjectDisplayOrder: 9,
  },
  french: {
    subject: "French",
    subjectId: 21,
    subjectSlug: "french",
    subjectDescription: "",
    subjectDisplayOrder: 16,
  },
  physics: {
    subject: "Physics",
    subjectId: 8,
    subjectSlug: "physics",
    subjectDescription: "KS4",
    subjectDisplayOrder: 37,
    subjectParent: "Science",
  },
  spanish: {
    subject: "Spanish",
    subjectId: 29,
    subjectSlug: "spanish",
    subjectDescription: "",
    subjectDisplayOrder: 38,
  },
  german: {
    subject: "German",
    subjectId: 22,
    subjectSlug: "german",
    subjectDescription: "",
    subjectDisplayOrder: 18,
  },
  "financial-education": {
    subject: "Financial education",
    subjectId: 53,
    subjectSlug: "financial-education",
    subjectDescription: "pseudo-subject",
    subjectDisplayOrder: 26,
  },
  art: {
    subject: "Art and design",
    subjectId: 11,
    subjectSlug: "art",
    subjectDescription: "",
    subjectDisplayOrder: 1,
  },
  english: {
    subject: "English",
    subjectId: 1,
    subjectSlug: "english",
    subjectDescription: "",
    subjectDisplayOrder: 11,
  },
  computing: {
    subject: "Computing",
    subjectId: 13,
    subjectSlug: "computing",
    subjectDescription: "",
    subjectDisplayOrder: 5,
  },
  "rshe-pshe": {
    subject: "RSHE (PSHE)",
    subjectId: 28,
    subjectSlug: "rshe-pshe",
    subjectDescription: "",
    subjectDisplayOrder: 29,
  },
} satisfies Record<string, Partial<ProgrammeFieldsCamel>>;

const examboards = {
  aqa: {
    examboard: "AQA",
    examboardId: 1,
    examboardSlug: "aqa",
    examboardDescription: "Assessment and Qualifications Alliance",
    examboardDisplayOrder: 1,
  },
  edexcel: {
    examboard: "Edexcel",
    examboardId: 2,
    examboardSlug: "edexcel",
    examboardDescription: "Edexcel",
    examboardDisplayOrder: 2,
  },
  ocr: {
    examboard: "OCR",
    examboardId: 3,
    examboardSlug: "ocr",
    examboardDescription: "Oxford, Cambridge and RSA Examinations",
    examboardDisplayOrder: 3,
  },
  eduqas: {
    examboard: "Eduqas",
    examboardId: 5,
    examboardSlug: "eduqas",
    examboardDescription: "Eduqas",
    examboardDisplayOrder: 5,
  },
  edexcelb: {
    examboard: "Edexcel B",
    examboardId: 7,
    examboardSlug: "edexcelb",
    examboardDescription: "Edexcel B",
    examboardDisplayOrder: 7,
  },
} satisfies Record<string, Partial<ProgrammeFieldsCamel>>;

const tiers = {
  higher: {
    tier: "higher",
    tierId: 3,
    tierSlug: "higher",
    tierDescription: "Higher",
    tierDisplayOrder: 3,
  },
  foundation: {
    tier: "foundation",
    tierId: 1,
    tierSlug: "foundation",
    tierDescription: "Foundation",
    tierDisplayOrder: 1,
  },
} satisfies Record<string, Partial<ProgrammeFieldsCamel>>;

const pathways = {
  core: {
    pathway: "Core",
    pathwayId: 1,
    pathwaySlug: "core",
    pathwayDescription: "Core",
    pathwayDisplayOrder: 1,
  },
  gcse: {
    pathway: "GCSE",
    pathwayId: 2,
    pathwaySlug: "gcse",
    pathwayDescription: "GCSE",
    pathwayDisplayOrder: 2,
  },
} satisfies Record<string, Partial<ProgrammeFieldsCamel>>;

const noExamboard = {
  examboard: null,
  examboardId: null,
  examboardSlug: null,
  examboardDescription: null,
  examboardDisplayOrder: null,
};
const noTier = {
  tier: null,
  tierId: null,
  tierSlug: null,
  tierDescription: null,
  tierDisplayOrder: null,
};
const noPathway = {
  pathway: null,
  pathwayId: null,
  pathwaySlug: null,
  pathwayDescription: null,
  pathwayDisplayOrder: null,
};

type ProgrammeOptions = {
  examboard?: keyof typeof examboards;
  tier?: keyof typeof tiers;
  pathway?: keyof typeof pathways;
  /** Legacy (pre-2023) programmes carry two extra fields. */
  legacy?: boolean;
  subject?: Partial<ProgrammeFieldsCamel>;
};

const buildProgrammeFields = (
  subjectSlug: keyof typeof subjects,
  { examboard, tier, pathway, legacy, subject }: ProgrammeOptions = {},
): ProgrammeFieldsCamel => ({
  ...year10Fields,
  ...subjects[subjectSlug],
  ...subject,
  ...(examboard ? examboards[examboard] : noExamboard),
  ...(tier ? tiers[tier] : noTier),
  ...(pathway ? pathways[pathway] : noPathway),
  ...(legacy
    ? {
        legacy: "true",
        dataset: "legacy",
      }
    : {}),
});

const programme = (
  programmeSlug: string,
  subjectSlug: keyof typeof subjects,
  options: ProgrammeOptions,
  extra: Pick<PupilSubjectListingData, "isLegacy" | "features" | "actions">,
): PupilSubjectListingData => ({
  programmeSlug,
  baseSlug: `${subjectSlug}-secondary-year-10`,
  yearSlug: "year-10",
  programmeFields: buildProgrammeFields(subjectSlug, options),
  ...extra,
});

export const pupilSubjectsPageFixture: ComponentProps<
  typeof PupilSubjectListing
> = {
  topNav: topNavFixture,
  // Kept in the live response order: the page picks the first non-legacy
  // programme of each subject for its card.
  curriculumData: [
    programme(
      "physical-education-secondary-year-10-core",
      "physical-education",
      { pathway: "core" },
      { isLegacy: false, features: {}, actions: { displayPETitle: true } },
    ),
    programme(
      "religious-education-secondary-year-10-core",
      "religious-education",
      { pathway: "core" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "physical-education-secondary-year-10-gcse-aqa",
      "physical-education",
      { examboard: "aqa", pathway: "gcse" },
      { isLegacy: false, features: {}, actions: { displayPETitle: true } },
    ),
    programme(
      "physical-education-secondary-year-10-gcse-edexcel",
      "physical-education",
      { examboard: "edexcel", pathway: "gcse" },
      { isLegacy: false, features: {}, actions: { displayPETitle: true } },
    ),
    programme(
      "physical-education-secondary-year-10-gcse-ocr",
      "physical-education",
      { examboard: "ocr", pathway: "gcse" },
      { isLegacy: false, features: {}, actions: { displayPETitle: true } },
    ),
    programme(
      "maths-secondary-year-10-higher",
      "maths",
      { tier: "higher" },
      {
        isLegacy: false,
        features: {},
        actions: { relatedSubjectSlugs: ["financial-education"] },
      },
    ),
    programme(
      "citizenship-secondary-year-10-core",
      "citizenship",
      { pathway: "core" },
      {
        isLegacy: false,
        features: {},
        actions: { relatedSubjectSlugs: ["financial-education"] },
      },
    ),
    programme(
      "biology-secondary-year-10-higher-aqa",
      "biology",
      { examboard: "aqa", tier: "higher" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "biology-secondary-year-10-foundation-aqa",
      "biology",
      { examboard: "aqa", tier: "foundation" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "biology-secondary-year-10-higher-edexcel",
      "biology",
      { examboard: "edexcel", tier: "higher" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "biology-secondary-year-10-foundation-edexcel",
      "biology",
      { examboard: "edexcel", tier: "foundation" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "biology-secondary-year-10-higher-ocr",
      "biology",
      { examboard: "ocr", tier: "higher" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "biology-secondary-year-10-foundation-ocr",
      "biology",
      { examboard: "ocr", tier: "foundation" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "chemistry-secondary-year-10-higher-aqa",
      "chemistry",
      { examboard: "aqa", tier: "higher" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "chemistry-secondary-year-10-foundation-aqa",
      "chemistry",
      { examboard: "aqa", tier: "foundation" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "chemistry-secondary-year-10-higher-edexcel",
      "chemistry",
      { examboard: "edexcel", tier: "higher" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "chemistry-secondary-year-10-foundation-edexcel",
      "chemistry",
      { examboard: "edexcel", tier: "foundation" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "chemistry-secondary-year-10-higher-ocr",
      "chemistry",
      { examboard: "ocr", tier: "higher" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "chemistry-secondary-year-10-foundation-ocr",
      "chemistry",
      { examboard: "ocr", tier: "foundation" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "geography-secondary-year-10-aqa",
      "geography",
      { examboard: "aqa" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "combined-science-secondary-year-10-higher-l",
      "combined-science",
      { tier: "higher", legacy: true },
      {
        isLegacy: true,
        features: {},
        actions: { displayExpiringBanner: true },
      },
    ),
    programme(
      "biology-secondary-year-10-l",
      "biology",
      { legacy: true },
      {
        isLegacy: true,
        features: {},
        actions: { displayExpiringBanner: true },
      },
    ),
    programme(
      "maths-secondary-year-10-foundation",
      "maths",
      { tier: "foundation" },
      {
        isLegacy: false,
        features: {},
        actions: { relatedSubjectSlugs: ["financial-education"] },
      },
    ),
    programme(
      "history-secondary-year-10-aqa",
      "history",
      { examboard: "aqa" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "combined-science-secondary-year-10-foundation-l",
      "combined-science",
      { tier: "foundation", legacy: true },
      {
        isLegacy: true,
        features: {},
        actions: { displayExpiringBanner: true },
      },
    ),
    programme(
      "religious-education-secondary-year-10-gcse-aqa",
      "religious-education",
      { examboard: "aqa", pathway: "gcse" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "religious-education-secondary-year-10-gcse-eduqas",
      "religious-education",
      { examboard: "eduqas", pathway: "gcse" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "religious-education-secondary-year-10-gcse-edexcelb",
      "religious-education",
      { examboard: "edexcelb", pathway: "gcse" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "design-technology-secondary-year-10",
      "design-technology",
      {},
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "french-secondary-year-10-aqa",
      "french",
      { examboard: "aqa" },
      { isLegacy: false, features: {}, actions: { displayVocabButton: true } },
    ),
    programme(
      "french-secondary-year-10-edexcel",
      "french",
      { examboard: "edexcel" },
      { isLegacy: false, features: {}, actions: { displayVocabButton: true } },
    ),
    programme(
      "chemistry-secondary-year-10-l",
      "chemistry",
      { legacy: true },
      {
        isLegacy: true,
        features: {},
        actions: { displayExpiringBanner: true },
      },
    ),
    programme(
      "combined-science-secondary-year-10-higher-aqa",
      "combined-science",
      { examboard: "aqa", tier: "higher" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "combined-science-secondary-year-10-foundation-aqa",
      "combined-science",
      { examboard: "aqa", tier: "foundation" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "combined-science-secondary-year-10-higher-edexcel",
      "combined-science",
      { examboard: "edexcel", tier: "higher" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "combined-science-secondary-year-10-foundation-edexcel",
      "combined-science",
      { examboard: "edexcel", tier: "foundation" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "combined-science-secondary-year-10-higher-ocr",
      "combined-science",
      { examboard: "ocr", tier: "higher" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "combined-science-secondary-year-10-foundation-ocr",
      "combined-science",
      { examboard: "ocr", tier: "foundation" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "physics-secondary-year-10-higher-aqa",
      "physics",
      { examboard: "aqa", tier: "higher" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "physics-secondary-year-10-foundation-aqa",
      "physics",
      { examboard: "aqa", tier: "foundation" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "physics-secondary-year-10-higher-edexcel",
      "physics",
      { examboard: "edexcel", tier: "higher" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "physics-secondary-year-10-foundation-edexcel",
      "physics",
      { examboard: "edexcel", tier: "foundation" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "physics-secondary-year-10-higher-ocr",
      "physics",
      { examboard: "ocr", tier: "higher" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "physics-secondary-year-10-foundation-ocr",
      "physics",
      { examboard: "ocr", tier: "foundation" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "spanish-secondary-year-10-aqa",
      "spanish",
      { examboard: "aqa" },
      { isLegacy: false, features: {}, actions: { displayVocabButton: true } },
    ),
    programme(
      "spanish-secondary-year-10-edexcel",
      "spanish",
      { examboard: "edexcel" },
      { isLegacy: false, features: {}, actions: { displayVocabButton: true } },
    ),
    programme(
      "german-secondary-year-10-aqa",
      "german",
      { examboard: "aqa" },
      { isLegacy: false, features: {}, actions: { displayVocabButton: true } },
    ),
    programme(
      "german-secondary-year-10-edexcel",
      "german",
      { examboard: "edexcel" },
      { isLegacy: false, features: {}, actions: { displayVocabButton: true } },
    ),
    programme(
      "citizenship-secondary-year-10-gcse",
      "citizenship",
      { pathway: "gcse" },
      {
        isLegacy: false,
        features: {},
        actions: { relatedSubjectSlugs: ["financial-education"] },
      },
    ),
    programme(
      "financial-education-secondary-year-10",
      "financial-education",
      {},
      { isLegacy: false, features: { nonCurriculum: true }, actions: null },
    ),
    programme(
      "computing-secondary-year-10-gcse-aqa",
      "computing",
      {
        examboard: "aqa",
        pathway: "gcse",
        subject: { subject: "Computer Science" },
      },
      {
        isLegacy: false,
        features: {},
        actions: {
          optOut: ["pupilProgrammeListingQuery"],
          overridePathway: "GCSE CS",
          programmeFieldOverrides: { subject: "Computer Science" },
        },
      },
    ),
    programme(
      "computing-secondary-year-10-gcse-ocr",
      "computing",
      {
        examboard: "ocr",
        pathway: "gcse",
        subject: { subject: "Computer Science" },
      },
      {
        isLegacy: false,
        features: {},
        actions: {
          optOut: ["pupilProgrammeListingQuery"],
          overridePathway: "GCSE CS",
          programmeFieldOverrides: { subject: "Computer Science" },
        },
      },
    ),
    programme(
      "history-secondary-year-10-edexcel",
      "history",
      { examboard: "edexcel" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "geography-secondary-year-10-edexcelb",
      "geography",
      { examboard: "edexcelb" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "art-secondary-year-10",
      "art",
      {},
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "english-secondary-year-10-aqa",
      "english",
      { examboard: "aqa" },
      {
        isLegacy: false,
        features: {},
        actions: {
          exclusions: ["curriculum"],
          subjectCategoryActions: {
            allDisabled: true,
            defaultCategoryId: 19,
            groupBySubjectcategory: true,
          },
        },
      },
    ),
    programme(
      "english-secondary-year-10-eduqas",
      "english",
      { examboard: "eduqas" },
      {
        isLegacy: false,
        features: {},
        actions: {
          exclusions: ["curriculum"],
          subjectCategoryActions: {
            allDisabled: true,
            defaultCategoryId: 19,
            groupBySubjectcategory: true,
          },
        },
      },
    ),
    programme(
      "english-secondary-year-10-edexcel",
      "english",
      { examboard: "edexcel" },
      {
        isLegacy: false,
        features: {},
        actions: {
          exclusions: ["curriculum"],
          subjectCategoryActions: {
            allDisabled: true,
            defaultCategoryId: 19,
            groupBySubjectcategory: true,
          },
        },
      },
    ),
    programme(
      "computing-secondary-year-10-core",
      "computing",
      { pathway: "core" },
      { isLegacy: false, features: {}, actions: null },
    ),
    programme(
      "rshe-pshe-secondary-year-10",
      "rshe-pshe",
      {},
      { isLegacy: false, features: {}, actions: null },
    ),
  ],
};
