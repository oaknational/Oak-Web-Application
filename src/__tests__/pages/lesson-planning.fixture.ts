import { mockImageAsset, portableTextFromString } from "../__helpers__/cms";

import { PlanALessonPage } from "@/common-lib/cms-types";
import type { PlanALessonProps } from "@/pages/lesson-planning";
import { topNavFixture } from "@/node-lib/curriculum-api-2023/fixtures/topNav.fixture";

const block = (style: string, text: string, index: number) => ({
  _key: `lesson-planning-${index}`,
  _type: "block",
  style,
  markDefs: [],
  children: [
    { _key: `lesson-planning-${index}-span`, _type: "span", marks: [], text },
  ],
});

export const testPlanALessonPageData: PlanALessonPage = {
  id: "planALessonCorePage",
  hero: {
    heading: "test",
    summaryPortableText: portableTextFromString("test"),
    image: { ...mockImageAsset(), altText: "alt text hero" },
    author: {
      id: "13719a7b-4f00-4816-883a-8aded2a5c703",
      name: "Katie Marl",
      role: "Primary Curriculum Design Lead",
      image: {
        altText: "alt text",
        asset: {
          _id: "image-586258ca4b3b23d1a6fc47979841e5a5eb3dc36c-320x256-png",
          url: "https://cdn.sanity.io/images/cuvjke51/production/586258ca4b3b23d1a6fc47979841e5a5eb3dc36c-320x256.png",
        },
        hotspot: null,
      },
      bioPortableText: null,
      socials: null,
    },
  },
  content: [
    {
      type: "PlanALessonPageContent",
      navigationTitle: "test nav content",
      bodyPortableText: portableTextFromString("this is content"),
      anchorSlug: {
        current: "test-nav-content",
      },
    },
    {
      type: "PlanALessonPageContent",
      navigationTitle: "test content 2",
      bodyPortableText: portableTextFromString("content 2"),
      anchorSlug: {
        current: "test-content-2",
      },
    },
    {
      type: "PlanALessonPageFormBlock",
      navigationTitle: "form",
      bodyPortableText: portableTextFromString("form"),
      form: {
        title: "fff",
      },
    },
  ],
  seo: {
    title: "test",
    description: "test",
    canonicalURL: null,
  },
};

/*
 * Storybook full-page fixture (lesson-planning.view.stories.tsx)
 */
