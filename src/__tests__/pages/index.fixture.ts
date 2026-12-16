import type { HomePageProps } from "@/pages/index";
import type { SerializedPost } from "@/pages-helpers/home/getBlogPosts";
import { topNavFixture } from "@/node-lib/curriculum-api-2023/fixtures/topNav.fixture";
import curriculumPhaseOptions from "@/browser-lib/fixtures/curriculumPhaseOptions";
import { portableTextFromString } from "@/__tests__/__helpers__/cms";

export const mockPosts = [
  {
    id: "1",
    type: "blog-post",
    title: "Some blog post",
    slug: "some-blog-post",
    date: new Date("2021-12-01").toISOString(),
    category: { title: "Some category", slug: "some-category" },
  },
  {
    id: "2",
    type: "blog-post",
    title: "Some other post",
    slug: "some-other-post",
    date: new Date("2021-12-01").toISOString(),
    category: { title: "Some category", slug: "some-category" },
  },
] as SerializedPost[];

export const props: HomePageProps = {
  pageData: {
    id: "",
    displayTopBanner: true,
    topBanner: {
      displayNewTag: true,
      messagePortableText: [
        {
          _key: "967be59f8853",
          _type: "block",
          children: [
            {
              _key: "24221de4ae210",
              _type: "span",
              marks: [],
              text: "Oak is now used in 72% of schools",
            },
          ],
          markDefs: [],
          style: "normal",
        },
      ],
      displayCta: true,
      cta: {
        label: "Explore our impact",
        linkType: "internal",
        external: null,
        internal: "/about-us/oaks-impact",
      },
      backgroundColor: "bg-decorative2-main",
    },
    heading: "",
    intro: {
      mediaType: "video",
      title: "We're here to support great teaching",
      bodyPortableText: portableTextFromString(
        "Whether you’re creating new lessons, refreshing your approach, or solving a last-minute challenge, our resources give you a strong foundation that means you get there faster.",
      ),
      alignMedia: "left",
      video: {
        title: "intro video",
        transcript: portableTextFromString("intro video transcript"),
        video: {
          asset: {
            assetId: "",
            playbackId: "",
            thumbTime: null,
          },
        },
      },
    },
    summaryPortableText: portableTextFromString("Some summary text"),
    notification: { enabled: false },
    sidebarCard2: {
      title: "",
      bodyPortableText: portableTextFromString("body portable text"),
    },
    campaignPromoBanner: {
      headingPortableTextWithPromo: portableTextFromString(
        "Support for the revised national curriculum",
      ).map((block) => ({
        ...block,
        style: "heading2",
      })),
      subheadingPortableTextWithPromo: portableTextFromString(
        "Explore free guidance, expert discussions and curriculum support to help schools navigate national curriculum changes with confidence.",
      ),
      media: [
        {
          asset: {
            _id: "image-7cec745155282907b459d149298027657329afbd-5042x3375-png",
            url: "https://sanity-asset-cdn.thenational.academy/images/cuvjke51/production/7cec745155282907b459d149298027657329afbd-5042x3375.png",
          },
        },
      ],
      buttonCta: "Explore support",
      buttonUrl: "/support",
    },
    testimonials: [
      {
        quote: {
          text: "We’ve started using the new Oak science curriculum for KS3 and KS4 in my school and think it’s absolutely fabulous. We’re getting improved levels of engagement, and the sequencing of smaller ideas building up to the bigger idea is helping our students master the ideas.",
          attribution: "John Doe",
          role: "Teacher",
          organisation: "Some School",
        },
        image: {
          asset: {
            _id: "image-7cec745155282907b459d149298027657329afbd-5042x3375-png",
            url: "https://sanity-asset-cdn.thenational.academy/images/cuvjke51/production/7cec745155282907b459d149298027657329afbd-5042x3375.png",
          },
        },
      },
    ],
  },
  posts: mockPosts,
  curriculumPhaseOptions: curriculumPhaseOptions,
  topNav: topNavFixture,
};
