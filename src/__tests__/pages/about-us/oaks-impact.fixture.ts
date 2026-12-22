import { caseStudiesFixture } from "./case-studies/index.fixture";

import type { OaksImpactPageProps } from "@/pages/about-us/oaks-impact";
import { topNavFixture } from "@/node-lib/curriculum-api-2023/fixtures/topNav.fixture";
import {
  portableTextFromString,
  mockImageAsset,
} from "@/__tests__/__helpers__/cms";

const block = (style: string, text: string, index: number) => ({
  _key: `oaks-impact-${index}`,
  _type: "block",
  style,
  markDefs: [],
  children: [
    { _key: `oaks-impact-${index}-span`, _type: "span", marks: [], text },
  ],
});

export const oaksImpactPageFixture: OaksImpactPageProps = {
  topNav: topNavFixture,
  pageData: {
    content: {
      header: {
        introText:
          "How our world-class curriculum is making a difference in schools and trusts across the country.",
        video: {
          title: "Oak's impact 2025-26",
          transcript: null,
          video: {
            asset: {
              assetId: "example-asset-id",
              playbackId: "example-playback-id",
              thumbTime: null,
            },
          },
        },
        videoDescription:
          "How Oak is making an impact in schools across England.",
      },
      statsSection: {
        textBlock: {
          title: "Oak is now used in around 9 in 10 schools",
          bodyPortableText: portableTextFromString(
            "Our latest independent evaluation shows how valuable our support has become for teachers and school leaders.",
          ),
          cta: {
            label: "Read the 25/26 impact report",
            linkType: "external",
            external:
              "https://cdn.sanity.io/files/cuvjke51/production/7a340ede8b445a93c8b0dc4626283d124aa18040.pdf",
          },
        },
        stats: [
          {
            icon: {
              ...mockImageAsset("stats1icon"),
              altText: null,
              isPresentational: true,
              darkModeImage: mockImageAsset("1icondarkmodeimage"),
            },
            heading: "240,000",
            textRaw: portableTextFromString(
              "In the 2025/26 academic year, around 240,000 teachers used Oak - a 22% rise on the previous year. Around 68,000 teachers use Oak every week.",
            ),
          },
          {
            icon: {
              ...mockImageAsset("stats2icon"),
              altText: null,
              isPresentational: true,
              darkModeImage: mockImageAsset("2icondarkmodeimage"),
            },
            heading: "4.98 million",
            textRaw: [
              block(
                "normal",
                "Downloads of Oak’s curriculum and lesson materials reached nearly 5 million (4.98m).",
                1,
              ),
              block(
                "normal",
                "And we saw 52% more downloads in schools serving the most disadvantaged pupils.",
                2,
              ),
            ],
          },
          {
            icon: {
              ...mockImageAsset("stats3icon"),
              altText: null,
              isPresentational: true,
              darkModeImage: mockImageAsset("3icondarkmodeimage"),
            },
            heading: "3 in 4",
            textRaw: portableTextFromString(
              "3 in 4 of users say using Oak reduced their workload or freed up time for higher-value work.",
            ),
          },
        ],
      },
      schoolQuotes: {
        heading: "How schools and MATs are embedding Oak’s curriculum",
        cards: [
          {
            logo: {
              ...mockImageAsset("cards1logo"),
              altText: null,
              isPresentational: true,
            },
            summary:
              "Ormiston Academies Trust supports pupils in 45 schools across secondary, primary, alternative provision and special schools. ",
            quote: {
              text: "In Ormiston, we value our partnership with Oak, through which we have strengthened the R.E. curriculum in our schools, whilst contributing to a high-quality national resource for all. \n\nOrmiston primary schools are using science and humanities resources to strengthen their curricular offer, and are benefitting from the high quality curriculum design, and opportunities to work in partnership with colleagues at Oak.",
              attribution: "Trust CEO",
              role: "CEO",
              organisation: "Ormiston Academies Trust",
            },
            headshot: {
              ...mockImageAsset("cards1headshot"),
              altText: null,
              isPresentational: true,
            },
          },
          {
            logo: {
              ...mockImageAsset("cards2logo"),
              altText: null,
              isPresentational: true,
            },
            summary:
              "Lift Schools, a trust made up of 57 primary, secondary and special schools, are implementing Oak’s modern foreign languages curriculum.",
            quote: {
              text: "We know that the Oak curriculum draws on the best evidence and research about classroom language learning to select and sequence content for maximum impact. \n\nCombined with its coherent unit and lesson resources that include videos to help teachers to visualise how to use the materials in practice, the programme offers a really strong foundation for any languages department.",
              attribution: "Curriculum Director",
              role: "Director of Curriculum",
              organisation: "Lift Schools",
            },
            headshot: {
              ...mockImageAsset("cards2headshot"),
              altText: null,
              isPresentational: true,
            },
          },
          {
            logo: {
              ...mockImageAsset("cards3logo"),
              altText: null,
              isPresentational: true,
            },
            summary:
              "Blue Kite Academy Trust are beginning to implement Oak’s maths curriculum across almost all of their 25 schools.",
            quote: {
              text: "Oak’s clear sequencing builds knowledge and skills progressively, enabling pupils to apply learning in increasingly complex contexts. \n\nResources are high quality, fully aligned to the national curriculum, and supported by guidance that helps teachers implement lessons effectively. This combination provides a strong foundation for teaching while offering consistency and clarity across schools.",
              attribution: "Education Lead",
              role: "Trust Leader of Education",
              organisation: "Blue Kite Academy Trust",
            },
            headshot: {
              ...mockImageAsset("cards3headshot"),
              altText: null,
              isPresentational: true,
            },
          },
          {
            logo: {
              ...mockImageAsset("cards4logo"),
              altText: null,
              isPresentational: true,
            },
            summary:
              "The Twyford CofE Academies Trust is comprised of four high-achieving schools and the Teach West London teaching school hub.",
            quote: {
              text: "The Oak MFL resources have transformed our curriculum and made a huge impact on our student progress as well as supporting teacher workload as they prepare for a new specification.\n\nWe have made particular progress in our results with receptive skills, which we were struggling to make any improvement in prior to using the Oak resources and methodologies….Our students consistently make strong progress thanks to the depth and quality of these materials.",
              attribution: "Languages Lead",
              role: "Trust Lead for Languages",
              organisation: "Twyford Church of English Academies Trust",
            },
            headshot: {
              ...mockImageAsset("cards4headshot"),
              altText: null,
              isPresentational: true,
            },
          },
        ],
      },
    },
    caseStudies: caseStudiesFixture.slice(0, 3),
    seo: null,
  },
};
