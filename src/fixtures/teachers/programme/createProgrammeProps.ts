import type { ProgrammePageProps } from "@/app/(core)/teachers/programmes/[slug]/[tab]/Components/ProgrammeView";
import type { CurriculumUnitsTabData } from "@/node-lib/curriculum-api-2023";
import { createUnit } from "@/fixtures/curriculum/unit";
import {
  createDownloadsData,
  formatCurriculumUnitsData,
} from "@/pages-helpers/curriculum/docx/tab-helpers";
import type { Unit, UnitOption } from "@/utils/curriculum/types";

type UnitLesson = NonNullable<Unit["lessons"]>[number];

export type CompactLesson = [slug: string, title: string] | UnitLesson;

const toLesson = (lesson: CompactLesson): UnitLesson =>
  Array.isArray(lesson)
    ? { slug: lesson[0], title: lesson[1], _state: "published" }
    : lesson;

export type CompactUnit = Pick<Unit, "slug" | "title" | "year"> & {
  lessons: CompactLesson[];
} & Partial<Omit<Unit, "slug" | "title" | "year" | "lessons">>;

export const unitOption = (
  option: Pick<UnitOption, "title" | "slug" | "unitvariant_id" | "state">,
  lessons: CompactLesson[],
): UnitOption => ({
  connection_prior_unit_description: null,
  connection_future_unit_description: null,
  connection_prior_unit_title: null,
  connection_future_unit_title: null,
  description: null,
  why_this_why_now: null,
  ...option,
  lessons: lessons.map(toLesson),
});

type CreateProgrammePropsOptions = {
  subjectSlug: Unit["subject_slug"];
  subjectTitle: Unit["subject"];
  phaseSlug: "primary" | "secondary";
  unitDefaults?: Partial<Unit>;
  units: CompactUnit[];
  subjectPhaseSanityData: ProgrammePageProps["subjectPhaseSanityData"];
  overrides?: Partial<ProgrammePageProps>;
};

export function createProgrammeProps({
  subjectSlug,
  subjectTitle,
  phaseSlug,
  unitDefaults,
  units,
  subjectPhaseSanityData,
  overrides,
}: CreateProgrammePropsOptions): ProgrammePageProps {
  const phaseTitle = phaseSlug === "primary" ? "Primary" : "Secondary";

  const fullUnits: Unit[] = units.map(({ lessons, ...rest }, index) =>
    createUnit({
      subject: subjectTitle,
      subject_slug: subjectSlug,
      phase: phaseTitle,
      phase_slug: phaseSlug,
      pathway: null,
      pathway_slug: null,
      order: index + 1,
      planned_number_of_lessons: lessons.length,
      ...unitDefaults,
      ...rest,
      lessons: lessons.map(toLesson),
    }),
  );

  const unitsData = { units: fullUnits } as CurriculumUnitsTabData;

  return {
    subjectPhaseSlug: `${subjectSlug}-${phaseSlug}`,
    curriculumSelectionSlugs: {
      subjectSlug,
      phaseSlug,
      ks4OptionSlug: null,
    },
    curriculumSelectionTitles: {
      subjectTitle,
      phaseTitle,
      examboardTitle: undefined,
    },
    curriculumUnitsFormattedData: formatCurriculumUnitsData(unitsData),
    curriculumDownloadsTabData: createDownloadsData(fullUnits),
    curriculumCMSInfo: null,
    subjectPhaseSanityData,
    ks4Options: [],
    ks4OptionFilterDimensions: {},
    nonCurriculum: false,
    mvRefreshTime: 1767225600000,
    tabSlug: "units",
    implementationGuides: {},
    fileSizes: [],
    activeFlags: [],
    ...overrides,
  };
}
