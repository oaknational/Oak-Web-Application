import * as z from "zod";

import {
  documentSchema,
  imageSchema,
  seoSchema,
  slugSchema,
  videoSchema,
} from "./base";
import { CTASchema } from "./cta";
import { portableTextSchema } from "./portableText";

export const nationalCurriculumInsightsPhaseSchema = z.enum([
  "primary",
  "secondary",
]);

export type NationalCurriculumInsightsPhase = z.infer<
  typeof nationalCurriculumInsightsPhaseSchema
>;

export const nationalCurriculumInsightsKeyStageSchema = z.enum([
  "KS1",
  "KS2",
  "KS3",
  "KS4",
]);

export type NationalCurriculumInsightsKeyStage = z.infer<
  typeof nationalCurriculumInsightsKeyStageSchema
>;

export const nationalCurriculumInsightsKeyStageSlugSchema = z.enum([
  "key-stage-1",
  "key-stage-2",
  "key-stage-3",
  "key-stage-4",
]);

export type NationalCurriculumInsightsKeyStageSlug = z.infer<
  typeof nationalCurriculumInsightsKeyStageSlugSchema
>;

export const nationalCurriculumInsightsKeyStagesForPhase = {
  primary: ["KS1", "KS2"],
  secondary: ["KS3", "KS4"],
} as const satisfies Record<
  NationalCurriculumInsightsPhase,
  readonly NationalCurriculumInsightsKeyStage[]
>;

export const nationalCurriculumInsightsKeyStageSlug = (
  keyStage: NationalCurriculumInsightsKeyStage,
): NationalCurriculumInsightsKeyStageSlug =>
  `key-stage-${keyStage.slice(2)}` as NationalCurriculumInsightsKeyStageSlug;

export const nationalCurriculumInsightsKeyStageFromSlug = (
  slug: NationalCurriculumInsightsKeyStageSlug,
): NationalCurriculumInsightsKeyStage =>
  `KS${slug.slice("key-stage-".length)}` as NationalCurriculumInsightsKeyStage;

export const nationalCurriculumInsightsTabKindSchema = z.enum([
  "overview",
  "primary",
  "secondary",
]);

export type NationalCurriculumInsightsTabKind = z.infer<
  typeof nationalCurriculumInsightsTabKindSchema
>;

export const nationalCurriculumInsightsSubjectLookupParamsSchema = z.object({
  subjectSlug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
});

const nationalCurriculumInsightsTableSchema = z.object({
  rows: z.array(z.object({ cells: z.array(z.string()) })).min(1),
});

const nationalCurriculumInsightsHeaderSectionSchema = z.object({
  __typename: z.literal("NationalCurriculumInsightsHeaderSection"),
  heading: z.string().trim().min(1),
  bodyPortableText: portableTextSchema,
  lastUpdatedAt: z.iso.date().nullish(),
});

export type NationalCurriculumInsightsHeaderSection = z.infer<
  typeof nationalCurriculumInsightsHeaderSectionSchema
>;

const nationalCurriculumInsightsHeroSectionSchema = z.object({
  __typename: z.literal("NationalCurriculumInsightsHeroSection"),
  heading: z.string().min(1),
  bodyPortableText: portableTextSchema,
  image: imageSchema.nullable().optional(),
  ctaLabel: z.string().min(1).nullable().optional(),
  ctaHref: z.string().min(1).nullable().optional(),
});

export type NationalCurriculumInsightsHeroSection = z.infer<
  typeof nationalCurriculumInsightsHeroSectionSchema
>;

const nationalCurriculumInsightsQuoteSchema = z.object({
  quote: z.string().min(1),
  attribution: z.string().min(1),
  role: z.string().min(1).nullable().optional(),
  image: imageSchema.nullable().optional(),
});

const nationalCurriculumInsightsOverviewSectionSchema = z.object({
  __typename: z.literal("NationalCurriculumInsightsOverviewSection"),
  heading: z.string().min(1),
  bodyPortableText: portableTextSchema,
  quote: nationalCurriculumInsightsQuoteSchema.nullable().optional(),
});

