import type { BlogSinglePageProps } from "@/pages/blog/[blogSlug]";
import { topNavFixture } from "@/node-lib/curriculum-api-2023/fixtures/topNav.fixture";
import { mockImageAsset } from "@/__tests__/__helpers__/cms";

const block = (style: string, text: string, index: number) => ({
  _key: `blogSlug-${index}`,
  _type: "block",
  style,
  markDefs: [],
  children: [
    { _key: `blogSlug-${index}-span`, _type: "span", marks: [], text },
  ],
});

const categories = [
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
];

/** /blog/how-to-design-a-unit-of-study */
export const howToDesignAUnitOfStudyFixture: BlogSinglePageProps = {
  blog: {
    id: "e0ae4001-2936-4613-b2ad-8fec90ccacfa",
    title: "How to create a unit of study",
    slug: "how-to-design-a-unit-of-study",
    date: "2023-09-01T00:00:00.000Z",
    author: {
      id: "author-alex",
      name: "Blog Author",
      role: "Subject lead",
    },
    summaryPortableText:
      "Want inspiration to help you design a unit of study? Our handy guide and quick six minute video tutorial take you through the steps we follow.",
    contentPortableText: [
      block(
        "normal",
        "Are you designing a unit of study from scratch or updating one you already have? It can be hard to know where to start. We’re sharing six steps to inspire and inform the way you design coherent and purposeful units for your pupils. Watch our short video and download our free quick guide to use in your planning. ",
        1,
      ),
      block("normal", "Follow these steps to:", 2),
      block(
        "normal",
        "identify the most important content for supporting you to meet your curriculum aims;",
        3,
      ),
      block("normal", "sequence the content into a logical unit plan; and,", 4),
      block("normal", "create effective lesson resources.", 5),
      block(
        "sectionHeading",
        "Watch our video guide on how to write a unit plan",
        6,
      ),
      block(
        "normal",
        "We’ve broken down the approach we take into six steps. Watch our English Subject Lead explain in what you should consider at each stage of the process, in this quick six minute video.",
        7,
      ),
      {
        _key: "blogSlug-8",
        _type: "video",
        title: "How to design a unit of study",
        transcript: [
          {
            markDefs: [],
            style: "normal",
            _key: "bcf63e61-5945-418a-bace-f4727687153a",
            _type: "block",
            children: [
              {
                _type: "span",
                marks: [],
                text: '﻿- Hello, everyone, welcome to this video on how to design a unit of study. I\'m the English Subject Lead here at Oak. I\'m gonna walk you through six steps on how to design a unit of study, using an English unit on "Macbeth" as an example, but you can apply these steps when designing units in any subject. So, let\'s get started. Step one, identify the unit\'s intended outcome. Always start at the end. Why does this unit exist and what do you want it to achieve? For example, it might be preparing pupils for a particular exam, such as a GCSE or providing essential foundational knowledge for a later unit. Once you have established this, decide what you want pupils to know and be able to do by the end of the unit. Try to summarise this in a short sentence or two. This should be the driving force of your unit design. For example, the intended outcome for my "Macbeth" unit could be, by the end of the unit, pupils will have a detailed and nuanced understanding of the plot, characters, themes, and contexts of the play and can write originally and critically about all of them. This intended outcome can then drive the rest of your design. Step two, place the unit within your existing curriculum. First, decide where this new unit fits within the context of your wider curriculum. Is it near the beginning of pupil\'s curriculum journey or towards the end? This will affect how you draw on the rest of the curriculum in your unit design. Then look for similar units within your curriculum. For example, what other Shakespeare units are there? When designing my GCSE "Macbeth" unit, this might include "A Midsummer Night\'s Dream" in year seven, "The Tempest" in year eight, and "Julius Caesar" in year nine. Once I have this information, I need to cross reference what pupils learn in those units with my plans for the new unit. What foundational knowledge or definitions have they already learned that I need to be consistent with? Knowing that will help me to think about how to build on that knowledge. For example, how can I advance pupil\'s understanding of tragedy from "Julius Caesar"? What did they learn about Jacobean England in "The Tempest" that is relevant to "Macbeth"? This thinking will sharpen my unit\'s focus and ensure knowledge develops sequentially and logically within the curriculum. Step three, decide the unit\'s core content and vocabulary. Now you have defined your outcome and placed the unit within the curriculum, you\'ll need to decide on the core content and vocabulary to include. Be methodical. Write down the key learning points you want to cover in the unit. Don\'t worry about organising them into lessons for now, just specify what you want pupils to learn in order to meet your intended outcome. In my "Macbeth" unit, key learning points might include, Shakespeare presents Macbeth as a tragic hero, and James I wrote a book about witchcraft before becoming King of England. Similarly, list the tier two and three vocabulary to teach in this unit. Tier two vocabulary will be transferable across multiple subjects. In my "Macbeth" unit, this might include the words divine and paranoia. Tier three vocabulary is technical and subject specific. In my unit, this might include the words soliloquy and foil. Step four, sequence the content and create a unit plan. You now need to work out how many lessons you have available to teach this content. Will you be teaching it over one half term or two? How many lessons does that total? Get a firm number, but remember to leave space for disruption at the beginning and end of the term, as well as events throughout the period. I would recommend leaving about five lessons of space for disruption and reteaching. Then look at your key learning points and vocabulary lists. Order them into a logical progression. What do pupils need to learn first? What will they learn later? Now, you have confirmed lesson numbers and a knowledge sequence. Start to populate those lessons. Keep it simple at this stage. Distribute the key learning points and vocabulary across the lessons, being mindful of cognitive load and progression. Once you have done this, tweak and tighten it by adding lesson titles and outcomes to each lesson. You might need to adjust or rearrange some key learning points to ensure all lessons are purposeful and manageable. Step five, create the lesson resources in blocks. This is the time intensive part. Start making the lesson resources in the format that works best for you and your colleagues, if you\'re sharing the resources. This might mean making lesson slides, workbooks, or detailed lesson guides. Do whichever will create the best outcomes for your pupils. Making resources around your day-to-day teaching commitments is tough, so try to identify a weekly slot that you can dedicate to it. I find it best to make my resources in blocks of three or four lessons. This helps to solidify logical links between the lesson resources. A good tip is to have four lesson resources open at the same time, so you can quickly flick between them and check consistency. Step six, review and iterate. Well done, you have finished the design process and are now ready to start teaching your new unit, but remember, the design is never really finished. Gather feedback from teachers and pupils every time you teach the unit and then use that feedback to help you iterate the unit. It will help make the unit better and better. So now we\'ve worked through the six steps, I hope you feel more confident to start planning your unit. Good luck and enjoy, and if you need any extra support, download our Quick Guide. It includes all of the steps that I\'ve talked through as well as prompt questions for each to help kickstart your planning. Enjoy.',
                _key: "9fc38a4e-3aed-4c72-829e-6e3830c5b679",
              },
            ],
          },
        ],
        video: {
          asset: {
            assetId: "fixture-asset-id",
            playbackId: "fixture-playback-id",
            thumbTime: 2,
          },
        },
      },
      block("sectionHeading", "Six steps to design a unit of study", 9),
      block(
        "normal",
        "Identify the unit’s intended outcome\nStart at the end. Decide what you want pupils to know and be able to do by the end of the unit.\n",
        10,
      ),
      block(
        "normal",
        "Place the unit within your existing curriculum\nFind units within your existing curriculum that closely match your new unit, so you can make sure knowledge and ideas develop sequentially and logically.\n",
        11,
      ),
      block(
        "normal",
        "Decide on the unit’s core content and vocabulary\nWrite down the key learning points, tier 2 and tier 3 vocabulary that pupils need to learn so you can make sure it’s incorporated.\n",
        12,
      ),
      block(
        "normal",
        "Sequence the content and create a unit plan\nWork out how many lessons you have available to teach the unit and put together a plan that lists each lesson in a sequence.\n",
        13,
      ),
      block(
        "normal",
        "Create the lesson resources in blocks\nIt helps to create the lesson resources in blocks of three or four, so you can create consistency and links between them.\n",
        14,
      ),
      block(
        "normal",
        "Review and iterate\nEach time the unit is taught, gather feedback from the teachers and then iterate the unit to reflect the feedback.",
        15,
      ),
      block("sectionHeading", "Download our free quick guide", 16),
      block(
        "normal",
        "Access our free quick guide. It includes prompt questions for each of the steps, which you can use to guide your next planning session.\n\nSave the document to your Google Drive by clicking on File > Make a copy. Or download a copy by clicking on File > Download.",
        17,
      ),
      {
        label: "Download our quick guide",
        linkType: "external",
        _key: "011119ee2682",
        _type: "cta",
        external:
          "https://docs.google.com/document/d/1ShYtOCs1sQIriL4mN0ma6L0VlChdm1D1Sa5grNnH9N8/edit?usp=sharing",
      },
      block("sectionHeading", "\nLooking for more support?", 18),
      block(
        "normal",
        "Take a look at our guidance on designing a subject curriculum and refreshing your curriculum using Oak resources. ",
        19,
      ),
      block(
        "normal",
        "For more inspiration, explore our curriculum maps to learn about the six curriculum principles that guide our lesson and curriculum design. You can also search our thousands of free, adaptable teaching resources to use for your planning. ",
        20,
      ),
    ],
    category: {
      title: "Curriculum planning",
      slug: "curriculum-planning",
    },
    mainImage: {
      ...mockImageAsset("unitdesignmain"),
      isPresentational: true,
    },
    seo: {
      title: "How To Design A Unit Of Study",
      description:
        "Want inspiration to help you design a unit of study? Our handy guide and quick six minute video tutorial take you through the steps we follow.",
      canonicalURL: null,
    },
  },
  categories,
  topNav: topNavFixture,
};

