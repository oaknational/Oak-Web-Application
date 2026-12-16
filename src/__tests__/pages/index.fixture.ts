import type { HomePageProps } from "@/pages/index";
import type { SerializedPost } from "@/pages-helpers/home/getBlogPosts";
import { topNavFixture } from "@/node-lib/curriculum-api-2023/fixtures/topNav.fixture";
import curriculumPhaseOptions from "@/browser-lib/fixtures/curriculumPhaseOptions";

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
      backgroundColor: "bg-decorative1-main",
    },
    heading: "",
    summaryPortableText: [],
    notification: { enabled: false },
    sidebarCard2: { title: "", bodyPortableText: [] },
    campaignPromoBanner: {
      headingPortableTextWithPromo: [],
      subheadingPortableTextWithPromo: [],
      media: [],
      buttonCta: "",
    },
    testimonials: [],
  },
  posts: mockPosts,
  curriculumPhaseOptions: curriculumPhaseOptions,
  topNav: topNavFixture,
};