const nationalCurriculumInsightsPhaseCardSchema = z.object({
  phase: nationalCurriculumInsightsPhaseSchema,
  heading: z.string().min(1),
});

const nationalCurriculumInsightsPhaseCardsSectionSchema = z.object({
  __typename: z.literal("NationalCurriculumInsightsPhaseCardsSection"),
  cards: z.array(nationalCurriculumInsightsPhaseCardSchema).min(1).max(2),
});

const nationalCurriculumInsightsKeyStageCardSchema = z.object({
  keyStage: nationalCurriculumInsightsKeyStageSchema,
  heading: z.string().min(1),
});

const nationalCurriculumInsightsKeyStageCardsSectionSchema = z.object({
  __typename: z.literal("NationalCurriculumInsightsKeyStageCardsSection"),
  cards: z.array(nationalCurriculumInsightsKeyStageCardSchema).min(1),
  heading: z.string().nullish(),
  linkFromSubjectOverview: z.boolean().nullish(),
});

const nationalCurriculumInsightsPromotionalHeadingSectionSchema = z.object({
  __typename: z.literal("NationalCurriculumInsightsPromotionalHeadingSection"),
  heading: z.string().min(1),
  variant: z.enum(["explorer", "keyStage"]).nullable().optional(),
});

const nationalCurriculumInsightsPhaseNavigationSectionSchema = z.object({
  __typename: z.literal("NationalCurriculumInsightsPhaseNavigationSection"),
  overviewLabel: z.string().min(1),
  primaryLabel: z.string().min(1),
  secondaryLabel: z.string().min(1),
});

const nationalCurriculumInsightsSubjectNavigationSectionSchema = z.object({
  __typename: z.literal("NationalCurriculumInsightsSubjectNavigationSection"),
  heading: z.string().min(1),
  phases: z.array(nationalCurriculumInsightsPhaseSchema).min(1),
  primaryHeading: z.string().min(1),
  secondaryHeading: z.string().min(1),
});

const nationalCurriculumInsightsNewsletterSectionSchema = z.object({
  __typename: z.literal("NationalCurriculumInsightsNewsletterSection"),
  heading: z.string().min(1),
  introduction: z.string().min(1),
  benefitsHeading: z.string().min(1).nullable().optional(),
  benefits: z.array(z.string().min(1)).min(1),
  illustration: imageSchema,
  privacyPortableText: portableTextSchema,
  buttonLabel: z.string().min(1),
});

const nationalCurriculumInsightsSubjectLinksSectionSchema = z.object({
  __typename: z.literal("NationalCurriculumInsightsSubjectLinksSection"),
  heading: z.string().min(1),
  links: z.array(
    z.object({
      title: z.string().min(1),
      subjectSlug: z.string().min(1),
      iconName: z.string().min(1),
    }),
  ),
});

const nationalCurriculumInsightsFaqSectionSchema = z.object({
  __typename: z.literal("NationalCurriculumInsightsFaqSection"),
  heading: z.string().min(1),
  items: z
    .array(
      z.object({
        question: z.string().min(1),
        answerPortableText: portableTextSchema,
      }),
    )
    .min(1),
});

const nationalCurriculumInsightsChangesSectionSchema = z.object({
  __typename: z.literal("NationalCurriculumInsightsChangesSection"),
  heading: z.string().trim().min(1),
  changes: z
    .array(
      z.object({
        id: z.string().min(1),
        title: z.string().trim().min(1),
        whyItMatters: z.string().trim().min(1),
        detailPortableText: portableTextSchema.refine(
          (blocks) =>
            blocks.some(
              (block) =>
                block?._type === "block" &&
                Array.isArray(block.children) &&
                block.children.some(
                  (child: { text?: string }) =>
                    typeof child?.text === "string" && child.text.trim(),
                ),
            ),
          "Add a non-empty explanation",
        ),
      }),
    )
    .min(2)
    .max(6)
    .refine(
      (changes) => new Set(changes.map(({ id }) => id)).size === changes.length,
      "Each change needs a unique ID",
    ),
});

