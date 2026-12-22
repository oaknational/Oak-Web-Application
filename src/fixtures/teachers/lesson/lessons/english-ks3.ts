import {
  placeholderSlidesUrl,
  placeholderVideoPlaybackId,
} from "../placeholders";

import type { TeachersLessonOverviewPageData } from "@/node-lib/curriculum-api-2023/queries/teachersLessonOverview/teachersLessonOverview.schema";

export const englishKS3Lesson: TeachersLessonOverviewPageData = {
  programmeSlug: "english-secondary-ks3",
  unitSlug: "victorian-childhood-non-fiction-reading-and-writing",
  unitTitle: "Victorian childhood: non-fiction reading and writing",
  keyStageSlug: "ks3",
  keyStageTitle: "Key Stage 3",
  subjectSlug: "english",
  subjectTitle: "English",
  subjectParent: null,
  phaseSlug: "secondary",
  phaseTitle: "Secondary",
  pathwaySlug: null,
  yearGroupTitle: "Year 8",
  year: "8",
  yearGroupSlug: "year-8",
  examBoardTitle: null,
  examBoardSlug: null,
  downloads: [
    {
      type: "presentation",
      exists: true,
    },
    {
      type: "intro-quiz-questions",
      exists: true,
    },
    {
      type: "intro-quiz-answers",
      exists: true,
    },
    {
      type: "exit-quiz-questions",
      exists: true,
    },
    {
      type: "exit-quiz-answers",
      exists: true,
    },
    {
      type: "worksheet-pdf",
      exists: true,
    },
    {
      type: "worksheet-pptx",
      exists: true,
    },
    {
      type: "supplementary-pdf",
      exists: false,
    },
    {
      type: "supplementary-docx",
      exists: false,
    },
    {
      type: "lesson-guide-pdf",
      exists: false,
    },
    {
      type: "lesson-guide-docx",
      exists: false,
    },
  ],
  updatedAt: "2026-10-15T15:17:42.842798+00:00",
  lessonSlug: "victorian-childhood-preparing-an-argument",
  lessonTitle:
    "Preparing a speech about supporting Victorian working class children",
  tierTitle: null,
  tierSlug: null,
  contentGuidance: [
    {
      contentGuidanceLabel:
        "Depiction or discussion of discriminatory behaviour",
      contentGuidanceDescription:
        "Historic or outdated representations of people that may portray inequality or injustice.",
      contentGuidanceArea: "Language and discrimination",
    },
  ],
  misconceptionsAndCommonMistakes: [
    {
      response:
        "Remind pupils that topic sentences are signposts for readers, indicating to them the direction our writing will be travelling in.",
      misconception: "Topic sentences are only used in essay writing.",
    },
  ],
  teacherTips: [
    {
      teacherTip:
        "Have your own examples of stories/texts pupils have read where the ending mirrors the opening.",
    },
  ],
  lessonEquipmentAndResources: null,
  additionalMaterialUrl: null,
  keyLearningPoints: [
    {
      keyLearningPoint:
        "Topic sentences should outline the specific argument that will be covered in a section of our speech.",
    },
    {
      keyLearningPoint:
        "When planning a speech, supporting details should include rhetorical devices, structural devices and vocabulary.",
    },
    {
      keyLearningPoint:
        "A hook grabs the listeners attention, whilst focusing on the subject of the speech.",
    },
    {
      keyLearningPoint:
        "Your opening should alude to the three topic sentences you are going to write.",
    },
    {
      keyLearningPoint:
        "Mirroring your closing to your opening creates a sense of cohesion in your writing.",
    },
  ],
  pupilLessonOutcome:
    "I can create a detailed plan for my argument about support for Victorian working class children.",
  lessonKeywords: [
    {
      keyword: "Hook",
      description:
        "a structural technique used to grab (or hook) your audience’s interest.",
    },
    {
      keyword: "Mirroring",
      description:
        "a technique where a paragraph, usually an ending or closing, is designed to remind the reader of an earlier section of text.",
    },
    {
      keyword: "Cohesion",
      description:
        "something that all works well together, having a clear meaning throughout.",
    },
    {
      keyword: "Elicit",
      description:
        "to draw out a certain reaction or emotion from your audience.",
    },
    {
      keyword: "Call to action",
      description:
        "a request to get your audience to act or behave in a certain way.",
    },
  ],
  supervisionLevel: "Adult supervision recommended",
  worksheetUrl: placeholderSlidesUrl,
  presentationUrl: placeholderSlidesUrl,
  videoMuxPlaybackId: placeholderVideoPlaybackId,
  videoWithSignLanguageMuxPlaybackId: null,
  transcriptSentences: [
    'Hello everybody, and welcome to our next lesson in the unit "Victorian Childhood."',
    "And in this lesson, we are gonna be preparing our arguments.",
    "Lovely to see you all.",
  ],
  isWorksheetLandscape: false,
  expired: false,
  starterQuiz: [
    {
      questionId: 973,
      questionUid: "QUES-TMORS-AA973",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "What is a rhetorical question?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "A question with a definitive, clear answer.",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "A question used where the speaker does not require an answer.",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "A question you ask to more than one person.",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback:
        "A rhetorical question is used when trying to persuade. It s a question asked which does not require and answer as the answer is already implied.",
      hint: "An example of a rhetorical question: how wants to stop global warming?",
      active: false,
    },
    {
      questionId: 974,
      questionUid: "QUES-PTCCB-TA974",
      questionType: "short-answer",
      questionStem: [
        {
          text: "Direct address is when you address the {{ }} directly.",
          type: "text",
        },
      ],
      answers: {
        "short-answer": [
          {
            answer: [
              {
                text: "Audience",
                type: "text",
              },
            ],
            answerIsDefault: true,
          },
          {
            answer: [
              {
                text: "audience",
                type: "text",
              },
            ],
            answerIsDefault: false,
          },
          {
            answer: [
              {
                text: "listener",
                type: "text",
              },
            ],
            answerIsDefault: false,
          },
          {
            answer: [
              {
                text: "reader",
                type: "text",
              },
            ],
            answerIsDefault: false,
          },
        ],
      },
      feedback:
        "Direct address is when you directly speak to an audience or listener.",
      hint: "Someone you are speaking to.",
      active: false,
    },
    {
      questionId: 975,
      questionUid: "QUES-IOUKW-SN975",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "Which of the following is an example of a rhetorical question?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "How many Victorian children lived in poverty?",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "What was the cause of poverty during the Victorian era?",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "Would you like to be living in poverty, like these children?",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
        ],
      },
      feedback:
        "Here, the speaker is assuming that no one would choose to live in poverty, so the question is rhetorical.",
      hint: "Which one of these has an obvious answer? This is most likely to be the rhetorical question.",
      active: false,
    },
    {
      questionId: 976,
      questionUid: "QUES-WRGFX-VR976",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "Which of the following is an example of direct address?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "I cannot believe children live like this.",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "I cannot believe that honourable Members of Parliament would let this happen.",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "I cannot believe that I did not see this problem until now.",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback:
        "In this sentence, the speaker is directly addressing the Members of Parliament.",
      hint: "Which sentence could you add 'you' into, without changing the meaning?",
      active: false,
    },
    {
      questionId: 977,
      questionUid: "QUES-GBJSX-DN977",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "What is anaphora?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "It is the repetition of a word or phrase at the beginning of successive clauses.",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "It is the repetition of an idea throughout a text.",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "It is repetition of more than one word.",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback:
        "Anaphora is the repetition of a word or phrase at the beginning of successive clauses.",
      hint: "Think about where you would expect to see anaphora in a sentence.",
      active: false,
    },
    {
      questionId: 978,
      questionUid: "QUES-CQQOD-YU978",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: 'What does elicit mean in this sentence? "He was trying to elicit sympathy from his audience."',
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "hide an emotion",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "draw out an emotion",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "disguise an emotion",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback: "Elicit means to draw out an emotion or feeling from someone.",
      hint: "If you elicit something from someone you bring it to the surface.",
      active: false,
    },
  ],
  exitQuiz: [
    {
      questionId: 979,
      questionUid: "QUES-YPYRL-GE979",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "What is it called when you ask your audience/listener to make a change during your speech?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "Request",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "Call to action",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "Hook",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "Mirroring",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback:
        "A call to action is a dramatic demand for your listener to act/change the way they act.",
      hint: "Two of these answers are structural techniques.",
      active: false,
    },
    {
      questionId: 980,
      questionUid: "QUES-BTRTN-BD980",
      questionType: "short-answer",
      questionStem: [
        {
          text: "A {{ }} is a structural technique used at the start of a speech to get your listener engaged with your ideas.",
          type: "text",
        },
      ],
      answers: {
        "short-answer": [
          {
            answer: [
              {
                text: "Hook",
                type: "text",
              },
            ],
            answerIsDefault: true,
          },
          {
            answer: [
              {
                text: "hook",
                type: "text",
              },
            ],
            answerIsDefault: false,
          },
        ],
      },
      feedback:
        "A hook helps to engage the listener from the start of your speech.",
      hint: "Think about you might catch a fish when fishing.",
      active: false,
    },
    {
      questionId: 981,
      questionUid: "QUES-IJYQL-KM981",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "Why should you start your speech with a hook?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "It makes sure your audience is listening.",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "It tells your audience what your speech is about.",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "It intrigues your audience so they are engaged and want to continue listening.",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
        ],
      },
      feedback:
        "A hook makes sure your audience is engaged and wants to continue listening.",
      hint: "Think about the image of a fishing hook - what has it been designed to do?",
      active: false,
    },
    {
      questionId: 982,
      questionUid: "QUES-NNDPW-GQ982",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "What is mirroring?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "It is when you repeat a paragraph later in your speech.",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "When ideas from earlier in a text are reflected in later passages, for cohesion.",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "Repeating the same idea throughout a text.",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback:
        "Mirroring is when your writing, usually the ending or closing of a text, reflects an earlier passage in an effort to create cohesion.",
      hint: "When you look at yourself in a mirror, do you get an exact copy of yourself or is it slightly different?",
      active: false,
    },
    {
      questionId: 983,
      questionUid: "QUES-MTBIF-MN983",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "Which section of your paragraph plan should include your call to action?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "Topic sentence",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "Supporting details",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "Summary sentence",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
        ],
      },
      feedback:
        "When summarising your argument you should include a call to action.",
      hint: "The call to action should come towards the end of your paragraph.",
      active: false,
    },
    {
      questionId: 984,
      questionUid: "QUES-NFZWM-LP984",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "Complete this sentence: mirroring is helpful in creating {{ }} throughout a text.",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "cohesion",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "creativity",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "confidence",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback:
        "Mirroring creates cohesion throughout a text. It is particularly useful to create cohesion between the start and and end of a text.",
      hint: "This word means having clear meaning throughout.",
      active: false,
    },
  ],
  videoTitle: "LESS-XCCCS-C1553-lesson-5-in-victorian-childhood",
  lessonCohort: "2023-2024",
  lessonGuideUrl: null,
  phonicsOutcome: null,
  actions: null,
  hasMediaClips: false,
  lessonOutline: [
    {
      lessonOutline: "Planning the body of my argument",
    },
    {
      lessonOutline: "Hooking the listener with my opening",
    },
    {
      lessonOutline: "Creating a cohesive conclusion",
    },
  ],
  lessonMediaClips: null,
  additionalFiles: null,
  pathwayTitle: null,
  lessonReleaseDate: "2026-04-08 12:31:44.87707+00",
  orderInUnit: 5,
  unitTotalLessonCount: 8,
  geoRestricted: false,
  loginRequired: false,
  excludedFromTeachingMaterials: false,
  shouldHideCreateWithAi: true,
  subjectCategories: null,
  previousLesson: {
    lessonSlug: "the-power-of-rhetoric-in-writing",
    lessonTitle:
      "Writing a persuasive speech about supporting Victorian children",
    lessonIndex: 4,
  },
  nextLesson: {
    lessonSlug: "writing-speeches-about-victorian-chilhood",
    lessonTitle:
      "Writing speeches about supporting Victorian working class children",
    lessonIndex: 6,
  },
};