/** /blog/evolution-of-oak */
export const evolutionOfOakFixture: BlogSinglePageProps = {
  blog: {
    id: "d33f03b2-1ba4-4189-a500-67e08989ec55",
    title: "The evolution of Oak: supporting you to thrive",
    slug: "evolution-of-oak",
    date: "2022-09-07T00:00:00.000Z",
    author: {
      id: "author-sam",
      name: "Blog Author",
      role: "Education team",
    },
    summaryPortableText:
      "It's time for Oak to evolve again. Learn more about our new role and how we plan to grow our support for schools and teachers.",
    contentPortableText: [
      block(
        "normal",
        "Every teacher knows they need to adapt and evolve to help their pupils thrive. In recent years you’ve had this tested like never before.",
        21,
      ),
      block(
        "normal",
        "Now, with the worst of the pandemic behind us, it’s time for Oak to evolve again.",
        22,
      ),
      {
        _key: "blogSlug-23",
        _type: "video",
        title: "Oak is evolving",
        video: {
          asset: {
            assetId: "fixture-asset-id",
            playbackId: "fixture-playback-id",
            thumbTime: 2,
          },
        },
      },
      block(
        "normal",
        "\nWe’ve become an independent public body, and are delighted this means we can continue supporting you for the years to come.",
        24,
      ),
      block(
        "normal",
        "Much will stay the same. You can continue to plan with our thousands of existing lessons and resources.",
        25,
      ),
      block(
        "normal",
        "Keep using our downloadable and editable slides, the pupil worksheets, and the quizzes which project onto your whiteboard. Carry on accessing our video lessons that inspire your teaching, and checking out our detailed curriculum plans.",
        26,
      ),
      block(
        "normal",
        "But in the coming years, we’ve big plans to try and make your life a little easier. We’ll be concentrating on growing our support in two areas:",
        27,
      ),
      block(
        "normal",
        "Lesson planning for in-class delivery - with brand new, improved resources",
        28,
      ),
      block(
        "normal",
        "Inspiration and advice on curriculum - sharing great examples as you plan your own approach",
        29,
      ),
      block("normal", "There's more on our plans below, but first...", 30),
      block("sectionHeading", "Why is Oak evolving?", 31),
      block(
        "normal",
        "We’ve always put listening to teachers at the heart of our work. So, over the last year, we’ve again asked what you need, and how Oak might evolve to better support you.",
        32,
      ),
      {
        attribution: "Quote Author",
        role: "Emeritus Professor of Educational Assessment",
        text: "The best curricula generate at least 25% more learning than the worst, irrespective of teacher quality.",
        _key: "b9955be0a1c7",
        _type: "quote",
      },
      block(
        "normal",
        "\nWe know the best curricula result in pupils learning more. But you tell us designing a curriculum, and all its lessons resources, is demanding, time-consuming work that requires expertise.\n\nWe know this great expertise exists. It’s all there amongst the teachers in our 24,000 or so schools, and the organisations supporting them. But it’s a dispersed team. It’s not one that every teacher can easily tap into.\n\nWe also know you spend a lot of time planning lesson materials. The majority of primary teachers spend between one to five hours searching online each week for resources, and almost half say they plan a lot of lessons completely from scratch.\n\nWhen we asked you what support you wanted in these two areas, you were clear. Firstly, you wanted to be able to see high-quality examples of other curricula, and you wanted to collaborate with subject experts [1].",
        33,
      ),
      block(
        "normal",
        "For lesson materials, you said you struggled to find resources that were free or affordable, high-quality and evidence-based, and those sequenced into full schemes of work. This was particularly challenging for those of you working in the most deprived areas, and those newest to the profession [2].",
        34,
      ),
      block("sectionHeading", "Our plans for the future", 35),
      block(
        "normal",
        "So, we’re going to help. In the years ahead, we’ll create brand new, improved resources for you. These will be specifically designed to help your in-class teaching (rather than remote education), and they’ll have adaptability at their heart.",
        36,
      ),
      block(
        "normal",
        "Only you know what’s right for your class, so you’ll always need to choose what, if anything, suits your needs. And you’ll always need to contextualise and tailor these to your pupils. ",
        37,
      ),
      block(
        "normal",
        "We just hope we can free up some of your time to spend on other ways to support your pupils. Our most recent evaluation found 42% of teachers using Oak saved three hours a week on average [3].",
        38,
      ),
      block(
        "normal",
        "These resources will all be carefully sequenced into full curricula. And, as well as our own example curriculum, we’ll give you inspiration from others’ curriculum plans too, plus practical advice to help you think about your own.",
        39,
      ),
      block(
        "normal",
        "Our aim is to make sure you have the best thinking, the deepest subject expertise, and the smartest learning design, all at your fingertips, whenever you may need it.\n\nWe’ll eventually update and improve materials for the full broad range of subjects. We’ll start with improvements to English, maths, science, geography, history and music. These new resources will roll out in a phased way, starting from autumn 2023. But you can continue to use all our existing lessons until then, and beyond.\n\nYou’ll see we look a bit different. Launching our new website is the first step to improve our offer. We’ll continue to make improvements over the coming months, including updates to Teacher Hub and Classroom, making them easier for you and your pupils to use.",
        40,
      ),
      block("sectionHeading", "How can you get involved?", 41),
      block(
        "normal",
        "Just like we started, we’ll always remain by teachers, for teachers. They’ll guide all our work, including at our most senior levels.",
        42,
      ),
      block(
        "normal",
        "Given there’s so much expertise across our education system, we’ll be developing our new resources in partnership with brilliant schools, subject associations, education organisations and publishers from across the country. There are three key ways to get involved:",
        43,
      ),
      block(
        "normal",
        "Become a Curriculum Partner: If you’ve a brilliant curriculum or set of resources, we want to hear from you. We’ll be launching an open procurement to create new resources in our first subjects very soon.",
        44,
      ),
      block(
        "normal",
        "Join an Expert Group: Later this year we’ll launch open applications to our Subject Expert Groups - these broad range of advisers will guide our work in each subject.",
        45,
      ),
      block(
        "normal",
        "Road test our resources: As we create improved resources, we’ll be recruiting schools to actively test, feedback and improve them - making sure they truly work in the classroom.",
        46,
      ),
      block("sectionHeading", "Continuing to support you", 47),
      block(
        "normal",
        "As Oak grows and develops, you can be sure that we will always be:",
        48,
      ),
      block(
        "normal",
        "an independent, trusted resource for teachers, creating the highest-quality lessons and expert support;",
        49,
      ),
      block(
        "normal",
        "totally adaptable, because you know your pupils best, so you’ll always be able to flex our materials to their needs;",
        50,
      ),
      block(
        "normal",
        "entirely optional, because only you know what’s right for your school;",
        51,
      ),
      block(
        "normal",
        "completely free, because our country’s teachers deserve nothing less.",
        52,
      ),
      block(
        "normal",
        "In fact, we’ve written these things into our founding documents, so they can never change.",
        53,
      ),
      block(
        "normal",
        "We’ve been proud to play our part over the last two years, and we can’t wait to grow how we support you, your schools and pupils.",
        54,
      ),
      block(
        "normal",
        "As we start out on this new journey, as ever, if you’ve thoughts, feedback or ideas please get in touch. Happy teaching!",
        55,
      ),
      block(
        "normal",
        "\n\n[1] Teacher Tapp survey, 5108 respondents, June 2022",
        56,
      ),
      block(
        "normal",
        "[2] Teacher Tapp survey, 5140 respondents, June 2022",
        57,
      ),
      block(
        "normal",
        "[3] Annual evaluation by ImpactEd, n=545 Oak users, May ‘22",
        58,
      ),
    ],
    category: {
      title: "Oak updates",
      slug: "oak-updates",
    },
    mainImage: {
      ...mockImageAsset("evolutionmain"),
      isPresentational: true,
    },
    seo: {
      title: "The evolution of Oak: supporting you to thrive",
      description:
        "Find out more about our plans for supporting schools and teachers with new, improved lesson resources and inspiration and guidance on curriculum design. ",
      canonicalURL: null,
    },
  },
  categories,
  topNav: topNavFixture,
};