const nationalCurriculumInsightsUnchangedSectionSchema = z.object({
  __typename: z.literal("NationalCurriculumInsightsUnchangedSection"),
  heading: z.string().trim().min(1),
  contentPortableText: portableTextSchema.refine(
    (blocks) =>
      blocks.some(
        (block) =>
          Array.isArray(block?.children) &&
          block.children.some(
            (child: { text?: string }) =>
              typeof child?.text === "string" && child.text.trim(),
          ),
      ),
    "Add non-empty continuity content",
  ),
});

const nationalCurriculumInsightsChecklistSectionSchema = z.object({
  __typename: z.literal("NationalCurriculumInsightsChecklistSection"),
  audience: z.enum(["teacher", "schoolLeader"]),
  heading: z.string().trim().min(1),
  items: z
    .array(
      z.object({
        id: z.string().min(1),
        contentPortableText: portableTextSchema.refine(
          (blocks) =>
            blocks.some(
              (block) =>
                Array.isArray(block?.children) &&
                block.children.some(
                  (child: { text?: string }) =>
                    typeof child?.text === "string" && child.text.trim(),
                ),
            ),
          "Add a non-empty action",
        ),
      }),
    )
    .min(1)
    .refine(
      (items) => new Set(items.map(({ id }) => id)).size === items.length,
      "Each action needs a unique ID",
    ),
});

const nationalCurriculumInsightsPreparationSectionSchema = z.object({
  __typename: z.literal("NationalCurriculumInsightsPreparationSection"),
  heading: z.string().trim().min(1),
  steps: z
    .array(z.object({ id: z.string().min(1), text: z.string().trim().min(1) }))
    .length(3)
    .refine(
      (steps) => new Set(steps.map((step) => step.id)).size === 3,
      "Every preparation step needs a unique ID",
    ),
  attribution: z.string().trim().min(1),
  role: z.string().trim().min(1),
  image: imageSchema.nullable().optional(),
});
const nationalCurriculumInsightsRichTextSectionSchema = z.object({
  __typename: z.literal("NationalCurriculumInsightsRichTextSection"),
  heading: z.string().min(1),
  headingStyle: z.enum(["section", "detail"]).default("section"),
  contentPortableText: portableTextSchema,
});

const nationalCurriculumInsightsConfidenceSectionSchema = z.object({
  __typename: z.literal("NationalCurriculumInsightsConfidenceSection"),
  heading: z.string().trim().min(1),
  bodyPortableText: portableTextSchema.refine(
    (blocks) =>
      blocks.some(
        (block) =>
          block?._type === "block" &&
          Array.isArray(block.children) &&
          block.children.some(
            (child: { text?: string }) =>
              typeof child?.text === "string" && child.text.trim(),
          ),
      ),
    "Add non-empty preparation content",
  ),
  cta: CTASchema,
});

const nationalCurriculumInsightsImageTextSectionSchema = z
  .object({
    __typename: z.literal("NationalCurriculumInsightsImageTextSection"),
    heading: z.string().min(1),
    bodyPortableText: portableTextSchema,
    image: imageSchema.nullish(),
    video: videoSchema.nullish(),
    imagePosition: z.enum(["left", "right"]),
    mirrorImage: z.boolean().nullable().optional(),
    background: z.enum(["white", "turquoise", "yellow", "green"]),
    ctaLabel: z.string().min(1).nullable().optional(),
    ctaHref: z.string().min(1).nullable().optional(),
  })
  .refine(({ image, video }) => Boolean(image || video), {
    message: "Add an image or video to the editorial section",
  });

const nationalCurriculumInsightsGuidanceIntroSectionSchema = z.object({
  __typename: z.literal("NationalCurriculumInsightsGuidanceIntroSection"),
  heading: z.string().min(1),
  mobileHeading: z.string().nullable().optional(),
  image: imageSchema,
  bodyPortableText: portableTextSchema,
  statusLabel: z.string().min(1).nullable().optional(),
});

