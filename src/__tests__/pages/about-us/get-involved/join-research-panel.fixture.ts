import type { AboutUsJoinResearchPanelPageProps } from "@/pages/about-us/get-involved/join-research-panel";
import { topNavFixture } from "@/node-lib/curriculum-api-2023/fixtures/topNav.fixture";
import {
  portableTextFromString,
  mockImageAsset,
} from "@/__tests__/__helpers__/cms";

const block = (style: string, text: string, index: number) => ({
  _key: `join-research-panel-${index}`,
  _type: "block",
  style,
  markDefs: [],
  children: [
    {
      _key: `join-research-panel-${index}-span`,
      _type: "span",
      marks: [],
      text,
    },
  ],
});

export const joinResearchPanelPageFixture: AboutUsJoinResearchPanelPageProps = {
  topNav: topNavFixture,
  pageData: {
    content: {
      blocks: [
        {
          __typename: "JoinResearchPanelPageHeader",
          title: "Join the Oak research panel",
          bodyRaw: portableTextFromString(
            "Your feedback is essential to help us understand the realities of teaching and learning. By listening to teachers like you, we learn about your preferences, challenges and needs, and can use these insights to shape Oak curriculum resources, lessons and tools.",
          ),
          image: {
            ...mockImageAsset("blocks1"),
            altText: null,
            isPresentational: true,
          },
          button: {
            label: "Join the research panel",
            linkType: "external",
            external: "https://share.hsforms.com/1dv2FiLvTQraZIZmhUUURmQbvumd",
          },
        },
        {
          __typename: "JoinResearchPanelPageCallout",
          title: "Why get involved?",
          items: [
            {
              icon: {
                ...mockImageAsset("items1icon"),
                altText: null,
                isPresentational: true,
              },
              bodyRaw: portableTextFromString(
                "Help improve our website, resources and tools for teachers",
              ),
            },
            {
              icon: {
                ...mockImageAsset("items2icon"),
                altText: null,
                isPresentational: true,
              },
              bodyRaw: portableTextFromString(
                "Get early insight into new developments we are working on",
              ),
            },
            {
              icon: {
                ...mockImageAsset("items3icon"),
                altText: null,
                isPresentational: true,
              },
              bodyRaw: portableTextFromString(
                "Receive retail vouchers as a thank you for taking part",
              ),
            },
          ],
        },
        {
          __typename: "JoinResearchPanelPageInfo",
          title: "Who can join the panel?",
          image: {
            ...mockImageAsset("blocks3"),
            altText: null,
            isPresentational: true,
          },
          bodyRaw: [
            block(
              "normal",
              "We’re keen to hear from a wide range of teachers across the UK.\n",
              1,
            ),
            block(
              "normal",
              "Primary and secondary teachers at any stage of your career, including trainees and early career teachers.",
              2,
            ),
            block(
              "normal",
              "You don't need to use Oak resources to take part.",
              3,
            ),
            block(
              "normal",
              "We welcome teachers from all backgrounds, experiences and school settings, and want our panel to reflect the diversity of the communities you serve.",
              4,
            ),
            block(
              "normal",
              "Some studies may focus on specific subjects, roles or experiences. If that’s the case, we’ll always make this clear when inviting you to take part.",
              5,
            ),
          ],
        },
        {
          __typename: "JoinResearchPanelPageJourney",
          title: "How does it work?",
          steps: [
            {
              title: "Sign up",
              descriptionRaw: [
                block(
                  "normal",
                  "Fill in our sign-up form with a few details about you.",
                  6,
                ),
                block(
                  "normal",
                  "We'll email you if there's a research opportunity that matches your background and interests.",
                  7,
                ),
              ],
            },
            {
              title: "Take part",
              descriptionRaw: [
                block(
                  "normal",
                  "You might be invited to share your teaching experiences, talk about how you use different resources, try out an early improvement idea, or give feedback on a topic we’re exploring.",
                  8,
                ),
                block("normal", "Some common research activities include:", 9),
                block(
                  "normal",
                  "Online interview – a discussion with Oak researchers about your experiences and views (30–60 minutes)",
                  10,
                ),
                block(
                  "normal",
                  "Survey – a short online questionnaire you can complete when it suits you (10–15 minutes)",
                  11,
                ),
                block(
                  "normal",
                  "Written feedback – reviewing early ideas and sharing your thoughts in your own time (30-60 minutes)",
                  12,
                ),
              ],
            },
            {
              title: "What happens next",
              descriptionRaw: [
                block(
                  "normal",
                  "You will receive a retail voucher as a thank you for your time.",
                  13,
                ),
                block(
                  "normal",
                  "You will remain part of the research panel for 2 years after signing up, so you may be contacted for other research opportunities (max 2 per year) unless you tell us otherwise.",
                  14,
                ),
              ],
            },
          ],
          button: {
            label: "Join the research panel",
            linkType: "external",
            external: "https://share.hsforms.com/1dv2FiLvTQraZIZmhUUURmQbvumd",
          },
        },
        {
          __typename: "JoinResearchPanelPageInfo",
          title: "Can I ask for adjustments or support?",
          image: {
            ...mockImageAsset("blocks5"),
            altText: null,
            isPresentational: true,
          },
          bodyRaw: [
            block(
              "normal",
              "Oak is committed to running research that is accessible and inclusive. We want to make it as easy as possible for you to take part, and your feedback helps us shape curriculum resources, lessons and tools that reflect the diverse needs of teachers and the wider education community.",
              15,
            ),
            block(
              "normal",
              "Before each session, you’ll have the chance to tell us about any adjustments or support you might need to take part — for example, short breaks or questions sent in advance. We’ll respect your preferences and do our best to accommodate them throughout the research process.",
              16,
            ),
          ],
        },
        {
          __typename: "JoinResearchPanelPagePeople",
          title: "Our research team",
          members: [
            {
              name: "User Researcher",
              image: {
                ...mockImageAsset("6members1"),
                altText: null,
                isPresentational: true,
              },
              bodyRaw: portableTextFromString(
                "Our user researcher has worked across education, non-profit and technology organisations. They enjoy learning about the day-to-day realities of teaching and using research to make our resources and tools work better for teachers and pupils.",
              ),
            },
            {
              name: "Research Partnerships Lead",
              image: {
                ...mockImageAsset("6members2"),
                altText: null,
                isPresentational: true,
              },
              bodyRaw: portableTextFromString(
                "Our research partnerships lead has a background in academic research. They run studies with teachers and pupils to inform the design of digital education tools, and builds research partnerships with universities.",
              ),
            },
          ],
        },
        {
          __typename: "JoinResearchPanelPageBlogsPreview",
          title: "Blogs",
          label: "All research and insights blogs",
        },
        {
          __typename: "JoinResearchPanelPageFaqs",
          items: [
            {
              question: "How will my personal data be used and collected?",
              answerRaw: [
                block(
                  "normal",
                  "If you take part in research, we typically collect the following data:",
                  17,
                ),
                block(
                  "normal",
                  "Your name and email to be able to communicate with you throughout the research project and administer the voucher upon completion. We will only use your contact information to share updates related to the research project unless you explicitly agree to be contacted about future research opportunities.",
                  18,
                ),
                block(
                  "normal",
                  "Your job role, school phase and optionally your school name and school’s postcode to check if you fit the research criteria and to ensure that we involve a diverse range of schools and teachers.",
                  19,
                ),
                block(
                  "normal",
                  "In the case of interviews, you can opt in to recording the interview to support the analysis and the internal sharing of findings.",
                  20,
                ),
              ],
            },
            {
              question:
                "How often will I be contacted with research opportunities?",
              answerRaw: portableTextFromString(
                "We invite our research panellists to join a maximum of two research studies a year.",
              ),
            },
            {
              question: "How does the retail voucher work?",
              answerRaw: portableTextFromString(
                "We administer vouchers via a platform called Prezzee. After you have taken part in a research study, you will be emailed a digital gift card that can be spent at over 300 different retailers.",
              ),
            },
            {
              question:
                "Will anyone else know I have taken part or what I have said?",
              answerRaw: portableTextFromString(
                "We’ll keep your personal information confidential and won’t share it outside Oak. What we share from the research will be aggregated and anonymous (including any quotes), and any recordings will be stored securely and deleted after a short period (max 3 months). For further information, please see our Privacy Policy.",
              ),
            },
            {
              question: "How will the research findings be used?",
              answerRaw: portableTextFromString(
                "We share research findings with teams across Oak to help improve our resources and tools and inform decisions about what we work on next. Findings might also be shared on Oak's blog, with findings remaining completely anonymous and aggregated.",
              ),
            },
            {
              question:
                "What if I don't want to participate in a particular research study or change my mind about being part of the panel?",
              answerRaw: portableTextFromString(
                "It is your choice whether to take part in a research study, and it is always opt-in, so if it doesn't work for you, simply don't sign up. We will still send you invitations for future research studies (maximum 2 per year). If you decide you no longer want to be part of the research panel, drop us an email at research@thenational.academy and we will ensure you are removed from the list.",
              ),
            },
            {
              question: "What technology do I need to take part?",
              answerRaw: portableTextFromString(
                "To join an interview, it is best to have a laptop or desktop computer that allows you to access Zoom. For other studies, there are no special requirements.",
              ),
            },
          ],
        },
        {
          __typename: "JoinResearchPanelPageContactUs",
          title: "Still have questions?",
          button: {
            label: "Contact us",
            linkType: "internal",
            internal: { contentType: "contactCorePage", id: "contactCorePage" },
          },
        },
      ],
    },
    blogs: [
      {
        id: "d5e8eaf2-8b1f-4d3b-adae-a92a272cb8ff",
        title: "What impact did Oak have in schools in 2025/26?",
        slug: "oak-impact-report-2025-26",
        summaryPortableText:
          "Read ImpactEd’s independent 2025/26 evaluation of Oak National Academy: how we support teachers, improve pupil outcomes and help close the disadvantage gap.",
        author: {
          name: "Blog Author",
          id: "author-alex-morgan",
          image: mockImageAsset("blogs1author"),
          role: "Research and Evaluation Manager",
        },
        category: {
          title: "Research and insights",
          slug: "research-and-insights",
        },
        date: "2026-11-16T00:00:00.000Z",
        mainImage: {
          ...mockImageAsset("blogs1mainimage"),
          altText: null,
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
          name: "Blog Author",
          id: "author-alex-morgan",
          image: mockImageAsset("blogs2author"),
          role: "Research and Evaluation Manager",
        },
        category: {
          title: "Research and insights",
          slug: "research-and-insights",
        },
        date: "2026-11-11T00:00:00.000Z",
        mainImage: {
          ...mockImageAsset("blogs2mainimage"),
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
          name: "Blog Author",
          id: "author-alex-morgan",
          image: mockImageAsset("blogs3author"),
          role: "Research and Evaluation Manager",
        },
        category: {
          title: "Research and insights",
          slug: "research-and-insights",
        },
        date: "2026-11-05T00:00:00.000Z",
        mainImage: {
          ...mockImageAsset("blogs3mainimage"),
          altText: " A person typing on a laptop",
          isPresentational: null,
        },
      },
    ],
  },
};
