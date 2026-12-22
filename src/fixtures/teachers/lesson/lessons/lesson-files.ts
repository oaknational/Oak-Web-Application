import {
  placeholderImageUrl,
  placeholderMediaClipUrl,
  placeholderSignLanguagePlaybackId,
  placeholderSlidesUrl,
  placeholderVideoPlaybackId,
} from "../placeholders";

import type { TeachersLessonOverviewPageData } from "@/node-lib/curriculum-api-2023/queries/teachersLessonOverview/teachersLessonOverview.schema";

export const lessonFilesLesson: TeachersLessonOverviewPageData = {
  programmeSlug: "computing-primary-ks1",
  unitSlug: "digital-writing",
  unitTitle: "Digital writing",
  keyStageSlug: "ks1",
  keyStageTitle: "Key Stage 1",
  subjectSlug: "computing",
  subjectTitle: "Computing",
  subjectParent: null,
  phaseSlug: "primary",
  phaseTitle: "Primary",
  pathwaySlug: null,
  yearGroupTitle: "Year 1",
  year: "1",
  yearGroupSlug: "year-1",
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
  updatedAt: "2026-09-16T14:34:58.433803+00:00",
  lessonSlug: "comparing-digital-writing-to-using-a-pencil",
  lessonTitle: "Comparing digital writing to using a pencil",
  tierTitle: null,
  tierSlug: null,
  contentGuidance: null,
  misconceptionsAndCommonMistakes: [
    {
      response:
        "Both digital and paper can be better for different tasks. You should choose the one that better suits what you need to do.",
      misconception: "Computers are always better than paper.",
    },
  ],
  teacherTips: [
    {
      teacherTip:
        "Pupils might struggle to read for long periods from the screen. Printed versions of text to correct may help some pupils process the content more easily ready for tasks back on the computer.",
    },
  ],
  lessonEquipmentAndResources: [
    {
      equipment:
        "Pupils will need access to a device with word processing software. Examples in this lesson use Google Docs https://oak.link/google.docs",
    },
  ],
  additionalMaterialUrl: null,
  keyLearningPoints: [
    {
      keyLearningPoint:
        "Digital writing makes editing text easier than writing on paper.",
    },
    {
      keyLearningPoint:
        "Sometimes using digital tools to write is the best for a task.",
    },
    {
      keyLearningPoint:
        "Sometimes using paper to write is the best for a task.",
    },
  ],
  pupilLessonOutcome:
    "I can compare writing on a computer and writing on paper and explain which I prefer to use.",
  lessonKeywords: [
    {
      keyword: "edit",
      description: "make changes",
    },
    {
      keyword: "improve",
      description: "to make something better",
    },
    {
      keyword: "compare",
      description:
        "looking at two or more things to see what is the same or different",
    },
    {
      keyword: "computer",
      description: "a machine that can follow a program",
    },
  ],
  supervisionLevel: null,
  worksheetUrl: placeholderSlidesUrl,
  presentationUrl: placeholderSlidesUrl,
  videoMuxPlaybackId: placeholderVideoPlaybackId,
  videoWithSignLanguageMuxPlaybackId: placeholderSignLanguagePlaybackId,
  transcriptSentences: [
    "Hello everybody.",
    "It's your teacher here.",
    "Welcome to computing.",
    "It's really great to have you in my lesson today.",
  ],
  isWorksheetLandscape: false,
  expired: false,
  starterQuiz: [
    {
      questionId: 305204,
      questionUid: "QUES-HITD3-05204",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "What is not a way of fixing mistakes on a computer?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "eraser",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "undo",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "backspace",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback: "You canot fix mistakes on a computer with an eraser.",
      hint: "You can fix mistakes on a computer using digital tools.",
      active: false,
    },
    {
      questionId: 305205,
      questionUid: "QUES-HOQD3-05205",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "Which part of the toolbar would you use to change font style?",
          type: "text",
        },
        {
          imageObject: {
            format: "png",
            height: 126,
            width: 661,
            metadata: {},
            publicId: "pahjpgnuigxaxk2iz1yf",
            version: 1737973211,
            url: placeholderImageUrl(661, 126),
            secureUrl: placeholderImageUrl(661, 126),
          },
          type: "image",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "1: blue",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "2: green",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "3: red",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback: "The blue part (1) is the font menu.",
      hint: "You would use the font menu to change the font style.",
      active: false,
    },
    {
      questionId: 305206,
      questionUid: "QUES-BDXP3-05206",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "__________ formatting choices means making a choice that fits the idea that you have.\n",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "Appropriate",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "Random",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "Confusing",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback:
        "Appropriate formatting choices means making a choice that fits the idea that you have.",
      hint: "You want the changes you make to be for a good reason, and to match your ideas.",
      active: false,
    },
    {
      questionId: 305207,
      questionUid: "QUES-KHNP3-05207",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "Which part of the toolbar would you use to change font size?",
          type: "text",
        },
        {
          imageObject: {
            format: "png",
            height: 126,
            width: 661,
            metadata: {},
            publicId: "pahjpgnuigxaxk2iz1yf",
            version: 1737973211,
            url: placeholderImageUrl(661, 126),
            secureUrl: placeholderImageUrl(661, 126),
          },
          type: "image",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "1: blue",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "2: green",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "3: red",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback: "The green part (2) is the font size menu.",
      hint: "You would use the font size menu to change the font size.",
      active: false,
    },
  ],
  exitQuiz: [
    {
      questionId: 305210,
      questionUid: "QUES-LIRT3-05210",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "What is a tool we use for computer editing?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "pencil",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "eraser",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "undo button",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
        ],
      },
      feedback: "The undo button is used in computer editing.",
      hint: "Computer editing tools are in the word processor.",
      active: false,
    },
    {
      questionId: 305211,
      questionUid: "QUES-ZFVC3-05211",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "What is not a tool we can use for computer editing?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "backspace key",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "spacebar",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "eraser",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
        ],
      },
      feedback: "The eraser is not a tool for computer editing.",
      hint: "Computer editing tools are found in the word processor.",
      active: false,
    },
    {
      questionId: 305212,
      questionUid: "QUES-YKGU3-05212",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "What is one way we can improve a sentence?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "use backspace to fix mistakes",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "use backspace to add spaces",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "use backspace to format the text",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback:
        "You can improve a sentence by using backspace to fix mistakes.",
      hint: "Improving is making something better.",
      active: false,
    },
    {
      questionId: 305213,
      questionUid: "QUES-SOWU3-05213",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "Which of these is formatting?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "to change the words",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "to delete something",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "to change the colour of something",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
        ],
      },
      feedback: "Changing the colour of something is formatting.",
      hint: "Formatting is something you do to text.",
      active: false,
    },
  ],
  videoTitle: "LESS-NLYMA-24798-comparing-digital-writing-to-using-a-pencil-v6",
  lessonCohort: "2023-2024",
  lessonGuideUrl: null,
  phonicsOutcome: "",
  actions: {
    relatedSubjectSlugs: ["digital-literacy"],
  },
  hasMediaClips: true,
  lessonOutline: [
    {
      lessonOutline: "Make changes to improve text",
    },
    {
      lessonOutline: "Compare writing methods",
    },
  ],
  lessonMediaClips: {
    cycle1: [
      {
        order: "1",
        mediaId: "310400",
        videoId: 56410,
        mediaType: "video",
        customTitle: "",
        mediaObject: {
          url: placeholderMediaClipUrl,
          type: "upload",
          bytes: 3930975,
          format: "mp4",
          displayName: "Fix mistakes and make improvements",
          resourceType: "video",
        },
        videoObject: {
          duration: 164.063222,
          muxAssetId: "storybook-media-clip-asset-9",
          playbackIds: [
            {
              id: "storybook-media-clip-9-signed-0",
              policy: "signed",
            },
            {
              id: "storybook-media-clip-9-public-1",
              policy: "public",
            },
          ],
          muxPlaybackId: "storybook-media-clip-9",
        },
      },
    ],
    cycle2: [
      {
        order: "1",
        mediaId: "209430",
        videoId: 35942,
        mediaType: "video",
        customTitle: "Improving the formatting of a document",
        mediaObject: {
          url: placeholderMediaClipUrl,
          type: "upload",
          bytes: 5245207,
          format: "mp4",
          displayName: "L6 Task B Part 1",
          resourceType: "video",
        },
        videoObject: {
          duration: 144.063222,
          muxAssetId: "storybook-media-clip-asset-10",
          playbackIds: [
            {
              id: "storybook-media-clip-10-public-0",
              policy: "public",
            },
            {
              id: "storybook-media-clip-10-signed-1",
              policy: "signed",
            },
          ],
          muxPlaybackId: "storybook-media-clip-10",
        },
      },
      {
        order: "2",
        mediaId: "209437",
        videoId: 35943,
        mediaType: "video",
        customTitle: "Editing the text of a document",
        mediaObject: {
          url: placeholderMediaClipUrl,
          type: "upload",
          bytes: 2704560,
          format: "mp4",
          displayName: "L6 Task B Part 2",
          resourceType: "video",
        },
        videoObject: {
          duration: 76.063222,
          muxAssetId: "storybook-media-clip-asset-11",
          playbackIds: [
            {
              id: "storybook-media-clip-11-public-0",
              policy: "public",
            },
            {
              id: "storybook-media-clip-11-signed-1",
              policy: "signed",
            },
          ],
          muxPlaybackId: "storybook-media-clip-11",
        },
      },
      {
        order: "3",
        mediaId: "209450",
        videoId: 35944,
        mediaType: "video",
        customTitle: "Improving the text of a document",
        mediaObject: {
          url: placeholderMediaClipUrl,
          type: "upload",
          bytes: 2970046,
          format: "mp4",
          displayName: "L6 Task B Part 3",
          resourceType: "video",
        },
        videoObject: {
          duration: 81.063222,
          muxAssetId: "storybook-media-clip-asset-12",
          playbackIds: [
            {
              id: "storybook-media-clip-12-signed-0",
              policy: "signed",
            },
            {
              id: "storybook-media-clip-12-public-1",
              policy: "public",
            },
          ],
          muxPlaybackId: "storybook-media-clip-12",
        },
      },
    ],
  },
  additionalFiles: ["L6 Task A 78 KB (DOCX)", "L6 Task B 79 KB (DOCX)"],
  pathwayTitle: null,
  lessonReleaseDate: "2026-08-24 11:49:57.228473+00",
  orderInUnit: 6,
  unitTotalLessonCount: 6,
  geoRestricted: false,
  loginRequired: false,
  excludedFromTeachingMaterials: false,
  shouldHideCreateWithAi: true,
  subjectCategories: null,
  previousLesson: {
    lessonSlug: "choosing-formatting-tools",
    lessonTitle: "Choosing formatting tools",
    lessonIndex: 5,
  },
  nextLesson: null,
};