const nationalCurriculumInsightsVideoCardsSectionSchema = z
  .object({
    __typename: z.literal("NationalCurriculumInsightsVideoCardsSection"),
    heading: z.string().min(1),
    illustration: imageSchema.nullable().optional(),
    introductionPortableText: portableTextSchema.nullable().optional(),
    posts: z
      .array(
        z.object({
          id: z.string().min(1),
          title: z.string().min(1),
          summary: z.string().min(1),
          slug: z.string().min(1),
          image: imageSchema,
          video: videoSchema.nullable().optional(),
        }),
      )
      .nullish()
      .transform((posts) => posts ?? undefined),
    cards: z
      .array(
        z.object({
          heading: z.string().min(1),
          description: z.string().min(1),
          image: imageSchema,
          videoUrl: z.url(),
          duration: z.string().min(1).nullable().optional(),
        }),
      )
      .nullable()
      .transform((cards) => cards ?? undefined)
      .optional(),
  })
  .refine(
    ({ posts, cards }) => Array.isArray(posts) || Boolean(cards?.length),
    "A video cards section must contain at least one blog post or legacy card",
  );

const nationalCurriculumInsightsQuoteSectionSchema =
  nationalCurriculumInsightsQuoteSchema.extend({
    __typename: z.literal("NationalCurriculumInsightsQuoteSection"),
  });

const nationalCurriculumInsightsTableSectionSchema = z.object({
  __typename: z.literal("NationalCurriculumInsightsTableSection"),
  heading: z.string().min(1),
  table: nationalCurriculumInsightsTableSchema,
});

const nationalCurriculumInsightsDownloadSectionSchema = z.object({
  __typename: z.literal("NationalCurriculumInsightsDownloadSection"),
  barHeading: z.string().min(1),
  barCtaLabel: z.string().min(1),
  detailsHeading: z.string().min(1),
  downloadsHeading: z.string().min(1),
  downloadsIntroduction: z.string().min(1),
  downloadButtonLabel: z.string().min(1),
});

const nationalCurriculumInsightsArticleSectionSchema = z.object({
  __typename: z.literal("NationalCurriculumInsightsArticleSection"),
  sections: z
    .array(
      z.intersection(
        z.discriminatedUnion("__typename", [
          nationalCurriculumInsightsChangesSectionSchema,
          nationalCurriculumInsightsUnchangedSectionSchema,
          nationalCurriculumInsightsChecklistSectionSchema,
          nationalCurriculumInsightsPreparationSectionSchema,
          nationalCurriculumInsightsConfidenceSectionSchema,
        ]),
        z.object({
          id: z.string().min(1),
          navigationLabel: z.string().trim().min(1).nullish(),
        }),
      ),
    )
    .min(1),
});

export const nationalCurriculumInsightsModuleSchema = z.discriminatedUnion(
  "__typename",
  [
    nationalCurriculumInsightsHeroSectionSchema,
    nationalCurriculumInsightsHeaderSectionSchema,
    nationalCurriculumInsightsOverviewSectionSchema,
    nationalCurriculumInsightsPhaseCardsSectionSchema,
    nationalCurriculumInsightsKeyStageCardsSectionSchema,
    nationalCurriculumInsightsPromotionalHeadingSectionSchema,
    nationalCurriculumInsightsPhaseNavigationSectionSchema,
    nationalCurriculumInsightsSubjectNavigationSectionSchema,
    nationalCurriculumInsightsSubjectLinksSectionSchema,
    nationalCurriculumInsightsNewsletterSectionSchema,
    nationalCurriculumInsightsFaqSectionSchema,
    nationalCurriculumInsightsRichTextSectionSchema,
    nationalCurriculumInsightsChecklistSectionSchema,
    nationalCurriculumInsightsChangesSectionSchema,
    nationalCurriculumInsightsUnchangedSectionSchema,
    nationalCurriculumInsightsPreparationSectionSchema,
    nationalCurriculumInsightsConfidenceSectionSchema,
    nationalCurriculumInsightsArticleSectionSchema,
    nationalCurriculumInsightsImageTextSectionSchema,
    nationalCurriculumInsightsGuidanceIntroSectionSchema,
    nationalCurriculumInsightsVideoCardsSectionSchema,
    nationalCurriculumInsightsQuoteSectionSchema,
    nationalCurriculumInsightsTableSectionSchema,
    nationalCurriculumInsightsDownloadSectionSchema,
  ],
);

