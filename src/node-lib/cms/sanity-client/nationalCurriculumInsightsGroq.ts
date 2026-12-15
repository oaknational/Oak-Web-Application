import type { Params } from "./cmsMethods";
import { parseResults } from "./parseResults";

import {
  nationalCurriculumInsightsHubSchema,
  type NationalCurriculumInsightsHub,
  nationalCurriculumInsightsGuidancePageSchema,
  type NationalCurriculumInsightsGuidancePage,
  nationalCurriculumInsightsSubjectSchema,
  type NationalCurriculumInsightsSubject,
} from "@/common-lib/cms-types/nationalCurriculumInsights";
import getServerConfig from "@/node-lib/getServerConfig";

const imageProjection = `{
  altText,
  isPresentational,
  asset->{
    _id,
    url
  },
  hotspot
}`;

// Match the resolved reference shape used by Oak's shared Portable Text renderer.
// Resolving in GROQ keeps linked documents in the same published/draft perspective
// as the page, rather than making a separate published-only GraphQL request.
export const insightsPortableTextProjection = `[]{
  ...,
  _type == "block" => {
    "markDefs": markDefs[]{
      ...,
      _type == "internalLink" => {
        "reference": reference->{
          "id": _id,
          "contentType": _type,
          "slug": slug.current,
          title,
          file { asset->{ extension, size, url } }
        }
      }
    }
  }
}`;