/** /blog/join-the-childrens-mental-health-week-assembly-2022 */
export const childrensMentalHealthWeekAssembly2022Fixture: BlogSinglePageProps =
  {
    blog: {
      id: "84dd3cda-f1e1-4861-ae6f-907890e903fb",
      title: "Join the Children’s Mental Health Week assembly 2022",
      slug: "join-the-childrens-mental-health-week-assembly-2022",
      date: "2022-01-27T00:00:00.000Z",
      author: {
        id: "author-sam",
        name: "Blog Author",
        role: "Education team",
      },
      summaryPortableText:
        "We’re supporting Place2Be and BAFTA Kids to bring you a free assembly to mark Children's Mental Health Week.",
      contentPortableText: [
        block(
          "normal",
          "Children’s Mental Health Week returns for 2022 from 7th-13th February, with the theme of ‘Growing Together’.",
          59,
        ),
        block(
          "normal",
          "We’re really proud to be supporting the incredible charities Place2Be and BAFTA Kids to bring you a free assembly at 8am on Monday 7th February. This year we’ll be hosting two versions: one for primary pupils, and one for secondary pupils.",
          60,
        ),
        block(
          "normal",
          "The primary assembly features special guests from Blue Peter and Strictly Come Dancing. A television presenter and two actors will be joining the secondary assembly.",
          61,
        ),
        {
          _key: "blogSlug-62",
          _type: "imageWithAltText",
          altText:
            "Children's mental health week 2022 virtual assemblies poster",
          ...mockImageAsset("mentalhealth1"),
        },
        block(
          "sectionHeading",
          "Check out the work of our partner Place2Be",
          63,
        ),
        block(
          "normal",
          "The virtual assemblies kick off a week of activities and events to shine a spotlight on the importance of children and young people’s mental health. Place2Be, which does incredible work all year round, has created some wonderful resources to help families and schools take part.",
          64,
        ),
        block(
          "normal",
          "During Children’s Mental Health Week, Place2Be is encouraging everyone across the UK to get involved through a series of activities, including: an interactive map of events across the country, a dress up day ‘Dress to Express’ to encourage children to express their personality, free school learning resources and a social media campaign on the theme of Growing Together. For more information, head to childrensmentalhealthweek.org.uk",
          65,
        ),
        block(
          "sectionHeading",
          "An exciting opportunity from our friends at BAFTA Kids",
          66,
        ),
        block(
          "normal",
          "During the assembly, BAFTA Kids will also be launching their annual Young Presenter Competition, which aims to find exciting new on-screen talent aged between 10-18 years, encouraging young people’s self-esteem and confidence.",
          67,
        ),
        block(
          "normal",
          "Previous winners of the competition have gone on to host at BAFTA red-carpets and events throughout the year, so tune in to the assembly to find out how budding presenters can enter. More information is available on the BAFTA website.",
          68,
        ),
      ],
      category: {
        title: "Lesson planning",
        slug: "lesson-planning",
      },
      mainImage: {
        ...mockImageAsset("mentalhealthmain"),
        altText: "Children's mental health week 2022 assemblies poster",
        isPresentational: false,
      },
      seo: {
        title: "Assembly for Children’s Mental Health Week 2022",
        description:
          "Children’s Mental Health Week returns for 2022 from 7th-13th February. At Oak National Academy we are proud to bring you a FREE assembly. Find out more.",
        canonicalURL: null,
      },
    },
    categories,
    topNav: topNavFixture,
  };
