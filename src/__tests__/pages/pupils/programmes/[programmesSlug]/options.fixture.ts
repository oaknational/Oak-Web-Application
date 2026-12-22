import type { ProgrammeFieldsCamel } from "@oaknational/oak-curriculum-schema";

import type { PupilViewsProgrammeListingProps } from "@/components/PupilViews/PupilProgrammeListing/PupilProgrammeListing.view";
import type { PupilProgrammeListingData } from "@/node-lib/curriculum-api-2023/queries/pupilProgrammeListing/pupilProgrammeListing.schema";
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
  "combined-science": {
    subject: "Combined science",
    subjectId: 10,
    subjectSlug: "combined-science",
    subjectDescription: "KS4",
    subjectDisplayOrder: 36,
    subjectParent: "Science",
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

const pathways = {} satisfies Record<string, Partial<ProgrammeFieldsCamel>>;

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
  extra: Omit<
    PupilProgrammeListingData,
    "programmeSlug" | "yearSlug" | "programmeFields"
  >,
): PupilProgrammeListingData => ({
  programmeSlug,
  yearSlug: "year-10",
  programmeFields: buildProgrammeFields(subjectSlug, options),
  ...extra,
});

const programmes: PupilProgrammeListingData[] = [
  programme(
    "combined-science-secondary-year-10-higher-l",
    "combined-science",
    { tier: "higher", legacy: true },
    {},
  ),
  programme(
    "combined-science-secondary-year-10-foundation-l",
    "combined-science",
    { tier: "foundation", legacy: true },
    {},
  ),
  programme(
    "combined-science-secondary-year-10-higher-aqa",
    "combined-science",
    { examboard: "aqa", tier: "higher" },
    {},
  ),
  programme(
    "combined-science-secondary-year-10-foundation-aqa",
    "combined-science",
    { examboard: "aqa", tier: "foundation" },
    {},
  ),
  programme(
    "combined-science-secondary-year-10-higher-edexcel",
    "combined-science",
    { examboard: "edexcel", tier: "higher" },
    {},
  ),
  programme(
    "combined-science-secondary-year-10-foundation-edexcel",
    "combined-science",
    { examboard: "edexcel", tier: "foundation" },
    {},
  ),
  programme(
    "combined-science-secondary-year-10-higher-ocr",
    "combined-science",
    { examboard: "ocr", tier: "higher" },
    {},
  ),
  programme(
    "combined-science-secondary-year-10-foundation-ocr",
    "combined-science",
    { examboard: "ocr", tier: "foundation" },
    {},
  ),
];

export const pupilOptionsPageFixture: PupilViewsProgrammeListingProps = {
  topNav: topNavFixture,
  programmes,
  baseSlug: "combined-science-secondary-year-10",
  yearSlug: "year-10",
  examboardSlug: null,
  examboards: [
    {
      factor: "AQA",
      factorSlug: "aqa",
      factorDisplayOrder: 1,
      factorDescription: "Assessment and Qualifications Alliance",
      isLegacy: false,
    },
    {
      factor: "Edexcel",
      factorSlug: "edexcel",
      factorDisplayOrder: 2,
      factorDescription: "Edexcel",
      isLegacy: false,
    },
    {
      factor: "OCR",
      factorSlug: "ocr",
      factorDisplayOrder: 3,
      factorDescription: "Oxford, Cambridge and RSA Examinations",
      isLegacy: false,
    },
  ],
  tiers: [
    {
      factor: "higher",
      factorSlug: "higher",
      factorDisplayOrder: 3,
      factorDescription: "Higher",
      isLegacy: false,
    },
    {
      factor: "foundation",
      factorSlug: "foundation",
      factorDisplayOrder: 1,
      factorDescription: "Foundation",
      isLegacy: false,
    },
  ],
  pathways: [],
  pathwaySlug: null,
};
