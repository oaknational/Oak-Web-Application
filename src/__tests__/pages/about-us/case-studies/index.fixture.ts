import type { AboutUsCaseStudyLibraryPageProps } from "@/pages/about-us/case-studies";
import type { CaseStudy } from "@/common-lib/cms-types/caseStudy";
import { topNavFixture } from "@/node-lib/curriculum-api-2023/fixtures/topNav.fixture";
import { mockImageAsset } from "@/__tests__/__helpers__/cms";

/*
 * Titles, tags and slugs copied from the live page. Only the card fields are
 * included: the full case study bodies (which name real people) aren't rendered here.
 */
export const caseStudiesFixture: CaseStudy[] = [
  {
    title:
      "How Wessex Learning Trust are using Oak to help implement their locally agreed syllabus for RE ",
    tag: "primary",
    slug: {
      current:
        "how-wessex-learning-trust-are-using-oak-to-help-implement-their-locally-agreed-syllabus-for-re",
    },
    image: {
      ...mockImageAsset("casestudy1"),
      altText: null,
      isPresentational: true,
    },
    publishedAt: "2026-12-16",
  },
  {
    title:
      "How Beeston Hill St. Luke’s is bringing computing concepts to life with Oak",
    tag: "primary",
    slug: {
      current:
        "how-beeston-hill-st-luke-s-is-bringing-computing-concepts-to-life-with-oak",
    },
    image: {
      ...mockImageAsset("casestudy2"),
      altText: null,
      isPresentational: true,
    },
    publishedAt: "2026-12-09",
  },
  {
    title:
      "How Ormiston Cliff Primary Park Academy is adapting Oak's primary science curriculum to support consistent, confident teaching",
    tag: "primary",
    slug: {
      current:
        "how-ormiston-cliff-primary-park-academy-is-adapting-oak-s-primary-science-curriculum-to-support-consistent-confident-teaching",
    },
    image: {
      ...mockImageAsset("casestudy3"),
      altText: null,
      isPresentational: true,
    },
    publishedAt: "2026-12-08",
  },
  {
    title:
      "How Preston Park Primary School is building teacher confidence in design and technology with Oak",
    tag: "primary",
    slug: {
      current:
        "how-preston-park-primary-school-is-building-teacher-confidence-in-design-and-technology-with-oak",
    },
    image: {
      ...mockImageAsset("casestudy4"),
      altText: null,
      isPresentational: true,
    },
    publishedAt: "2026-11-05",
  },
  {
    title:
      "How Homefields Primary School is helping more pupils engage in physical education with Oak",
    tag: "primary",
    slug: {
      current:
        "how-homefields-primary-school-is-helping-more-pupils-engage-in-physical-education-with-oak",
    },
    image: {
      ...mockImageAsset("casestudy5"),
      altText: null,
      isPresentational: true,
    },
    publishedAt: "2026-11-04",
  },
  {
    title:
      "How Lift Schools are using Oak to build strong foundations for language learning",
    tag: "secondary",
    slug: {
      current:
        "how-lift-schools-are-using-oak-to-build-strong-foundations-for-language-learning",
    },
    image: {
      ...mockImageAsset("casestudy6"),
      altText: null,
      isPresentational: true,
    },
    publishedAt: "2026-10-07",
  },
  {
    title:
      "How Learning in Harmony Trust is using Oak to align RSHE across its diverse primary schools",
    tag: "primary",
    slug: {
      current:
        "how-learning-in-harmony-trust-is-using-oak-to-align-rshe-across-its-diverse-primary-schools",
    },
    image: {
      ...mockImageAsset("casestudy7"),
      altText: null,
      isPresentational: true,
    },
    publishedAt: "2026-09-24",
  },
  {
    title:
      "Raising ambition and inspiring a love for language with Oak's English curriculum",
    tag: "primary",
    slug: {
      current:
        "raising-ambition-and-inspiring-a-love-for-language-with-oak-s-english-curriculum",
    },
    image: {
      ...mockImageAsset("casestudy8"),
      altText: null,
      isPresentational: true,
    },
    publishedAt: "2026-08-17",
  },
  {
    title:
      "How Oak's maths curriculum is helping to reduce teachers' planning time by a couple of hours a week",
    tag: "primary",
    slug: {
      current:
        "how-oak-s-maths-curriculum-is-helping-to-reduce-teachers-planning-time-by-a-couple-of-hours-a-week",
    },
    image: {
      ...mockImageAsset("casestudy9"),
      altText: null,
      isPresentational: true,
    },
    publishedAt: "2026-08-17",
  },
  {
    title:
      "Giving teachers a starting point with safe, curriculum-aligned AI tools",
    tag: "primary",
    slug: {
      current:
        "giving-teachers-a-starting-point-with-safe-curriculum-aligned-ai-tools",
    },
    image: {
      ...mockImageAsset("casestudy10"),
      altText: null,
      isPresentational: true,
    },
    publishedAt: "2026-08-17",
  },
];

export const caseStudiesPageFixture: AboutUsCaseStudyLibraryPageProps = {
  topNav: topNavFixture,
  pageData: { caseStudies: caseStudiesFixture },
};
