import type { NationalCurriculumInsightsRouteData } from "@/app/(core)/teachers/national-curriculum-insights/[[...segments]]/helpers/getRouteData";
import type { NationalCurriculumInsightsGuidancePage } from "@/common-lib/cms-types/nationalCurriculumInsights";
import { portableTextFromString } from "@/__tests__/__helpers__/cms";

const block = (style: string, text: string, index: number) => ({
  _key: `guidance-${index}`,
  _type: "block",
  style,
  markDefs: [],
  children: [
    { _key: `guidance-${index}-span`, _type: "span", marks: [], text },
  ],
});

const placeholderImageAsset = {
  _id: "storybook-placeholder-image",
  url: `data:image/svg+xml,${encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="#000"/></svg>',
  )}`,
};

const guidancePage: NationalCurriculumInsightsGuidancePage = {
  pageType: "guidance",
  title: "Practical guidance for curriculum change",
  summary:
    "Practical guidance to help school leaders prepare for national curriculum change.",
  modules: [
    {
      __typename: "NationalCurriculumInsightsHeroSection",
      heading: "Practical guidance for curriculum change",
      bodyPortableText: portableTextFromString(
        "Get practical support for school leaders and teachers planning for the new national curriculum, across every subject from KS1 to KS4.",
      ),
      image: {
        altText: "Colleagues working together to plan curriculum change",
        isPresentational: false,
        hotspot: null,
        asset: placeholderImageAsset,
      },
      ctaLabel: null,
      ctaHref: null,
    },
    {
      __typename: "NationalCurriculumInsightsGuidanceIntroSection",
      heading: "Here to support you every step of the way",
      mobileHeading: "Here to support you every step of the way",
      image: {
        altText: "A teacher using a laptop",
        isPresentational: false,
        hotspot: null,
        asset: placeholderImageAsset,
      },
      bodyPortableText: [
        block(
          "normal",
          "The national curriculum is changing and we’re here to help you prepare with confidence for first teaching from September 2028.",
          1,
        ),
        block(
          "normal",
          "Once the new curriculum is confirmed, be first to get our subject-by-subject guidance, expert tools and updated resources to quickly understand the changes, interpret them for your context and update your curriculum.",
          2,
        ),
      ],
      statusLabel: "Coming soon",
    },
    {
      __typename: "NationalCurriculumInsightsNewsletterSection",
      heading: "Don't miss a thing",
      introduction: "With Oak, you won't be going it alone.",
      benefitsHeading: "Sign up now for early access to:",
      benefits: [
        "Practical leadership guidance from curriculum experts and school leaders straight to your inbox",
        "Subject-by-subject guidance to help you understand the changes, as they happen",
        "Expert tools that will help you spot gaps and update your curriculum",
        "Plus, be the first to hear when new and up-to-date sequences and resources land",
      ],
      illustration: {
        altText: null,
        isPresentational: true,
        hotspot: null,
        asset: null,
      },
      privacyPortableText: portableTextFromString(
        "Join over 200k educators and get free resources and other helpful content by email. Unsubscribe at any time. Read our privacy policy.",
      ),
      buttonLabel: "Sign up now",
    },
    {
      __typename: "NationalCurriculumInsightsImageTextSection",
      heading: "Curriculum improvement doesn't need to wait until 2028",
      bodyPortableText: portableTextFromString(
        "Use Oak to refresh the areas that need it now, and get familiar with our plans and resources and how to adapt them for your pupils. When bigger changes come, you'll have a strong starting point to build on.\n\nOnce the new curriculum is confirmed, we’ll update them ready for you before you need them in the classroom.",
      ),
      image: {
        altText:
          "An illustration representing curriculum planning and resources",
        isPresentational: false,
        hotspot: null,
        asset: placeholderImageAsset,
      },
      imagePosition: "right",
      mirrorImage: true,
      background: "white",
      ctaLabel: null,
      ctaHref: null,
    },
    {
      __typename: "NationalCurriculumInsightsVideoCardsSection",
      heading:
        "Curriculum Conversations: practical guidance for curriculum change",
      illustration: {
        altText: null,
        isPresentational: true,
        hotspot: null,
        asset: null,
      },
      introductionPortableText: portableTextFromString(
        "Education experts and school leaders share how they’re approaching the changes, with practical tips you can apply straight away. Watch the latest episode, and share your questions for future episodes.",
      ),
      posts: [
        {
          id: "28483527-3913-455e-bb0a-54c5dc2ef4db",
          title:
            "Curriculum Conversations (Episode 5): How do you implement curriculum change well?",
          summary:
            "In this episode, the CEOs of Lift Schools and Reach Schools discuss discuss the practical steps that lead to successful curriculum change implementation.",
          slug: "curriculum-conversations-episode-5-how-do-you-implement-curriculum-change-well",
          image: {
            altText:
              "Quote from episode: \"You can't build a curriculum whilst you're flying it. It's too difficult.\"",
            isPresentational: null,
            hotspot: null,
            asset: null,
          },
          video: {
            title: "Curriculum conversations 4 - part 2",
            video: {
              asset: {
                assetId: "storybook-video-asset-1",
                playbackId: "storybook-video-playback-id-1",
                thumbTime: null,
              },
            },
          },
        },
        {
          id: "553eab90-a6b6-4407-8f48-3d3c9f7cb84d",
          title:
            "Curriculum Conversations (Episode 4): What should leaders be doing before the revised curriculum arrives?",
          summary:
            "The CEO of Lift Schools and co-Headteacher of Reach Schools discuss what leaders should - and shouldn't - be focusing during this interim period of curriculum uncertainty.\n\n",
          slug: "curriculum-conversations-episode-4-what-should-leaders-be-doing-before-the-revised-curriculum",
          image: {
            altText:
              'Quote from episode: "Uncertainty creates a sort of pressure to do something... resisting that\'s really important".',
            isPresentational: null,
            hotspot: null,
            asset: null,
          },
          video: {
            title: "Curriculum Conversations Episode 4",
            video: {
              asset: {
                assetId: "storybook-video-asset-2",
                playbackId: "storybook-video-playback-id-2",
                thumbTime: 0,
              },
            },
          },
        },
        {
          id: "43b04a84-546e-45e7-b08d-b5d102f06571",
          title:
            "Curriculum Conversations (Episode 3): Guest Speaker on inclusive curriculum leadership",
          summary:
            "Watch our 20-minute conversation with a guest speaker to explore what strong leadership for an inclusive curriculum looks like - and what it means for pupils to feel a sense of belonging in what they learn.",
          slug: "curriculum-conversations-episode-3-guest-speaker-on-inclusive-curriculum-leadership",
          image: {
            altText:
              "Quote from episode: \"It's not about putting somebody on a pedestal. It's about saying, look, we are here, we exist\".",
            isPresentational: false,
            hotspot: null,
            asset: null,
          },
          video: {
            title:
              "Curriculum Conversations (Episode 3):Guest Speaker on inclusive curriculum leadership",
            video: {
              asset: {
                assetId: "storybook-video-asset-3",
                playbackId: "storybook-video-playback-id-3",
                thumbTime: null,
              },
            },
          },
        },
        {
          id: "cbd83fd5-d43f-4a64-b66b-d193c2eb3682",
          title:
            "Curriculum Conversations (Episode 2): Review Panel Member on leading curriculum change",
          summary:
            "Why does the curriculum review matter, and what could it unlock for pupils and teachers over the next decade? Hear directly from a member of the national review panel in this 20-minute conversation with a review panel member.",
          slug: "curriculum-conversations-episode-2-review-panel-member-on-leading-curriculum-change",
          image: {
            altText:
              'Quote from episode: "The disadvantage gap persists... we need a foundation upon which everybody can stand and succeed".',
            isPresentational: null,
            hotspot: null,
            asset: null,
          },
          video: {
            title:
              "Curriculum Conversations (Episode 2): Review Panel Member on leading curriculum change",
            video: {
              asset: {
                assetId: "storybook-video-asset-4",
                playbackId: "storybook-video-playback-id-4",
                thumbTime: 1,
              },
            },
          },
        },
        {
          id: "9f87bc46-9510-4521-8a83-725d9a9ed475",
          title:
            "Curriculum Conversations (Episode 1): What you need to know now about the national curriculum changes",
          summary:
            "Watch our 20-minute Curriculum Conversations roundtable discussion with three guest speakers to make sense of the upcoming changes to the national curriculum and feel confident about next steps.",
          slug: "curriculum-conversations-episode-1-what-you-need-to-know-now-about-the-national-curriculum",
          image: {
            altText:
              'Quote from the episode: "Our country is rich in history, it\'s also a modern country. We need a a curriculum that reflects that".',
            isPresentational: null,
            hotspot: null,
            asset: null,
          },
          video: {
            title:
              "Curriculum Conversations (Episode 1): What you need to know now about the national curriculum changes",
            video: {
              asset: {
                assetId: "storybook-video-asset-5",
                playbackId: "storybook-video-playback-id-5",
                thumbTime: null,
              },
            },
          },
        },
      ],
    },
    {
      quote:
        "Now that our National Curriculum review is complete, I’m excited to see how we can build on schools’ strong foundations and bring newly refreshed curricula to life in classrooms.\n\nTeachers must be supported to adopt our recommendations, so that they’re empowered to embrace them. I’m delighted that Oak will be championing this crucial work.",
      attribution: "Curriculum Review Chair",
      role: "Chair of the Curriculum and Assessment Review",
      image: null,
      __typename: "NationalCurriculumInsightsQuoteSection",
    },
  ],
  id: "nationalCurriculumInsightsGuidancePage",
};

export const curriculumChangeGuidanceData: NationalCurriculumInsightsRouteData =
  {
    hub: null,
    subjects: [],
    subject: null,
    page: guidancePage,
    route: { kind: "guidance" },
    activeTab: null,
    activeKeyStage: null,
  };