export type NationalCurriculumInsightsModule = z.infer<
  typeof nationalCurriculumInsightsModuleSchema
>;

export const flattenNationalCurriculumInsightsModules = (
  modules: NationalCurriculumInsightsModule[],
): NationalCurriculumInsightsModule[] =>
  modules.flatMap((module) =>
    module.__typename === "NationalCurriculumInsightsArticleSection"
      ? module.sections
      : [module],
  );

const nationalCurriculumInsightsPageContentSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  seo: seoSchema.nullish(),
  modules: z.array(nationalCurriculumInsightsModuleSchema).min(1),
});

export const nationalCurriculumInsightsKeyStagePageSchema = z.object({
  pageType: z.literal("keyStage"),
  keyStage: nationalCurriculumInsightsKeyStageSchema,
  ...nationalCurriculumInsightsPageContentSchema.shape,
  ...documentSchema.shape,
});

const nationalCurriculumInsightsKeyStagePageReferenceSchema = z
  .object({
    keyStage: nationalCurriculumInsightsKeyStageSchema,
    label: z.string().min(1),
    page: nationalCurriculumInsightsKeyStagePageSchema,
  })
  .superRefine(({ keyStage, page }, context) => {
    if (page.keyStage !== keyStage) {
      context.addIssue({
        code: "custom",
        path: ["page", "keyStage"],
        message: "The referenced page key stage must match its entry",
      });
    }
  });

export const nationalCurriculumInsightsPageSchema = z
  .object({
    pageType: nationalCurriculumInsightsPhaseSchema,
    downloadLayout: z.enum(["phase", "keyStages", "singleKeyStage"]).nullish(),
    keyStages: z.array(nationalCurriculumInsightsKeyStagePageReferenceSchema),
    expectedKeyStages: z
      .array(nationalCurriculumInsightsKeyStageSchema)
      .nullish(),
    ...nationalCurriculumInsightsPageContentSchema.shape,
    ...documentSchema.shape,
  })
  .superRefine(({ id, keyStages, pageType }, context) => {
    if (
      new Set(keyStages.map(({ keyStage }) => keyStage)).size !==
      keyStages.length
    ) {
      context.addIssue({
        code: "custom",
        path: ["keyStages"],
        message: "Key stages must be unique within a phase",
      });
    }

    if (
      new Set(keyStages.map(({ page }) => page.id.replace(/^drafts\./, "")))
        .size !== keyStages.length
    ) {
      context.addIssue({
        code: "custom",
        path: ["keyStages"],
        message: "Every key stage must own a separate page",
      });
    }

    keyStages.forEach(({ keyStage }, index) => {
      if (
        !(
          nationalCurriculumInsightsKeyStagesForPhase[
            pageType
          ] as readonly string[]
        ).includes(keyStage)
      ) {
        context.addIssue({
          code: "custom",
          path: ["keyStages", index, "keyStage"],
          message: `${keyStage} is not valid below ${pageType}`,
        });
      }
    });

    if (!id) {
      context.addIssue({
        code: "custom",
        message: "A phase page requires a stable document id",
      });
    }
  });

export const nationalCurriculumInsightsPageSummarySchema = z.object({
  pageType: nationalCurriculumInsightsPhaseSchema,
  title: z.string().min(1),
  availableKeyStages: z
    .array(nationalCurriculumInsightsKeyStageSchema)
    .nullish(),
  ...documentSchema.shape,
});

const refineSubjectTabs = <
  T extends {
    kind: NationalCurriculumInsightsPhase;
    page: { id: string; pageType: NationalCurriculumInsightsTabKind };
  },
>(
  tabs: T[],
  context: z.RefinementCtx,
) => {
  if (new Set(tabs.map(({ kind }) => kind)).size !== tabs.length) {
    context.addIssue({
      code: "custom",
      message: "Subject phases must be unique",
    });
  }

  if (new Set(tabs.map(({ page }) => page.id)).size !== tabs.length) {
    context.addIssue({
      code: "custom",
      message: "Each subject phase must have its own page",
    });
  }

  tabs.forEach((tab, index) => {
    if (tab.page.pageType !== tab.kind) {
      context.addIssue({
        code: "custom",
        path: [index, "page", "pageType"],
        message: "The referenced page type must match its tab",
      });
    }
  });
};

