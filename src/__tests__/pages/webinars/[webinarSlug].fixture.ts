import type { WebinarSinglePageProps } from "@/pages/webinars/[webinarSlug]";
import { topNavFixture } from "@/node-lib/curriculum-api-2023/fixtures/topNav.fixture";
import { mockImageAsset } from "@/__tests__/__helpers__/cms";

const block = (style: string, text: string, index: number) => ({
  _key: `webinarSlug-${index}`,
  _type: "block",
  style,
  markDefs: [],
  children: [
    { _key: `webinarSlug-${index}-span`, _type: "span", marks: [], text },
  ],
});

export const webinarPageFixture: WebinarSinglePageProps = {
  webinar: {
    id: "cf-webinar-3bKsbVADxgx0BkTQAXWKt",
    title:
      "Effective Feedback: a practical guide to using feedback to enhance student learning",
    slug: "effective-feedback-a-practical-guide-to-using-feedback-to-enhance-student",
    date: "2022-03-31T14:30:00.000Z",
    hosts: [
      {
        id: "host-alex",
        name: "Webinar Host",
        image: {
          ...mockImageAsset("hostalex"),
          altText: "Webinar Host",
        },
      },
    ],
    author: {
      id: "host-alex",
      name: "Webinar Host",
      image: {
        ...mockImageAsset("hostalex"),
        altText: "Webinar Host",
      },
    },
    category: {
      title: "Lesson planning",
      slug: "lesson-planning",
    },
    summaryPortableText: [
      block(
        "normal",
        "Join Oak's Curriculum Manager as they discuss how to use effective feedback to enhance pupils' learning. \n",
        1,
      ),
      block("normal", "This webinar covers:", 2),
      block("normal", "How to deliver pupils feedback to enhance learning", 3),
      block("normal", "Examples of effective and ineffective feedback", 4),
      block(
        "normal",
        "How to use Oak's quizzes to support the feedback process ",
        5,
      ),
      block("normal", "Who it's for:", 6),
      block("normal", "Primary and secondary classroom teachers", 7),
      block("normal", "Heads of department ", 8),
      block(
        "normal",
        "Further resources \nIf you found this workshop helpful, here are some additional resources to help support your in-class teaching:",
        9,
      ),
      block(
        "normal",
        "Take a look at our curriculum maps. For each subject and key stage there is a map that provides:",
        10,
      ),
      block(
        "normal",
        "an overview of the curriculum principles we’ve followed;",
        11,
      ),
      block(
        "normal",
        "details about all units of work in each subject and key stage;",
        12,
      ),
      block(
        "normal",
        "one or more optional sequences you can teach them in.",
        13,
      ),
    ],
    video: {
      title:
        "Webinar: Effective Feedback: a practical guide to using feedback to enhance student learning",
      video: {
        asset: {
          assetId: "fixture-asset-id",
          playbackId: "fixture-playback-id",
          thumbTime: 2,
        },
      },
    },
    seo: {
      title: "How to use feedback to enhance student learning",
      description:
        "In this webinar, learn how to use effective feedback and quizzes to enhance pupils' learning.",
      canonicalURL: null,
    },
  },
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
  topNav: topNavFixture,
};
