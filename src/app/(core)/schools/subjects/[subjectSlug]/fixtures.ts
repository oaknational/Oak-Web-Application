import { portableTextFromString } from "@/__tests__/__helpers__/cms";

export const fixture = {
  subjectSlug: "maths",
  blocks: [
    {
      _key: "0182a5023007",
      __typename: "SubjectPageHeader",
      bodyRaw: portableTextFromString("HEADER_BODY"),
      video: {
        title: "Curriculum Conversations (Episode 1)",
        transcript: [],
        video: {
          asset: {
            assetId: "1I9BoBJnlvgYlaLUv438EzLAEcyvsR01wnAyaGhhFmhA",
            playbackId: "H7bRJNoM1QuCn6LPM2UYlwAkc00yd02x9NCtsGyJ9i8Jc",
            thumbTime: null,
          },
        },
      },
      videoDescription: "test",
    },
    {
      _key: "69cd118300e6",
      __typename: "SubjectPageIntroducingOurSubjectCurriculum",
      bodyRaw: portableTextFromString("INTRODUCING_BODY"),
      image: {
        altText: null,
        isPresentational: true,
        asset: {
          _id: "image-3c48070cafbcfbf8164a0bf315a43263fa91cc41-3410x2234-png",
          url: "https://cdn.sanity.io/images/cuvjke51/production/3c48070cafbcfbf8164a0bf315a43263fa91cc41-3410x2234.png",
        },
        hotspot: null,
      },
      logo: {
        altText: null,
        isPresentational: true,
        asset: {
          _id: "image-5242d69f67f1cfef2d6975ddf8469161830df77a-3992x3065-png",
          url: "https://cdn.sanity.io/images/cuvjke51/production/5242d69f67f1cfef2d6975ddf8469161830df77a-3992x3065.png",
        },
        hotspot: null,
      },
    },
    {
      _key: "6a887ac43d32",
      __typename: "SubjectPageExploreTheSubjectCurriculum",
      bodyRaw: portableTextFromString("EXPLORE_BODY"),
      enablePrimaryBody: true,
      primaryBodyRaw: portableTextFromString("PRIMARY_BODY"),
      enableSecondaryBody: true,
      secondaryBodyRaw: portableTextFromString("SECONDARY_BODY"),
    },
    {
      _key: "217bb8df5d39",
      __typename: "SubjectPageCaseStudies",
      caseStudies: [
        {
          title:
            "How Preston Park Primary School is building teacher confidence in design and technology with Oak",
          slug: {
            current:
              "how-preston-park-primary-school-is-building-teacher-confidence-in-design-and-technology-with-oak",
          },
          image: {
            altText: null,
            isPresentational: true,
            asset: {
              _id: "image-cc25a34dd3fb5f57b5aa2a5d204710721d94ab70-2999x2000-jpg",
              url: "https://cdn.sanity.io/images/cuvjke51/production/cc25a34dd3fb5f57b5aa2a5d204710721d94ab70-2999x2000.jpg",
            },
            hotspot: null,
          },
          tag: "primary",
          video: null,
        },
        {
          title:
            "How Oak's maths curriculum is helping to reduce teachers' planning time by a couple of hours a week",
          slug: {
            current:
              "how-oak-s-maths-curriculum-is-helping-to-reduce-teachers-planning-time-by-a-couple-of-hours-a-week",
          },
          image: {
            altText: null,
            isPresentational: true,
            asset: {
              _id: "image-133d92d4f0c9d16e8cbd502e5a187ad25a61519d-3255x2253-png",
              url: "https://cdn.sanity.io/images/cuvjke51/production/133d92d4f0c9d16e8cbd502e5a187ad25a61519d-3255x2253.png",
            },
            hotspot: null,
          },
          tag: "primary",
          video: {
            title:
              "How Oak's maths curriculum is helping to reduce teachers' planning time by a couple of hours a week",
          },
        },
      ],
    },
    {
      _key: "8b432061faac",
      __typename: "SubjectPageFeaturedBlogs",
    },
  ],
  seo: null,
};