export const lessonPlanningPageFixture: PlanALessonProps = {
  topNav: topNavFixture,
  posts: [
    {
      id: "70ea7270-69eb-41fa-8133-53f3b73cb8a7",
      title: "Supporting pupils to build healthy, respectful relationships",
      slug: "supporting-pupils-to-build-healthy-respectful-relationships",
      summaryPortableText:
        "Find out how Oak’s updated RSHE resources can reduce planning time and help you teach healthy relationships and sensitive topics in line with the new statutory guidance from September 2026.",
      author: {
        name: "Blog Author",
        id: "author-1",
        image: mockImageAsset("post1author"),
        role: "Citizenship and RSHE (PSHE) subject lead",
      },
      category: { title: "Lesson planning", slug: "lesson-planning" },
      date: "2026-07-15T00:00:00.000Z",
      mainImage: {
        ...mockImageAsset("post1mainimage"),
        altText:
          "A female teacher at the front of a class teaching from an interactive board, with pupils watching",
        isPresentational: null,
      },
      type: "blog-post",
    },
    {
      id: "4fb6af3f-d6a7-4005-8a90-816e52a13b06",
      title: "Teaching the rule of law",
      slug: "teaching-the-rule-of-law",
      summaryPortableText:
        "Support your pupils to understand the rule of law with new, free lesson resources from Oak. Developed with ACT and the Attorney General’s Office, these adaptable lessons help you confidently teach your pupils about fairness, rights and the role of law in everyday life.",
      author: {
        name: "Blog Author",
        id: "author-2",
        image: mockImageAsset("post2author"),
        role: "Citizenship and RSHE (PSHE) subject lead",
      },
      category: { title: "Lesson planning", slug: "lesson-planning" },
      date: "2026-07-02T00:00:00.000Z",
      mainImage: {
        ...mockImageAsset("post2mainimage"),
        altText:
          "A teacher supports a pupil with a worksheet while other pupils work at their desks in a classroom.",
        isPresentational: null,
      },
      type: "blog-post",
    },
    {
      id: "7f63d74f-9b50-410f-bd7d-74ea180a0ca4",
      title:
        "Teaching something new next year? Five ways to get ahead before September",
      slug: "teaching-something-new-next-year-five-ways-to-get-ahead-before-september",
      summaryPortableText:
        "Teaching a new year group, key stage or an unfamiliar subject in September? Build confidence with practical advice, free curriculum plans, adaptable teaching resources and AI tools to help you plan faster and strengthen subject knowledge.\n",
      author: {
        name: "Blog Author",
        id: "author-3",
        image: mockImageAsset("post3author"),
        role: "Delivery Lead & Primary Specialist",
      },
      category: { title: "Lesson planning", slug: "lesson-planning" },
      date: "2026-07-01T00:00:00.000Z",
      mainImage: {
        ...mockImageAsset("post3mainimage"),
        altText:
          "A teacher sat a desk in an empty classroom trying to lesson plan",
        isPresentational: null,
      },
      type: "blog-post",
    },
    {
      id: "ea3754b0-d746-4a2a-a4e5-49cf6dc9fca4",
      title:
        "A new chapter for schools: Making the most of Erasmus+ and Oak resources ",
      slug: "a-new-chapter-for-schools-making-the-most-of-erasmus-and-oak-resources",
      summaryPortableText:
        "Prepare your pupils for Erasmus+ with Oak’s free curriculum resources. Discover how languages and other subject resources can build confidence for international collaboration, plus guidance from the British Council on accessing Erasmus+ opportunities.",
      author: {
        name: "Blog Author",
        id: "author-4",
        image: mockImageAsset("post4author"),
        role: "Languages and MFL subject lead",
      },
      category: { title: "Lesson planning", slug: "lesson-planning" },
      date: "2026-06-29T00:00:00.000Z",
      mainImage: {
        ...mockImageAsset("post4mainimage"),
        altText:
          "A group of teachers sat working together in a meeting around a table.",
        isPresentational: null,
      },
      type: "blog-post",
    },
  ],
  pageData: {
    hero: {
      heading: "How to plan a lesson: a helpful guide for teachers",
      summaryPortableText: portableTextFromString(
        "Whether you're an ITT, an ECT or a teacher with many years of experience looking for a fresh perspective on lesson planning, dive into our collective expertise from across the sector. ",
      ),
      image: {
        ...mockImageAsset("hero"),
        altText: "A teacher handing out worksheets to pupils in a classroom",
        isPresentational: false,
      },
      author: {
        name: "The Curriculum Design Team",
        bioPortableText: portableTextFromString(
          "Our curriculum design team are an experienced group of teachers with years of curriculum expertise and strategic thinking behind them. Together, that have been overseeing our brand new curriculum offer with our expert partners, in order to make sure classroom teachers have access to excellent resources for their planning.",
        ),
        image: mockImageAsset("heroauthor"),
        id: "1a61ab51-02c2-4994-a33d-daeb56af8621",
        role: null,
        slug: { current: "the-curriculum-design-team" },
        socials: null,
      },
    },
    content: [
      {
        type: "PlanALessonPageContent",
        bodyPortableText: [
          block(
            "normal",
            "We’ve pooled the knowledge of experts from across the teaching community in one place. From high-level to everyday lesson planning and resourcing, it’s all right here, created by experts.",
            1,
          ),
          block(
            "normal",
            "We also have thousands of teaching resources and curriculum plans across national curriculum subjects. Whether you’re creating new lessons, refreshing your approach, or solving a last-minute challenge, our resources give you a strong foundation that means you get there faster.",
            2,
          ),
          block(
            "normal",
            "Read on for a full guide to lesson planning, plus tips on how to use our resources to save yourself time.",
            3,
          ),
          {
            _ref: "e9ecd2bb-67f0-4463-afd1-886070fe28a3",
            _type: "video",
            _key: "269443098084",
            contentType: "video",
            title: "Who we are V2",
            transcript: [
              {
                _type: "block",
                children: [
                  {
                    text: "﻿Our mission here at Oak National Academy is to support great teaching. We do that through two goals.",
                    _key: "d75788ee-b1b2-4dbd-930f-8f7b4dbfc8d4",
                    _type: "span",
                    marks: [],
                  },
                ],
                markDefs: [],
                style: "normal",
                _key: "f242609a-645a-4d5f-b66e-6d04dd21cc8e",
              },
              {
                children: [
                  {
                    _key: "407a0438ca7d",
                    _type: "span",
                    marks: [],
                    text: "First is we are aiming to lower teacher workload, and we're trying to do that by providing really high-quality starting points for your lesson planning through our teaching resources, slide decks, quizzes, and worksheets.",
                  },
                ],
                markDefs: [],
                style: "normal",
                _key: "346cbcf7f048",
                _type: "block",
              },
              {
                markDefs: [],
                style: "normal",
                _key: "0f76a18a48cc",
                _type: "block",
                children: [
                  {
                    text: "Second, we're helping improve pupil outcomes by providing access to really high-quality curricula.",
                    _key: "53934cd76555",
                    _type: "span",
                    marks: [],
                  },
                ],
              },
              {
                style: "normal",
                _key: "83f1ef97159a",
                _type: "block",
                children: [
                  {
                    text: "There are two unique things about Oak National Academy. First, and it's a first, we're creating curricula for key stages 1 to 4 across all of national curriculum subjects, and that includes thousands of slides, worksheets, and quizzes, to use as a high-quality starting point in your lesson planning.",
                    _key: "b44d4cbdd537",
                    _type: "span",
                    marks: [],
                  },
                ],
                markDefs: [],
              },
              {
                style: "normal",
                _key: "554dc5b08636",
                _type: "block",
                children: [
                  {
                    marks: [],
                    text: "And second, we are creating a video library of teachers teaching all of that content, which is a really powerful resource for ECTs, non-specialists, and to use in cover, or even to analyse in professional development sessions.",
                    _key: "6e5c6a2adabf",
                    _type: "span",
                  },
                ],
                markDefs: [],
              },
            ],
            video: {
              asset: {
                assetId: "example-asset-id",
                playbackId: "example-playback-id",
                thumbTime: null,
              },
            },
            id: "e9ecd2bb-67f0-4463-afd1-886070fe28a3",
          },
        ],
        navigationTitle: "Welcome",
        anchorSlug: { current: "welcome" },
      },
      {
        type: "PlanALessonPageContent",
        bodyPortableText: [
          block(
            "normal",
            "First things first. Where does your lesson sit within the planned curriculum?",
            4,
          ),
          block(
            "normal",
            "It’s important to know what concepts, ideas and connections you want your pupils to develop over time so that you can plan the steps to make this happen.",
            5,
          ),
          block(
            "normal",
            "Your lesson should reflect a small step that is part of a wider coherent curriculum plan. View our curriculum plans to see what units make up our curriculum and what lessons make up our units, all carefully thought through to build pupils' knowledge. ",
            6,
          ),
          {
            _ref: "36c8a5c0-871a-438a-8154-07efd2abaf4b",
            _type: "video",
            _key: "f0d0cf68fb2b",
            contentType: "video",
            title: "Teacher modelling our curriculum plans online",
            transcript: [
              {
                children: [
                  {
                    _type: "span",
                    marks: [],
                    text: "A teacher demonstrating how to access our curriculum plans online",
                    _key: "d10c1bcc3d08",
                  },
                ],
                markDefs: [],
                style: "normal",
                _key: "31b3254c333d",
                _type: "block",
              },
            ],
            video: {
              asset: {
                assetId: "example-asset-id",
                playbackId: "example-playback-id",
                thumbTime: null,
              },
            },
            id: "36c8a5c0-871a-438a-8154-07efd2abaf4b",
          },
          block(
            "normal",
            "When planning a lesson, you will want to think about your school’s expectations for what happens in a lesson. These might include:",
            7,
          ),
          block(
            "normal",
            "How to start a lesson\nWe suggest beginning with a starter quiz to activate prior knowledge.\n",
            8,
          ),
          block(
            "normal",
            "When to build in explanation, checks for understanding and practice\nThese three steps and their order are really important. All of our teaching resources have checks for understanding following an explanation so that you can quickly assess if your pupils have understood your explanation. Finally, practice consolidates this knowledge.\n",
            9,
          ),
          block(
            "normal",
            "Quizzing\nOur teaching resources include an exit quiz so that you can check pupils' understanding at the end of a lesson.",
            10,
          ),
          block(
            "normal",
            "However, it’s really important to check what your school expects lessons to look like. These are some of the foundations you could use to start your planning.",
            11,
          ),
          block(
            "normal",
            "Are you already confident about where the lesson sits within the curriculum plan? Let’s jump straight into the planning basics, including how to plan a lesson and how long this could take you.",
            12,
          ),
        ],
        navigationTitle: "How to write a lesson plan: what are the basics?",
        anchorSlug: {
          current: "how-to-write-a-lesson-plan-what-are-the-basics",
        },
      },
      {
        type: "PlanALessonPageContent",
        bodyPortableText: [
          block(
            "normal",
            "If you’re using a lesson plan to guide your classroom practice, remember that the most important part of the process is the thinking that goes into it.",
            13,
          ),
          block(
            "normal",
            "Only you can decide what is right for your lesson plan, as only you know your school and your pupils. If you’re happy about where your lesson will sit within the school’s curriculum plans and units of study, you might want to consider these factors when putting a lesson plan together:",
            14,
          ),
          block(
            "normal",
            "Your school’s policy\nEvery school will have different expectations for what lessons will look like because each school will have its own approach to curriculum. Check your school’s policy to make sure you’re meeting these requirements when planning.\n\n",
            15,
          ),
          block(
            "normal",
            "The confidence and strength of your pupils\nWhat is their prior knowledge? What are they building towards? And, what is the classroom dynamic? All of these could inform how you plan your lessons. You may also consider whether you have any support available in the lesson, such as a teaching assistant, and how they can help you.\n\n",
            16,
          ),
          block(
            "normal",
            "Lesson length\nThis is an important logistical factor. You will want to avoid overrunning or underestimating the length of the lesson.\n\n",
            17,
          ),
          block(
            "normal",
            "Subject knowledge\nNobody can be an expert on all things. But, you will need to make sure knowledge is secure when you start teaching a new topic or subject. You could use our resources to upskill and close knowledge gaps. You can also read further advice about how to build confidence when teaching a new subject.",
            18,
          ),
          {
            _type: "quote",
            attribution: "Year 5 Teacher",
            text: "As a newly qualified teacher I found having a structured path of lessons to teach a unit really helped with the coverage of the genre and your resources are easily adaptable to what I am teaching.",
            _key: "0fdb10f2a44e",
          },
        ],
        navigationTitle: "Deciding what to put into your teaching lesson plan",
        anchorSlug: {
          current: "deciding-what-to-put-into-your-teaching-lesson-plan",
        },
      },
      {
        type: "PlanALessonPageContent",
        bodyPortableText: [
          block(
            "normal",
            "Firstly, what are ‘learning and lesson objectives’? We call them ‘learning outcomes’ and they are the skills or knowledge your pupils should have gained by the end of your lesson. Your school or educational setting might call them something slightly different. ",
            19,
          ),
          block(
            "normal",
            "Creating clear learning outcomes is crucial to make sure there's a cohesive and, most importantly focussed, learning journey through the lesson. If you know what you’re aiming to achieve when planning for your pupils, this can help secure clear outcomes and successes.",
            20,
          ),
          block(
            "normal",
            "Need to write a learning objective? Search for the topic or keyword and explore our teaching resources. There, you'll find examples of learning outcomes, just like the one in the image below, that might just inspire your own. ",
            21,
          ),
          {
            ...mockImageAsset("4bodyportabletext4"),
            altText:
              "Image shows a lesson page on the Oak website with a learning objective circled. The learning objective reads: You can describe where a place is and how to get there using the address, maps and geographical vocabulary.",
            isPresentational: false,
            _key: "f55bc16e912a",
            _type: "imageWithAltText",
          },
          block(
            "normal",
            "Interested in learning more about how we can help you with lesson planning? Sign up below to be kept updated on our latest curriculum and AI developments and get other helpful content by email. Unsubscribe at any time. Read our privacy policy.",
            22,
          ),
          {
            _type: "formWrapper",
            formId: "04e097ab-f484-4b1a-826c-96a7d999ebb3",
            title: "Sign up for updates",
            _key: "b45f12158b19",
          },
        ],
        navigationTitle: "Learning and lesson objectives",
        anchorSlug: { current: "learning-and-lesson-objectives" },
      },
      {
        type: "PlanALessonPageContent",
        bodyPortableText: [
          block(
            "normal",
            "When planning your lessons, you might need to adapt lesson structures, resources and approaches to meet the needs of your pupils and your own planning schedules.",
            23,
          ),
          block(
            "normal",
            "For example, you might be introducing a new topic and want to hook pupils in. In this case, you might alter the usual cadence of the lesson as you get started on something completely new.",
            24,
          ),
          block(
            "normal",
            "If you’re in the flow of planning, you might find that having an outline or standard template and structure helps you move through things more quickly, in addition to providing pupils with familiarity and routine.",
            25,
          ),
          block(
            "normal",
            "Alternatively, you might want to update your lesson objectives or learning outcomes and tweak resources so that they reflect these priorities.",
            26,
          ),
        ],
        navigationTitle: "Creating your lesson plan structure",
        anchorSlug: { current: "creating-your-lesson-plan-structure" },
      },
      {
        type: "PlanALessonPageContent",
        bodyPortableText: [
          {
            ...mockImageAsset("6bodyportabletext2"),
            _key: "fcb2f730b4d9",
            _type: "imageWithAltText",
            isPresentational: true,
          },
          block(
            "normal",
            "Explanation, modelling and checks for understanding, are important when teaching any subject and phase. But, what is modelling?",
            27,
          ),
          block(
            "normal",
            "Modelling is an impactful strategy to include in your explanations for pupils. It means showing the pupils exactly how to achieve skills or knowledge by demonstrating it in front of them.",
            28,
          ),
          block(
            "normal",
            "It’s good to know how to make meaningful models for your pupils, and particularly how to model a difficult concept, as pupils will need the most support to unlock this learning.",
            29,
          ),
          block(
            "normal",
            "Carefully planned modelling can even help you to pre-empt and expose common misconceptions, particularly where a topic is difficult or challenging for your pupils.",
            30,
          ),
          block(
            "normal",
            "Want inspiration? Alongside our teaching resources, we include a video of an experienced teacher delivering the lesson using the resources. ",
            31,
          ),
          {
            _type: "video",
            _key: "2224e6bd4ca5",
            _ref: "da708f97-5558-4f90-8b81-00d896234f35",
            contentType: "video",
            title: "Teacher modelling an Oak lesson online",
            transcript: [
              {
                children: [
                  {
                    _key: "c84c012b9075",
                    _type: "span",
                    marks: [],
                    text: "A teacher demonstrating how to navigate an Oak lesson online",
                  },
                ],
                markDefs: [],
                style: "normal",
                _key: "fdbca2049838",
                _type: "block",
              },
            ],
            video: {
              asset: {
                assetId: "example-asset-id",
                playbackId: "example-playback-id",
                thumbTime: null,
              },
            },
            id: "da708f97-5558-4f90-8b81-00d896234f35",
          },
        ],
        navigationTitle: "Explanation and modelling in teaching",
        anchorSlug: { current: "explanation-and-modelling-in-teaching" },
      },
      {
        type: "PlanALessonPageContent",
        bodyPortableText: [
          block(
            "normal",
            "‘Task-based learning’ is the practice that your pupils do in order to consolidate your teaching. Your pupils will learn over time, through carefully sequenced concepts and ideas and repeated practice.",
            32,
          ),
          block(
            "normal",
            "These concepts and ideas need to be broken down into smaller chunks. That’s where your individual units and lessons come in. Your objectives for these feed into the bigger picture. These units and lessons are the small steps that build towards the desired learning outcomes, and they need repeated practice to secure learning over time.",
            33,
          ),
          block(
            "normal",
            "We structure our resources around learning cycles, which use ‘practice’ repeatedly as a key step to promote pupil progress.",
            34,
          ),
          block(
            "normal",
            "Of course, the practice within each subject and phase will look different, depending on your pupils, context and the curriculum you are following. Why not use our worksheet tasks as a foundation for your lesson planning or for inspiration before doing it independently? \n",
            35,
          ),
          {
            ...mockImageAsset("7bodyportabletext5"),
            isPresentational: false,
            _key: "260e6da973f3",
            _type: "imageWithAltText",
            altText: "Image is of two worksheets from Oak National Academy",
          },
        ],
        navigationTitle: "Practice or task-based learning",
        anchorSlug: { current: "practice-or-task-based-learning" },
      },
      {
        type: "PlanALessonPageContent",
        bodyPortableText: [
          block(
            "normal",
            "When you’re teaching a lesson, it’s important to know that your pupils understand what you are delivering. But, how do you check for understanding?",
            36,
          ),
          block(
            "normal",
            "We suggest that you check for understanding after each explanation. After all, it’s really important that your valuable time is maximised and pupils are able to understand everything you’re sharing with them.",
            37,
          ),
          block(
            "normal",
            "Checking for understanding regularly throughout the lesson allows you to make the most of your time and theirs. It can capture misconceptions before they become embedded, reinforce pupil progress and help them to access the next steps of your subject curriculum.",
            38,
          ),
          block(
            "normal",
            "Want to see an example? Look out for the ‘check’ icon in our slide decks for a suggestion of how you might check for understanding in the lesson after a teacher explanation.",
            39,
          ),
          {
            ...mockImageAsset("8bodyportabletext5"),
            _key: "d107a0abce33",
            _type: "imageWithAltText",
            isPresentational: true,
          },
        ],
        navigationTitle: "Checking for understanding",
        anchorSlug: { current: "checking-for-understanding" },
      },
      {
        type: "PlanALessonPageContent",
        bodyPortableText: [
          block(
            "normal",
            "All teachers support pupils of different abilities. Each pupil has their unique strengths and weaknesses, in addition to trends that you might notice across a class or even whole cohorts, such as a year group.",
            40,
          ),
          block(
            "normal",
            "To help your learners achieve the best possible progress on their learning journey, you’ll want to adapt your lessons for your classes. For pupils or classes that need extra support, you might want to use scaffolding. ",
            41,
          ),
          block(
            "normal",
            "Scaffolding in an educational context refers to the extra steps or support your pupils might need to reach the desired educational outcome. They are the ‘temporary devices and procedures used by teachers to support students as they learn strategies’.",
            42,
          ),
          block(
            "normal",
            "The Education Endowment Foundation defines it as ‘a metaphor for temporary support that is removed when it is no longer required’.",
            43,
          ),
          block(
            "normal",
            "This could involve adding additional practice, changing the pace, adapting your class explanation, or using models that are broken into more chunks. ",
            44,
          ),
        ],
        navigationTitle: "Scaffolding",
        anchorSlug: { current: "scaffolding" },
      },
      {
        type: "PlanALessonPageContent",
        bodyPortableText: [
          block(
            "normal",
            "Getting to grips with teaching can be challenging. Whether you’re starting a new school, teaching a new topic, planning a curriculum or refreshing units of study - we’ve got you covered.",
            45,
          ),
          block(
            "normal",
            "We’re here to guide you with our expertise so that you can feel confident that the decisions you make are right for you and your pupils.",
            46,
          ),
          block(
            "normal",
            "That’s why, alongside the slide decks, worksheets and quizzes we provide, you can also find a ‘teacher tip’ and ‘common misconception’ to help guide your instruction.",
            47,
          ),
        ],
        navigationTitle: "Classroom ideas: making the most of our resources",
        anchorSlug: {
          current: "classroom-ideas-making-the-most-of-our-resources",
        },
      },
      {
        type: "PlanALessonPageContent",
        bodyPortableText: [
          block(
            "normal",
            "You’ve got an excellent curriculum in place and your teaching resources are prepared. Now it’s time to head into the classroom. Good luck!",
            48,
          ),
          block(
            "normal",
            "Planning lessons and teaching is an ever-evolving process. As you progress through the year, you should continue to ask yourself: what is working, and what could be even better? It might be small tweaks to the strategies you are using in the classroom and the way you are explaining concepts to your pupils, right through to bigger ideas about your wider curriculum.",
            49,
          ),
          block(
            "normal",
            "Want more helpful tips and guidance on lesson planning and teaching? Sign up below to be kept updated on our latest curriculum developments and other helpful content by email. Unsubscribe at any time. Read our privacy policy.",
            50,
          ),
          {
            title: "Sign up for email updates",
            _key: "7d3d1e687da7",
            _type: "formWrapper",
            formId: "c9ce863c-3772-43ab-9b2e-67d0a8f60427",
          },
        ],
        navigationTitle: "Reflection",
        anchorSlug: { current: "reflection" },
      },
      {
        type: "PlanALessonPageContent",
        bodyPortableText: [
          block("normal", "How to plan lessons with Aila", 51),
          block(
            "normal",
            "AI tools can help teachers in numerous ways, including saving time on tasks like making resources or quizzes. However, it’s important to carefully consider which AI tools are suitable for lesson planning.",
            52,
          ),
          block(
            "normal",
            "What teachers should consider when using AI in education:",
            53,
          ),
          block(
            "normal",
            "How can I be sure that the AI tool will provide me with resources that are aligned with the national curriculum in England?",
            54,
          ),
          block(
            "normal",
            "How can I be sure the AI tool will produce resources that are safe and accurate to use in the classroom?",
            55,
          ),
          block("normal", "Meet Aila: your AI lesson planner", 56),
          block(
            "normal",
            "As an AI tool for teachers, Aila, our AI lesson assistant, is unique. It’s been built by a team of educators and AI developers, and designed with teachers in mind, to help them save time planning lessons and creating resources for their pupils and classroom.",
            57,
          ),
          block(
            "normal",
            "Aila can transform your lesson prep and help speed things along —giving you more time to bring your lessons to life. ",
            58,
          ),
          {
            _type: "video",
            _key: "359fa4aa5f2b",
            _ref: "55c24177-f713-430e-997e-fd27861ff527",
            contentType: "video",
            title:
              "Giving teachers a starting point with safe, curriculum-aligned AI tools",
            transcript: [
              {
                _type: "block",
                children: [
                  {
                    _key: "bbb4a87bb23b",
                    _type: "span",
                    marks: [],
                    text: "(Upbeat music)",
                  },
                ],
                markDefs: [],
                style: "normal",
                _key: "826ca1b5a401",
              },
              {
                _type: "block",
                children: [
                  {
                    _key: "c0d210cb7508",
                    _type: "span",
                    marks: [],
                    text: "Ross, Year 6 teacher:",
                  },
                ],
                markDefs: [],
                style: "normal",
                _key: "20e734882c1f",
              },
              {
                style: "normal",
                _key: "931b92aa-1654-41a7-b48b-ba6a867b78ac",
                _type: "block",
                children: [
                  {
                    text: "\"Hey, there. Welcome to school. Let's go and have a look around. So I'm finding using the AI tools from Oak really useful as a teacher.\" ",
                    _key: "1a02e938-99a4-4a4a-b061-ab154ae29e72",
                    _type: "span",
                    marks: [],
                  },
                ],
                markDefs: [],
              },
              {
                children: [
                  {
                    _key: "baf7fc9dd2f0",
                    _type: "span",
                    marks: [],
                    text: "Use Oak's AI tools including Aila, Oak's AI lesson assistant, to create:",
                  },
                ],
                markDefs: [],
                style: "normal",
                _key: "316427d71d96",
                _type: "block",
              },
              {
                _type: "block",
                children: [
                  {
                    _type: "span",
                    marks: [],
                    text: "- Lesson plans",
                    _key: "721e254ce754",
                  },
                ],
                markDefs: [],
                style: "normal",
                _key: "7b1416373100",
              },
              {
                style: "normal",
                _key: "c2c6ce883f9b",
                _type: "block",
                children: [
                  {
                    _key: "c1a18672a03e",
                    _type: "span",
                    marks: [],
                    text: "- Slide decks",
                  },
                ],
                markDefs: [],
              },
              {
                _key: "f73ced1a91c8",
                _type: "block",
                children: [
                  {
                    text: "- Quizzes, tasks and worksheets",
                    _key: "369a8ef3fc56",
                    _type: "span",
                    marks: [],
                  },
                ],
                markDefs: [],
                style: "normal",
              },
              {
                style: "normal",
                _key: "d191c65d-a915-4ef0-9fcf-a63b06bcd484",
                _type: "block",
                children: [
                  {
                    _type: "span",
                    marks: [],
                    text: "\"I've been using it quite a lot for some of the planning for things like history and geography, where I've been using it to find ideas for sequences of lessons.\" ",
                    _key: "4a6c7fb3-48c8-4db3-b05b-024f0b80bd94",
                  },
                ],
                markDefs: [],
              },
              {
                _key: "b8bd316e1f47",
                _type: "block",
                children: [
                  {
                    _key: "6e293f335cc9",
                    _type: "span",
                    marks: [],
                    text: "Jan, Principal:",
                  },
                ],
                markDefs: [],
                style: "normal",
              },
              {
                _type: "block",
                children: [
                  {
                    _key: "f1108b91-fa04-4881-a936-e4e712e8444a",
                    _type: "span",
                    marks: [],
                    text: "\"First of all, I think it's important to address workload. We know, and we've been exploring that using tools like Aila are effective in helping us think and plan about what we're delivering in a lesson. ",
                  },
                ],
                markDefs: [],
                style: "normal",
                _key: "55572ac4-e92d-4a91-8bc2-8669b67c840b",
              },
              {
                style: "normal",
                _key: "c6b4b31a-6f66-4fa0-aa04-b969fe5ec64b",
                _type: "block",
                children: [
                  {
                    text: "The content I've seen coming through in the lesson designs and in the lessons I've seen, there's integrity to the curriculum and fidelity to the curriculum, which is really important obviously to us.\"",
                    _key: "6be41f40-7712-403d-bb45-65de3c47d2ab",
                    _type: "span",
                    marks: [],
                  },
                ],
                markDefs: [],
              },
              {
                _key: "4882b2ff6269",
                _type: "block",
                children: [
                  {
                    marks: [],
                    text: "Ross, Year 6 Teacher:",
                    _key: "02c4e9594555",
                    _type: "span",
                  },
                ],
                markDefs: [],
                style: "normal",
              },
              {
                _type: "block",
                children: [
                  {
                    marks: [],
                    text: '"As well as I think tailoring some of the resources to our particular demographics."',
                    _key: "b2de85f72911",
                    _type: "span",
                  },
                ],
                markDefs: [],
                style: "normal",
                _key: "e44b8784aeec",
              },
              {
                markDefs: [],
                style: "normal",
                _key: "958a5eae809f",
                _type: "block",
                children: [
                  {
                    _type: "span",
                    marks: [],
                    text: "Anna, Year 2 Teacher:",
                    _key: "ebd81ca40c61",
                  },
                ],
              },
              {
                markDefs: [],
                style: "normal",
                _key: "92f65e95-c24e-48cb-8706-a10fc1f7bba9",
                _type: "block",
                children: [
                  {
                    _type: "span",
                    marks: [],
                    text: '"Let\'s get started. So how have you been getting on with using the AI tool?"',
                    _key: "1f57d68d-af19-49c2-8fe5-6410dd83b673",
                  },
                ],
              },
              {
                _key: "9e254bd2ad18",
                _type: "block",
                children: [
                  {
                    marks: [],
                    text: "Ross, Year 6 Teacher: ",
                    _key: "e963694eeac0",
                    _type: "span",
                  },
                ],
                markDefs: [],
                style: "normal",
              },
              {
                style: "normal",
                _key: "f7e3d08c-7efe-49ec-97d1-cc4526967e86",
                _type: "block",
                children: [
                  {
                    _type: "span",
                    marks: [],
                    text: "\"It kind of solves that blank-page syndrome where you've got to plan a sequence of lessons or a lesson itself, and you might not know the best way in, best way to start. These AI tools get you over that initial hurdle and get you going.  And even if it does sort of 80, 90% and you've got to finish it off, I think that frees up a little bit of extra time to kind of catch people in the staff room, get a cup of tea, and get out of here in the afternoon just a little bit earlier.\"",
                    _key: "05d7dd61-98d1-4c3f-9602-3f4b6ac4bba9",
                  },
                ],
                markDefs: [],
              },
              {
                _key: "c764bf775b08",
                _type: "block",
                children: [
                  {
                    _key: "9e4a88914ac3",
                    _type: "span",
                    marks: [],
                    text: "Anna, Year 2 Teacher: ",
                  },
                ],
                markDefs: [],
                style: "normal",
              },
              {
                _key: "1f6304ef-8018-4a17-929e-bc077589a53d",
                _type: "block",
                children: [
                  {
                    _key: "80c69911-242a-4f2b-b199-b7af471ba6b1",
                    _type: "span",
                    marks: [],
                    text: '"Being able to wind down, that teachers really need to be the best person they can be in the classroom."',
                  },
                ],
                markDefs: [],
                style: "normal",
              },
              {
                markDefs: [],
                style: "normal",
                _key: "a0f679562b8a",
                _type: "block",
                children: [
                  {
                    _key: "ecb7dee1ee58",
                    _type: "span",
                    marks: [],
                    text: "Ross, Year 6 Teacher: ",
                  },
                ],
              },
              {
                children: [
                  {
                    _type: "span",
                    marks: [],
                    text: "\"I think the main thing is that it is really easy to use. It's safe, it's reliable, and it produces content that is ready to use with only a few tweaks. I haven't seen anything that's out there that does the job half as well.\"",
                    _key: "22819ec3d2b3",
                  },
                ],
                markDefs: [],
                style: "normal",
                _key: "e8db27667126",
                _type: "block",
              },
              {
                style: "normal",
                _key: "c5c74db48b67",
                _type: "block",
                children: [
                  {
                    _key: "00842c5b7e34",
                    _type: "span",
                    marks: [],
                    text: "Jan, Principal: ",
                  },
                ],
                markDefs: [],
              },
              {
                _type: "block",
                children: [
                  {
                    _type: "span",
                    marks: [],
                    text: "\"And it really adheres and aligns to the work we've done on teachers being even more confident and secure about the pedagogy, understanding about the key components of lessons and the effectiveness of the way to deliver those lessons. And I think they've been excited to learn professionally along with a trusted tool to be able to do that. ",
                    _key: "67f4453a-cac2-4477-a96c-303502f5e419",
                  },
                ],
                markDefs: [],
                style: "normal",
                _key: "61279055-763a-49f9-b3c9-69994a3057a4",
              },
              {
                children: [
                  {
                    _key: "628a27b28f24",
                    _type: "span",
                    marks: [],
                    text: "Yeah, that's the biggest advantage I've seen.\"",
                  },
                ],
                markDefs: [],
                style: "normal",
                _key: "694c37d1cc6d",
                _type: "block",
              },
              {
                children: [
                  {
                    _key: "0df3e8f192c0",
                    _type: "span",
                    marks: [],
                    text: "Search Oak AI tools for more.",
                  },
                ],
                markDefs: [],
                style: "normal",
                _key: "c049285a9ff7",
                _type: "block",
              },
            ],
            video: {
              asset: {
                assetId: "example-asset-id",
                playbackId: "example-playback-id",
                thumbTime: 106,
              },
            },
            id: "55c24177-f713-430e-997e-fd27861ff527",
          },
          block(
            "normal",
            "You can use Aila to help you generate a lesson plan, slide deck, quizzes, worksheet, and so much more for any lesson, in any subject, in any key stage. Entirely driven by you, and adaptable to your class.",
            59,
          ),
          block(
            "normal",
            "As you build your lesson in Aila, there are lots of things you can ask it to do. You can read our blog on eight things Aila can do to save you time lesson planning, which includes some great suggestions, including how to personalise lessons to local areas, and how Aila can help you support pupils with SEND.",
            60,
          ),
          block(
            "normal",
            "Find out more about what Aila does and how it works by reading our handy guide, and make use of our ground-breaking tool to give you more time for quality lesson planning.",
            61,
          ),
        ],
        navigationTitle: "Using AI in teaching",
        anchorSlug: { current: "using-ai-in-teaching" },
      },
    ],
    id: "planALessonCorePage",
    seo: {
      title: "Plan a lesson",
      description: "Guidance to help you plan great lessons.",
      canonicalURL: null,
    },
  },
};