const moduleProjection = `
  "__typename": select(
    _type == "nationalCurriculumInsightsHeroSection" => "NationalCurriculumInsightsHeroSection",
    _type == "nationalCurriculumInsightsHeaderSection" => "NationalCurriculumInsightsHeaderSection",
    _type == "nationalCurriculumInsightsOverviewSection" => "NationalCurriculumInsightsOverviewSection",
    _type == "nationalCurriculumInsightsPhaseCardsSection" => "NationalCurriculumInsightsPhaseCardsSection",
    _type == "nationalCurriculumInsightsKeyStageCardsSection" => "NationalCurriculumInsightsKeyStageCardsSection",
    _type == "nationalCurriculumInsightsPromotionalHeadingSection" => "NationalCurriculumInsightsPromotionalHeadingSection",
    _type == "nationalCurriculumInsightsPhaseNavigationSection" => "NationalCurriculumInsightsPhaseNavigationSection",
    _type == "nationalCurriculumInsightsSubjectNavigationSection" => "NationalCurriculumInsightsSubjectNavigationSection",
    _type == "nationalCurriculumInsightsSubjectLinksSection" => "NationalCurriculumInsightsSubjectLinksSection",
    _type == "nationalCurriculumInsightsNewsletterSection" => "NationalCurriculumInsightsNewsletterSection",
    _type == "nationalCurriculumInsightsFaqSection" => "NationalCurriculumInsightsFaqSection",
    _type == "nationalCurriculumInsightsChangesSection" => "NationalCurriculumInsightsChangesSection",
    _type == "nationalCurriculumInsightsUnchangedSection" => "NationalCurriculumInsightsUnchangedSection",
    _type == "nationalCurriculumInsightsChecklistSection" => "NationalCurriculumInsightsChecklistSection",
    _type == "nationalCurriculumInsightsPreparationSection" => "NationalCurriculumInsightsPreparationSection",
    _type == "nationalCurriculumInsightsRichTextSection" => "NationalCurriculumInsightsRichTextSection",
    _type == "nationalCurriculumInsightsConfidenceSection" => "NationalCurriculumInsightsConfidenceSection",
    _type == "nationalCurriculumInsightsImageTextSection" => "NationalCurriculumInsightsImageTextSection",
    _type == "nationalCurriculumInsightsGuidanceIntroSection" => "NationalCurriculumInsightsGuidanceIntroSection",
    _type == "nationalCurriculumInsightsVideoCardsSection" => "NationalCurriculumInsightsVideoCardsSection",
    _type == "nationalCurriculumInsightsQuoteSection" => "NationalCurriculumInsightsQuoteSection",
    _type == "nationalCurriculumInsightsTableSection" => "NationalCurriculumInsightsTableSection",
    _type == "nationalCurriculumInsightsDownloadSection" => "NationalCurriculumInsightsDownloadSection"
  ),
  heading,
  linkFromSubjectOverview,
  audience,
  mobileHeading,
  headingStyle,
  variant,
  overviewLabel,
  primaryLabel,
  secondaryLabel,
  phases,
  primaryHeading,
  secondaryHeading,
  _type == "nationalCurriculumInsightsSubjectLinksSection" => {
    "links": coalesce((*[_type == "nationalCurriculumInsightsHub" && _id in ["nationalCurriculumInsightsHub", "drafts.nationalCurriculumInsightsHub"]] | order(_updatedAt desc))[0].subjectOverviewLinks[defined(subject->_id)]{
      title,
      "subjectSlug": subject->slug.current,
      iconName
    }, [])
  },
  _type == "nationalCurriculumInsightsImageTextSection" => {
    "video": video->{
      title,
      "transcript": transcript${insightsPortableTextProjection},
      video { asset->{ assetId, playbackId, thumbTime } }
    }
  },
  introduction,
  benefitsHeading,
  benefits,
  "privacyPortableText": privacyText${insightsPortableTextProjection},
  buttonLabel,
  barHeading,
  barCtaLabel,
  detailsHeading,
  downloadsHeading,
  downloadsIntroduction,
  downloadButtonLabel,
  illustration ${imageProjection},
  "bodyPortableText": body${insightsPortableTextProjection},
  "contentPortableText": content${insightsPortableTextProjection},
  "introductionPortableText": introduction${insightsPortableTextProjection},
  lastUpdatedAt,
  imagePosition,
  mirrorImage,
  background,
  ctaLabel,
  _type == "nationalCurriculumInsightsConfidenceSection" => {
    cta {
      label,
      linkType,
      external,
      anchor,
      "internal": internal->{
        "id": _id,
        "contentType": _type,
        "slug": slug.current,
        file { asset->{ extension, size, url } }
      }
    }
  },
  "ctaHref": select(
    (ctaHref match "/curriculum-change-explained/guidance*" || ctaHref match "/teachers/national-curriculum-insights/guidance*") &&
      !defined(*[_type == "nationalCurriculumInsightsGuidancePage" && _id in ["nationalCurriculumInsightsGuidancePage", "drafts.nationalCurriculumInsightsGuidancePage"]][0]._id) => null,
    ctaHref in ["/teachers/national-curriculum-insights", "/curriculum-change-explained"] &&
      !defined(*[_type == "nationalCurriculumInsightsHub" && _id in ["nationalCurriculumInsightsHub", "drafts.nationalCurriculumInsightsHub"]][0]._id) => null,
    ctaHref
  ),
  statusLabel,
  "quote": select(
    _type == "nationalCurriculumInsightsOverviewSection" => quote{
      quote,
      attribution,
      role,
      image ${imageProjection}
    },
    quote
  ),
  attribution,
  role,
  "image": select(
    _type in [
      "nationalCurriculumInsightsHeroSection",
      "nationalCurriculumInsightsImageTextSection",
      "nationalCurriculumInsightsGuidanceIntroSection",
      "nationalCurriculumInsightsQuoteSection",
      "nationalCurriculumInsightsPreparationSection"
    ] => image ${imageProjection}
  ),
  changes[]{
    "id": _key,
    title,
    whyItMatters,
    "detailPortableText": detail${insightsPortableTextProjection}
  },
  steps[]{"id":_key,text},
  items[]{
    "id": _key,
    "contentPortableText": content${insightsPortableTextProjection},
    question,
    "answerPortableText": answer${insightsPortableTextProjection}
  },
  cards[]{
    phase,
    keyStage,
    heading,
    linkLabel,
    ^._type == "nationalCurriculumInsightsVideoCardsSection" => {
      description,
      videoUrl,
      duration,
      image ${imageProjection}
    }
  },
  "posts": posts[defined(@->_id)]->{
    "id": _id,
    title,
    summary,
    "slug": slug.current,
    "image": mainImage ${imageProjection},
    "video": content[_type == "reference" && @->_type == "video"][0]->{
      title,
      captions,
      "transcript": transcript${insightsPortableTextProjection},
      video {
        asset->{
          assetId,
          playbackId,
          thumbTime
        }
      }
    }
  },
  table {
    rows[]{cells}
  }
`;

const modulesProjection = `modules[]{
  ${moduleProjection},
  _type == "nationalCurriculumInsightsArticleSection" => {
    "__typename": "NationalCurriculumInsightsArticleSection",
    sections[]{
      ${moduleProjection},
      "id": _key,
      navigationLabel
    }
  }
}`;

const pageSummaryProjection = `{
  "id": _id,
  pageType,
  title,
  "availableKeyStages": coalesce(keyStages[defined(page->_id)].keyStage, [])
}`;

const pageContentProjection = `
  title,
  summary,
  seo { title, description, canonicalURL },
  ${modulesProjection}
`;

const keyStagePageProjection = `{
  "id": _id,
  "pageType": "keyStage",
  keyStage,
  ${pageContentProjection}
}`;

