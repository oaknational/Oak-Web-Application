import type { OaksCurriculaPageProps } from "@/pages/about-us/oaks-curricula";
import { topNavFixture } from "@/node-lib/curriculum-api-2023/fixtures/topNav.fixture";
import {
  portableTextFromString,
  mockImageAsset,
} from "@/__tests__/__helpers__/cms";

/* Text copied from the live page. */
export const oaksCurriculaPageFixture: OaksCurriculaPageProps = {
  topNav: topNavFixture,
  curriculumPhaseOptions: {
    subjects: [
      {
        slug: "art",
        title: "Art and design",
        phases: [
          { slug: "primary", title: "Primary" },
          { slug: "secondary", title: "Secondary" },
        ],
        keystages: [
          { slug: "ks1", title: "Key Stage 1" },
          { slug: "ks2", title: "Key Stage 2" },
          { slug: "ks3", title: "Key Stage 3" },
          { slug: "ks4", title: "Key Stage 4" },
        ],
        ks4_options: null,
        non_curriculum: false,
      },
      {
        slug: "citizenship",
        title: "Citizenship",
        phases: [{ slug: "secondary", title: "Secondary" }],
        keystages: [
          { slug: "ks3", title: "Key Stage 3" },
          { slug: "ks4", title: "Key Stage 4" },
        ],
        ks4_options: [
          { slug: "core", title: "Core" },
          { slug: "gcse", title: "GCSE" },
        ],
        non_curriculum: false,
      },
      {
        slug: "computing",
        title: "Computing",
        phases: [
          { slug: "primary", title: "Primary" },
          { slug: "secondary", title: "Secondary" },
        ],
        keystages: [
          { slug: "ks1", title: "Key Stage 1" },
          { slug: "ks2", title: "Key Stage 2" },
          { slug: "ks3", title: "Key Stage 3" },
          { slug: "ks4", title: "Key Stage 4" },
        ],
        ks4_options: [
          { slug: "aqa", title: "AQA" },
          { slug: "core", title: "Core" },
          { slug: "ocr", title: "OCR" },
        ],
        non_curriculum: false,
      },
      {
        slug: "cooking-nutrition",
        title: "Cooking and nutrition",
        phases: [
          { slug: "primary", title: "Primary" },
          { slug: "secondary", title: "Secondary" },
        ],
        keystages: [
          { slug: "ks1", title: "Key Stage 1" },
          { slug: "ks2", title: "Key Stage 2" },
          { slug: "ks3", title: "Key Stage 3" },
        ],
        ks4_options: null,
        non_curriculum: false,
      },
      {
        slug: "design-technology",
        title: "Design and technology",
        phases: [
          { slug: "primary", title: "Primary" },
          { slug: "secondary", title: "Secondary" },
        ],
        keystages: [
          { slug: "ks1", title: "Key Stage 1" },
          { slug: "ks2", title: "Key Stage 2" },
          { slug: "ks3", title: "Key Stage 3" },
          { slug: "ks4", title: "Key Stage 4" },
        ],
        ks4_options: null,
        non_curriculum: false,
      },
      {
        slug: "english",
        title: "English",
        phases: [
          { slug: "primary", title: "Primary" },
          { slug: "secondary", title: "Secondary" },
        ],
        keystages: [
          { slug: "ks1", title: "Key Stage 1" },
          { slug: "ks2", title: "Key Stage 2" },
          { slug: "ks3", title: "Key Stage 3" },
          { slug: "ks4", title: "Key Stage 4" },
        ],
        ks4_options: [
          { slug: "aqa", title: "AQA" },
          { slug: "edexcel", title: "Edexcel" },
          { slug: "eduqas", title: "Eduqas" },
        ],
        non_curriculum: false,
      },
      {
        slug: "french",
        title: "French",
        phases: [
          { slug: "primary", title: "Primary" },
          { slug: "secondary", title: "Secondary" },
        ],
        keystages: [
          { slug: "ks2", title: "Key Stage 2" },
          { slug: "ks3", title: "Key Stage 3" },
          { slug: "ks4", title: "Key Stage 4" },
        ],
        ks4_options: [
          { slug: "aqa", title: "AQA" },
          { slug: "edexcel", title: "Edexcel" },
        ],
        non_curriculum: false,
      },
      {
        slug: "geography",
        title: "Geography",
        phases: [
          { slug: "primary", title: "Primary" },
          { slug: "secondary", title: "Secondary" },
        ],
        keystages: [
          { slug: "ks1", title: "Key Stage 1" },
          { slug: "ks2", title: "Key Stage 2" },
          { slug: "ks3", title: "Key Stage 3" },
          { slug: "ks4", title: "Key Stage 4" },
        ],
        ks4_options: [
          { slug: "aqa", title: "AQA" },
          { slug: "edexcelb", title: "Edexcel B" },
        ],
        non_curriculum: false,
      },
      {
        slug: "german",
        title: "German",
        phases: [{ slug: "secondary", title: "Secondary" }],
        keystages: [
          { slug: "ks3", title: "Key Stage 3" },
          { slug: "ks4", title: "Key Stage 4" },
        ],
        ks4_options: [
          { slug: "aqa", title: "AQA" },
          { slug: "edexcel", title: "Edexcel" },
        ],
        non_curriculum: false,
      },
      {
        slug: "history",
        title: "History",
        phases: [
          { slug: "primary", title: "Primary" },
          { slug: "secondary", title: "Secondary" },
        ],
        keystages: [
          { slug: "ks1", title: "Key Stage 1" },
          { slug: "ks2", title: "Key Stage 2" },
          { slug: "ks3", title: "Key Stage 3" },
          { slug: "ks4", title: "Key Stage 4" },
        ],
        ks4_options: [
          { slug: "aqa", title: "AQA" },
          { slug: "edexcel", title: "Edexcel" },
        ],
        non_curriculum: false,
      },
      {
        slug: "maths",
        title: "Maths",
        phases: [
          { slug: "primary", title: "Primary" },
          { slug: "secondary", title: "Secondary" },
        ],
        keystages: [
          { slug: "ks1", title: "Key Stage 1" },
          { slug: "ks2", title: "Key Stage 2" },
          { slug: "ks3", title: "Key Stage 3" },
          { slug: "ks4", title: "Key Stage 4" },
        ],
        ks4_options: null,
        non_curriculum: false,
      },
      {
        slug: "music",
        title: "Music",
        phases: [
          { slug: "primary", title: "Primary" },
          { slug: "secondary", title: "Secondary" },
        ],
        keystages: [
          { slug: "ks1", title: "Key Stage 1" },
          { slug: "ks2", title: "Key Stage 2" },
          { slug: "ks3", title: "Key Stage 3" },
          { slug: "ks4", title: "Key Stage 4" },
        ],
        ks4_options: [
          { slug: "aqa", title: "AQA" },
          { slug: "edexcel", title: "Edexcel" },
          { slug: "eduqas", title: "Eduqas" },
          { slug: "ocr", title: "OCR" },
        ],
        non_curriculum: false,
      },
      {
        slug: "physical-education",
        title: "Physical education",
        phases: [
          { slug: "primary", title: "Primary" },
          { slug: "secondary", title: "Secondary" },
        ],
        keystages: [
          { slug: "ks1", title: "Key Stage 1" },
          { slug: "ks2", title: "Key Stage 2" },
          { slug: "ks3", title: "Key Stage 3" },
          { slug: "ks4", title: "Key Stage 4" },
        ],
        ks4_options: [
          { slug: "aqa", title: "AQA" },
          { slug: "core", title: "Core" },
          { slug: "edexcel", title: "Edexcel" },
          { slug: "ocr", title: "OCR" },
        ],
        non_curriculum: false,
      },
      {
        slug: "religious-education",
        title: "Religious education",
        phases: [
          { slug: "primary", title: "Primary" },
          { slug: "secondary", title: "Secondary" },
        ],
        keystages: [
          { slug: "ks1", title: "Key Stage 1" },
          { slug: "ks2", title: "Key Stage 2" },
          { slug: "ks3", title: "Key Stage 3" },
          { slug: "ks4", title: "Key Stage 4" },
        ],
        ks4_options: [
          { slug: "aqa", title: "AQA" },
          { slug: "core", title: "Core" },
          { slug: "edexcelb", title: "Edexcel B" },
          { slug: "eduqas", title: "Eduqas" },
        ],
        non_curriculum: false,
      },
      {
        slug: "rshe-pshe",
        title: "RSHE (PSHE)",
        phases: [
          { slug: "primary", title: "Primary" },
          { slug: "secondary", title: "Secondary" },
        ],
        keystages: [
          { slug: "ks1", title: "Key Stage 1" },
          { slug: "ks2", title: "Key Stage 2" },
          { slug: "ks3", title: "Key Stage 3" },
          { slug: "ks4", title: "Key Stage 4" },
        ],
        ks4_options: null,
        non_curriculum: false,
      },
      {
        slug: "science",
        title: "Science",
        phases: [
          { slug: "primary", title: "Primary" },
          { slug: "secondary", title: "Secondary" },
        ],
        keystages: [
          { slug: "ks1", title: "Key Stage 1" },
          { slug: "ks2", title: "Key Stage 2" },
          { slug: "ks3", title: "Key Stage 3" },
          { slug: "ks4", title: "Key Stage 4" },
        ],
        ks4_options: [
          { slug: "aqa", title: "AQA" },
          { slug: "edexcel", title: "Edexcel" },
          { slug: "ocr", title: "OCR" },
        ],
        non_curriculum: false,
      },
      {
        slug: "spanish",
        title: "Spanish",
        phases: [
          { slug: "primary", title: "Primary" },
          { slug: "secondary", title: "Secondary" },
        ],
        keystages: [
          { slug: "ks2", title: "Key Stage 2" },
          { slug: "ks3", title: "Key Stage 3" },
          { slug: "ks4", title: "Key Stage 4" },
        ],
        ks4_options: [
          { slug: "aqa", title: "AQA" },
          { slug: "edexcel", title: "Edexcel" },
        ],
        non_curriculum: false,
      },
    ],
    tab: "units",
  },
  pageData: {
    header: {
      introText:
        "Oak offers complete curriculum support for clarity and coherence in every national curriculum subject - designed by experts, for every classroom.",
      image: {
        ...mockImageAsset("header"),
        altText: null,
        isPresentational: true,
      },
    },
    guidingPrinciples: {
      textRaw: portableTextFromString(
        "We have crafted a set of overarching principles that describe the features important to our curricula in all subjects.",
      ),
      image: {
        ...mockImageAsset("guidingprinciples"),
        altText: null,
        isPresentational: true,
      },
      principles: [
        {
          heading: " Evidence-informed",
          text2Raw: portableTextFromString(
            "Our approach enables the rigorous application of research outcomes, science of learning and impactful best practice.",
          ),
        },
        {
          heading: " Knowledge and vocabulary rich",
          text2Raw: portableTextFromString(
            "Our curriculum is knowledge and vocabulary rich so that pupils build on what they already know to develop deep knowledge and apply this through skills.",
          ),
        },
        {
          heading: "Sequenced and coherent",
          text2Raw: portableTextFromString(
            "We carefully and purposefully sequence our curriculum to ensure that pupils can build on and make links with existing knowledge. We pay attention to vertical coherence via threads, which map the developments of concepts over time.",
          ),
        },
        {
          heading: " Flexible",
          text2Raw: portableTextFromString(
            "Our curriculum is flexible by design so that schools can use them in a way to fit their setting and meet the varying needs of teachers and their pupils - all aligned to the national curriculum.",
          ),
        },
        {
          heading: "Accessible",
          text2Raw: portableTextFromString(
            "Our curriculum is designed to support all pupils to learn and follows accessibility guidelines. It uses insights from the science of learning to inform how content is designed and presented.",
          ),
        },
        {
          heading: "Diverse",
          text2Raw: portableTextFromString(
            "Our commitment to breadth and diversity in content, language, texts and media can be seen throughout our curriculum, to help pupils feel positively represented.",
          ),
        },
      ],
    },
    curriculumPartners: {
      textRaw: portableTextFromString(
        "We’re hugely grateful to all our curriculum partners past and present, whose insight and expertise have been vital in shaping and refining Oak’s curricula.",
      ),
      current: {
        textRaw: portableTextFromString(
          "Partners involved in the creation of our new curricula (published after September 2022).",
        ),
        partners: [
          {
            logo: {
              ...mockImageAsset("partners1logo"),
              altText: "Association for Citizenship Teaching",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners2logo"),
              altText: "Bristol Beacon",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners3logo"),
              altText: "British Nutrition Foundation",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners4logo"),
              altText: "The Cam Academy Trust",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners5logo"),
              altText: "Cathedral Schools Trust",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners6logo"),
              altText: "Complete PE",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners7logo"),
              altText: "Centre for Industry Education Collaboration",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners8logo"),
              altText: "Design & Technology Association",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners9logo"),
              altText: "Fox Federation",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners10logo"),
              altText: "Future Academies",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners11logo"),
              altText: "Geographical Association",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners12logo"),
              altText: "Geography Southwest",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners13logo"),
              altText: "Knowledge Schools Trust",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners14logo"),
              altText: "Life Lessons",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners15logo"),
              altText: "Mathematics Education Innovation",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners16logo"),
              altText: "NSEAD",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners17logo"),
              altText: "Ormiston Academies Trust",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners18logo"),
              altText: "Pearson",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners19logo"),
              altText: "Pennine Learning",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners20logo"),
              altText: "PE Scholar",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners21logo"),
              altText: "Association for Physical Education",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners22logo"),
              altText: "Raspberry Pi Foundation",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners23logo"),
              altText: "Twyford C of E Academies Trust",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners24logo"),
              altText: "University of York",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners25logo"),
              altText: "Youth Sport Trust",
              isPresentational: null,
            },
          },
        ],
      },
      legacy: {
        textRaw: portableTextFromString(
          "Partners involved in the creation of our previous curricula (published before September 2022).",
        ),
        partners: [
          {
            logo: {
              ...mockImageAsset("partners1logo2"),
              altText: "Ark Curriculum Plus",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners2logo2"),
              altText: "Bright Futures Educational Trust",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners3logo2"),
              altText: "Brookfields Specialist SEN School",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners4logo2"),
              altText: "Dixons Academies Trust",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners5logo2"),
              altText: "Ideas Education Limited",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners6logo2"),
              altText: "Inspiration Trust",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners7logo2"),
              altText: "Interaction & Communication Academy Trust",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners8logo2"),
              altText: "National Centre for Computing Education",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners9logo2"),
              altText: "NCELP",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners10logo2"),
              altText: "National Drama",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners11logo2"),
              altText: "Reach Academy Feltham",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners12logo2"),
              altText: "St Giles School, Retford",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners13logo2"),
              altText: "Star Academies",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners14logo2"),
              altText: "St Martins School",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners15logo2"),
              altText: "Storytelling Schools",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners16logo2"),
              altText: "Swiss Cottage School Development & Research Centre",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners17logo2"),
              altText: "Tenax Schools Trust",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners18logo2"),
              altText: "The Sea View Trust",
              isPresentational: null,
            },
          },
          {
            logo: {
              ...mockImageAsset("partners19logo2"),
              altText: "Trinity MAT",
              isPresentational: null,
            },
          },
        ],
      },
    },
    seo: null,
  },
};
