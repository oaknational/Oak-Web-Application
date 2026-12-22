import type { PostListingPageProps } from "@/components/GenericPagesViews/BlogIndex.view";
import type { SerializedBlogPostPreview } from "@/common-lib/cms-types";
import { topNavFixture } from "@/node-lib/curriculum-api-2023/fixtures/topNav.fixture";
import {
  portableTextFromString,
  mockImageAsset,
} from "@/__tests__/__helpers__/cms";

export const blogPreviewsFixture: SerializedBlogPostPreview[] = [
  {
    id: "6714c7e7-84cb-432c-8a01-9380873ad039",
    title: "The national curriculum is going digital",
    slug: "the-national-curriculum-is-going-digital",
    summaryPortableText:
      "For the first time, the national curriculum is going digital. Watch our two-minute overview to find out how the new digital format works and the opportunities it could offer teachers.",
    author: {
      id: "author-alex",
      name: "Blog Author",
      role: "Subject lead",
    },
    category: {
      title: "Curriculum planning",
      slug: "curriculum-planning",
    },
    date: "2026-12-10T00:00:00.000Z",
    mainImage: {
      ...mockImageAsset("blog1"),
      isPresentational: true,
    },
  },
  {
    id: "d5c9a1c1-0292-4d88-a0f2-1e26e0317836",
    title: "The draft programmes of study have landed. What now?",
    slug: "the-draft-programmes-of-study-have-landed-what-should-you-do-now",
    summaryPortableText:
      "The draft programmes of study for the new national curriculum are out for consultation. There's no need to rush into making changes to your curriculum just yet, but here's three things you can do now to start engaging with the proposed changes.",
    author: {
      id: "author-sam",
      name: "Blog Author",
      role: "Education team",
    },
    category: {
      title: "Curriculum planning",
      slug: "curriculum-planning",
    },
    date: "2026-12-01T00:00:00.000Z",
    mainImage: {
      ...mockImageAsset("blog2"),
      isPresentational: true,
    },
  },
  {
    id: "c4133b19-649b-4898-a96f-33265cd60f43",
    title: "Developing Oak’s reception curriculum",
    slug: "developing-oak-s-reception-curriculum",
    summaryPortableText:
      "Discover our approach to developing a new reception curriculum, shaped by early years expertise, evidence and teacher feedback.",
    author: {
      id: "author-jo",
      name: "Blog Author",
      role: "Product team",
    },
    category: {
      title: "Oak updates",
      slug: "oak-updates",
    },
    date: "2026-11-26T00:00:00.000Z",
    mainImage: {
      ...mockImageAsset("blog3"),
      altText: "An image of Oak's logo.",
    },
  },
  {
    id: "d5e8eaf2-8b1f-4d3b-adae-a92a272cb8ff",
    title: "What impact did Oak have in schools in 2025/26?",
    slug: "oak-impact-report-2025-26",
    summaryPortableText:
      "Read ImpactEd’s independent 2025/26 evaluation of Oak National Academy: how we support teachers, improve pupil outcomes and help close the disadvantage gap.",
    author: {
      id: "author-chris",
      name: "Blog Author",
      role: "Research team",
    },
    category: {
      title: "Research and insights",
      slug: "research-and-insights",
    },
    date: "2026-11-16T00:00:00.000Z",
    mainImage: {
      ...mockImageAsset("blog4"),
      isPresentational: true,
    },
  },
  {
    id: "64ecf7ef-b8a1-4629-953b-01f690a19cd5",
    title: "How research with teachers shapes Oak",
    slug: "how-research-with-teachers-shapes-oak",
    summaryPortableText:
      "See how we use research with teachers, from exploratory to evaluative studies, to improve our website and lesson resources.",
    author: {
      id: "author-chris",
      name: "Blog Author",
      role: "Research team",
    },
    category: {
      title: "Research and insights",
      slug: "research-and-insights",
    },
    date: "2026-11-11T00:00:00.000Z",
    mainImage: {
      ...mockImageAsset("blog5"),
      altText: "Teachers planning in the staffroom",
      isPresentational: false,
    },
  },
  {
    id: "a9e27556-2e7c-4560-b7ff-6eb56886d1fa",
    title: "Designing for everyone: What accessibility research taught us",
    slug: "designing-for-everyone-what-accessibility-research-taught-us",
    summaryPortableText:
      "See what disabled and neurodivergent teachers told us about Oak’s website and resources, and how their feedback is helping make planning and teaching more accessible.",
    author: {
      id: "author-chris",
      name: "Blog Author",
      role: "Research team",
    },
    category: {
      title: "Research and insights",
      slug: "research-and-insights",
    },
    date: "2026-11-05T00:00:00.000Z",
    mainImage: {
      ...mockImageAsset("blog6"),
      altText: " A person typing on a laptop",
    },
  },
  {
    id: "37388c7f-8940-4d1c-a53a-c0dc2647dcbb",
    title: "You’re likely already using AI. Here’s where we fit in",
    slug: "youre-likely-already-using-ai-where-we-fit-in",
    summaryPortableText:
      "An independent EEF trial found Aila saved teachers 49 minutes a week. Here's what we learned, and how we're bringing AI to where you already plan.",
    author: {
      id: "author-alex",
      name: "Blog Author",
      role: "Subject lead",
    },
    category: {
      title: "AI in education",
      slug: "ai-in-education",
    },
    date: "2026-10-06T00:00:00.000Z",
    mainImage: {
      ...mockImageAsset("blog7"),
      altText: "A teacher sat at a laptop holding printed resources",
    },
  },
  {
    id: "28483527-3913-455e-bb0a-54c5dc2ef4db",
    title:
      "Curriculum Conversations (Episode 5): How do you implement curriculum change well?",
    slug: "curriculum-conversations-episode-5-how-do-you-implement-curriculum-change-well",
    summaryPortableText:
      "In this episode, the CEOs of Lift Schools and Reach Schools discuss discuss the practical steps that lead to successful curriculum change implementation.",
    author: {
      id: "author-sam",
      name: "Blog Author",
      role: "Education team",
    },
    category: {
      title: "Curriculum planning",
      slug: "curriculum-planning",
    },
    date: "2026-07-20T00:00:00.000Z",
    mainImage: {
      ...mockImageAsset("blog8"),
      altText:
        "Quote from episode: \"You can't build a curriculum whilst you're flying it. It's too difficult.\"",
    },
  },
  {
    id: "70ea7270-69eb-41fa-8133-53f3b73cb8a7",
    title: "Supporting pupils to build healthy, respectful relationships",
    slug: "supporting-pupils-to-build-healthy-respectful-relationships",
    summaryPortableText:
      "Find out how Oak’s updated RSHE resources can reduce planning time and help you teach healthy relationships and sensitive topics in line with the new statutory guidance from September 2026.",
    author: {
      id: "author-jo",
      name: "Blog Author",
      role: "Product team",
    },
    category: {
      title: "Lesson planning",
      slug: "lesson-planning",
    },
    date: "2026-07-15T00:00:00.000Z",
    mainImage: {
      ...mockImageAsset("blog9"),
      altText:
        "A female teacher at the front of a class teaching from an interactive board, with pupils watching",
    },
  },
  {
    id: "553eab90-a6b6-4407-8f48-3d3c9f7cb84d",
    title:
      "Curriculum Conversations (Episode 4): What should leaders be doing before the revised curriculum arrives?",
    slug: "curriculum-conversations-episode-4-what-should-leaders-be-doing-before-the-revised-curriculum",
    summaryPortableText:
      "The CEO of Lift Schools and co-Headteacher of Reach Schools discuss what leaders should - and shouldn't - be focusing during this interim period of curriculum uncertainty.\n\n",
    author: {
      id: "author-sam",
      name: "Blog Author",
      role: "Education team",
    },
    category: {
      title: "Curriculum planning",
      slug: "curriculum-planning",
    },
    date: "2026-07-06T00:00:00.000Z",
    mainImage: {
      ...mockImageAsset("blog10"),
      altText:
        'Quote from episode: "Uncertainty creates a sort of pressure to do something... resisting that\'s really important".',
    },
  },
];

export const blogIndexPageFixture: PostListingPageProps = {
  blogs: blogPreviewsFixture,
  categories: [
    {
      title: "AI in education",
      slug: "ai-in-education",
    },
    {
      title: "Curriculum planning",
      slug: "curriculum-planning",
    },
    {
      title: "Lesson planning",
      slug: "lesson-planning",
    },
    {
      title: "Oak updates",
      slug: "oak-updates",
    },
    {
      title: "Research and insights",
      slug: "research-and-insights",
    },
  ],
  categorySlug: null,
  pageData: {
    title: "Blog",
    heading: "Inspiration for inside and outside the classroom",
    summaryPortableText: portableTextFromString(
      "Read blogs from our in-house experts to find ideas to take away and try, from curriculum planning to lesson delivery. Plus, keep up to date with the latest news and insights from Oak.",
    ),
    summaryCardImage: {
      ...mockImageAsset("blogsummary"),
      isPresentational: true,
    },
    seo: {
      title: "Latest blogs and insights",
      description:
        "Keep up to date with our latest blog posts, filled with insights, news and updates from Oak National Academy.",
      canonicalURL: null,
    },
    id: "newsListingPage",
  },
  topNav: topNavFixture,
};
