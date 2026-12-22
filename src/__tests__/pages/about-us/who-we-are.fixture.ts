import type { WhoWeArePageProps } from "@/pages/about-us/who-we-are";
import { topNavFixture } from "@/node-lib/curriculum-api-2023/fixtures/topNav.fixture";
import {
  portableTextFromString,
  mockImageAsset,
} from "@/__tests__/__helpers__/cms";

const block = (style: string, text: string, index: number) => ({
  _key: `who-we-are-${index}`,
  _type: "block",
  style,
  markDefs: [],
  children: [
    { _key: `who-we-are-${index}-span`, _type: "span", marks: [], text },
  ],
});

export const whoWeArePageFixture: WhoWeArePageProps = {
  topNav: topNavFixture,
  pageData: {
    header2: {
      introText:
        "We’re Oak, helping schools deliver a world-class curriculum for every pupil.",
      image: {
        ...mockImageAsset("header2"),
        altText: null,
        isPresentational: true,
      },
    },
    breakout2: {
      image: {
        ...mockImageAsset("breakout2"),
        altText: null,
        isPresentational: true,
      },
      text: "Our free, adaptable curriculum plans and resources evolve with education to give teachers and schools the latest tools to deliver inspiring lessons, save time and improve pupil outcomes.",
    },
    timeline2: {
      timelineItems: [
        {
          heading: "A rapid response to the pandemic",
          subHeading: "From then",
          textRaw: portableTextFromString(
            "In 2020, teachers needed a quick way to keep pupils learning during lockdown. So we brought together a group of expert partners to support schools with thousands of lessons designed for remote learning.",
          ),
        },
        {
          heading: "Complete resources for the classroom, schools and trusts",
          subHeading: "To now",
          textRaw: [
            block(
              "normal",
              "From key stage 1 to key stage 4, we now provide complete curriculum support for the classroom. Every national curriculum subject, every unit, every lesson, in one place.",
              1,
            ),
            block(
              "normal",
              "We’re also transforming lesson prep with AI tools that help teachers create, adapt, and enhance their lessons in minutes, while keeping quality high and content safe.",
              2,
            ),
          ],
        },
        {
          heading: "Helping you prepare for the revised national curriculum",
          subHeading: "And beyond",
          textRaw: [
            block(
              "normal",
              "We’re working with our expert school and education partners to update our curriculum plans and teaching resources in line with the revised curriculum and updated GCSEs. We’ll also provide guidance on implementing these changes.",
              3,
            ),
            block(
              "normal",
              "As ever, everything will be optional, adaptable and just one version of how you might implement the changes. Sign up to get updates and guidance as soon as they’re ready.",
              4,
            ),
          ],
        },
      ],
    },
    weAreCards: {
      cards: [
        {
          heading: "Built for the reality of teaching",
          textRaw: portableTextFromString(
            "We get it. Time is tight, classes vary, and only teachers can know pupils best. That’s why our materials are flexible tools to adapt, not scripts to follow: a starting point that supports your expertise and style.",
          ),
          image: {
            ...mockImageAsset("wearecardscards1"),
            altText: null,
            isPresentational: true,
          },
        },
        {
          heading: "Expert created and quality assured",
          textRaw: portableTextFromString(
            "Created by subject and curriculum experts, our resources are informed by the best available evidence of what works, aligned to the national curriculum and tested by real teachers.",
          ),
          image: {
            ...mockImageAsset("wearecardscards2"),
            altText: null,
            isPresentational: true,
          },
        },
        {
          heading: "Free, and always will be",
          textRaw: portableTextFromString(
            "We’re funded by the Department for Education. No paywalls, package tiers, or hidden costs.",
          ),
          image: {
            ...mockImageAsset("wearecardscards3"),
            altText: null,
            isPresentational: true,
          },
        },
        {
          heading: "Independent and optional",
          textRaw: portableTextFromString(
            "Teachers know their pupils best, so we want them to continue to think deeply about curriculum and choose if and how to use us. Our board is publicly appointed, and our partners selected through an open process.",
          ),
          image: {
            ...mockImageAsset("wearecardscards4"),
            altText: null,
            isPresentational: true,
          },
        },
      ],
    },
  },
};