const pageProjection = `{
  "id": _id,
  pageType,
  downloadLayout,
  "expectedKeyStages": coalesce(keyStages[].keyStage, []),
  "keyStages": coalesce(keyStages[defined(page->_id)]{
    keyStage,
    label,
    "page": page->${keyStagePageProjection}
  }, []),
  ${pageContentProjection}
}`;

export const nationalCurriculumInsightsHubQuery = `
  *[
    _type == "nationalCurriculumInsightsHub" &&
    _id in [$hubId, $draftHubId]
  ] | order(_updatedAt desc)[0] {
    "id": _id,
    "phaseLinks": coalesce(phaseLinks[
      defined(subject->_id) && phase in subject->tabs[defined(page->_id)].kind &&
      (!defined(keyStage) || keyStage in subject->tabs[kind == ^.phase][0].page->keyStages[defined(page->_id)].keyStage)
    ]{
      title,
      phase,
      iconName,
      keyStage,
      "subjectSlug": subject->slug.current
    }, []),
    "subjects": coalesce(subjects[defined(@->_id)]->{
      "id": _id,
      title,
      slug,
      illustration ${imageProjection},
      curriculumSubjectSlugs,
      "tabs": coalesce(tabs[defined(page->_id)]{
        kind,
        label,
        "page": page->${pageSummaryProjection}
      }, [])
    }, []),
    ${pageContentProjection}
  }
`;

export const nationalCurriculumInsightsSubjectBySlugQuery = `
  *[
    _type == "nationalCurriculumInsightsSubject" &&
    slug.current == $subjectSlug
  ] | order(_updatedAt desc)[0] {
    "id": _id,
    "pageType": "overview",
    slug,
    illustration ${imageProjection},
    curriculumSubjectSlugs,
    "tabs": coalesce(tabs[defined(page->_id)]{
      kind,
      label,
      "page": page->${pageProjection}
    }, []),
    ${pageContentProjection}
  }
`;

export const nationalCurriculumInsightsGuidancePageQuery = `
  *[
    _type == "nationalCurriculumInsightsGuidancePage" &&
    _id in [$guidanceId, $draftGuidanceId]
  ] | order(_updatedAt desc)[0] {
    "id": _id,
    "pageType": "guidance",
    ${pageContentProjection}
  }
`;

const getNationalCurriculumInsightsClient = async (previewMode = false) => {
  const { createClient } = await import("@sanity/client");
  const client = createClient({
    projectId: getServerConfig("sanityProjectId"),
    dataset: getServerConfig("sanityDataset"),
    apiVersion: "2026-08-05",
    useCdn: getServerConfig("sanityUseCDN") === "true" && !previewMode,
    token: getServerConfig("sanityGraphqlApiSecret"),
  });

  return {
    client,
    perspective: previewMode ? ("drafts" as const) : ("published" as const),
  };
};

export const getNationalCurriculumInsightsHub = async ({
  previewMode,
}: Params = {}): Promise<NationalCurriculumInsightsHub | null> => {
  const { client, perspective } = await getNationalCurriculumInsightsClient(
    Boolean(previewMode),
  );
  const result = await client.fetch(
    nationalCurriculumInsightsHubQuery,
    {
      hubId: "nationalCurriculumInsightsHub",
      draftHubId: "drafts.nationalCurriculumInsightsHub",
    },
    { perspective },
  );

  if (!result) {
    return null;
  }

  return parseResults(
    nationalCurriculumInsightsHubSchema,
    result,
    perspective === "drafts",
  );
};

export const getNationalCurriculumInsightsSubjectBySlug = async (
  subjectSlug: string,
  { previewMode }: Params = {},
): Promise<NationalCurriculumInsightsSubject | null> => {
  const { client, perspective } = await getNationalCurriculumInsightsClient(
    Boolean(previewMode),
  );
  const result = await client.fetch(
    nationalCurriculumInsightsSubjectBySlugQuery,
    { subjectSlug },
    { perspective },
  );

  if (!result) {
    return null;
  }

  return parseResults(
    nationalCurriculumInsightsSubjectSchema,
    result,
    perspective === "drafts",
  );
};

export const getNationalCurriculumInsightsGuidancePage = async ({
  previewMode,
}: Params = {}): Promise<NationalCurriculumInsightsGuidancePage | null> => {
  const { client, perspective } = await getNationalCurriculumInsightsClient(
    Boolean(previewMode),
  );
  const result = await client.fetch(
    nationalCurriculumInsightsGuidancePageQuery,
    {
      guidanceId: "nationalCurriculumInsightsGuidancePage",
      draftGuidanceId: "drafts.nationalCurriculumInsightsGuidancePage",
    },
    { perspective },
  );

  if (!result) {
    return null;
  }

  return parseResults(
    nationalCurriculumInsightsGuidancePageSchema,
    result,
    perspective === "drafts",
  );
};