export const nationalCurriculumInsightsTabSchema = z.object({
  kind: nationalCurriculumInsightsPhaseSchema,
  label: z.string().min(1),
  page: nationalCurriculumInsightsPageSchema,
});

export const nationalCurriculumInsightsTabSummarySchema = z.object({
  kind: nationalCurriculumInsightsPhaseSchema,
  label: z.string().min(1),
  page: nationalCurriculumInsightsPageSummarySchema,
});

export const nationalCurriculumInsightsSubjectSchema = z.object({
  pageType: z.literal("overview"),
  ...nationalCurriculumInsightsPageContentSchema.shape,
  illustration: imageSchema.nullish(),
  slug: slugSchema,
  curriculumSubjectSlugs: z.array(z.string().min(1)).min(1),
  tabs: z
    .array(nationalCurriculumInsightsTabSchema)
    .max(2)
    .superRefine(refineSubjectTabs),
  ...documentSchema.shape,
});

export const nationalCurriculumInsightsSubjectSummarySchema = z.object({
  title: z.string().min(1),
  slug: slugSchema,
  illustration: imageSchema.nullish(),
  curriculumSubjectSlugs: z.array(z.string().min(1)).min(1),
  tabs: z
    .array(nationalCurriculumInsightsTabSummarySchema)
    .max(2)
    .superRefine(refineSubjectTabs),
  ...documentSchema.shape,
});

export const nationalCurriculumInsightsHubSchema = z
  .object({
    ...nationalCurriculumInsightsPageContentSchema.shape,
    subjects: z.array(nationalCurriculumInsightsSubjectSummarySchema),
    phaseLinks: z.array(
      z.object({
        title: z.string().min(1),
        phase: nationalCurriculumInsightsPhaseSchema,
        subjectSlug: z.string().min(1),
        iconName: z.string().nullish(),
        keyStage: nationalCurriculumInsightsKeyStageSchema.nullish(),
      }),
    ),
    ...documentSchema.shape,
  })
  .superRefine(({ subjects }, context) => {
    const subjectIds = subjects.map(({ id }) => id.replace(/^drafts\./, ""));
    const subjectSlugs = subjects.map(({ slug }) => slug);
    const pageIds = subjects.flatMap(({ tabs }) =>
      tabs.map(({ page }) => page.id.replace(/^drafts\./, "")),
    );

    if (new Set(subjectIds).size !== subjectIds.length) {
      context.addIssue({
        code: "custom",
        path: ["subjects"],
        message: "Hub subjects must be unique",
      });
    }

    if (new Set(subjectSlugs).size !== subjectSlugs.length) {
      context.addIssue({
        code: "custom",
        path: ["subjects"],
        message: "Hub subject slugs must be unique",
      });
    }

    if (subjectSlugs.includes("guidance")) {
      context.addIssue({
        code: "custom",
        path: ["subjects"],
        message:
          "The guidance slug is reserved for the practical guidance page",
      });
    }

    if (new Set(pageIds).size !== pageIds.length) {
      context.addIssue({
        code: "custom",
        path: ["subjects"],
        message: "Every subject phase must own a separate page",
      });
    }
  });

export const nationalCurriculumInsightsGuidancePageSchema = z.object({
  pageType: z.literal("guidance"),
  ...nationalCurriculumInsightsPageContentSchema.shape,
  ...documentSchema.shape,
});

export type NationalCurriculumInsightsPage = z.infer<
  typeof nationalCurriculumInsightsPageSchema
>;
export type NationalCurriculumInsightsKeyStagePage = z.infer<
  typeof nationalCurriculumInsightsKeyStagePageSchema
>;
export type NationalCurriculumInsightsSubject = z.infer<
  typeof nationalCurriculumInsightsSubjectSchema
>;
export type NationalCurriculumInsightsHub = z.infer<
  typeof nationalCurriculumInsightsHubSchema
>;
export type NationalCurriculumInsightsGuidancePage = z.infer<
  typeof nationalCurriculumInsightsGuidancePageSchema
>;
