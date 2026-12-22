import { placeholderDocUrl, placeholderMediaClipUrl } from "../placeholders";

import type { TeachersLessonOverviewPageData } from "@/node-lib/curriculum-api-2023/queries/teachersLessonOverview/teachersLessonOverview.schema";

export const pePracticalLesson: TeachersLessonOverviewPageData = {
  programmeSlug: "physical-education-primary-ks2",
  unitSlug:
    "invasion-games-principles-of-attack-and-defence-through-ball-games",
  unitTitle:
    "Invasion games: principles of attack and defence through ball games",
  keyStageSlug: "ks2",
  keyStageTitle: "Key Stage 2",
  subjectSlug: "physical-education",
  subjectTitle: "Physical education",
  subjectParent: null,
  phaseSlug: "primary",
  phaseTitle: "Primary",
  pathwaySlug: null,
  yearGroupTitle: "Year 3",
  year: "3",
  yearGroupSlug: "year-3",
  examBoardTitle: null,
  examBoardSlug: null,
  downloads: [
    {
      type: "presentation",
      exists: false,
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
      exists: false,
    },
    {
      type: "worksheet-pptx",
      exists: false,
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
      exists: true,
    },
    {
      type: "lesson-guide-docx",
      exists: true,
    },
  ],
  updatedAt: "2026-04-21T15:35:30.89161+00:00",
  lessonSlug: "passing-and-receiving-skills",
  lessonTitle: "Passing and receiving skills",
  tierTitle: null,
  tierSlug: null,
  contentGuidance: [
    {
      contentGuidanceLabel: "Risk assessment required - physical activity",
      contentGuidanceDescription: "Physical activity e.g. PE, drama.",
      contentGuidanceArea: "Physical activity and equipment requiring safe use",
    },
  ],
  misconceptionsAndCommonMistakes: [
    {
      response:
        "Explain that if we panic, we will probably lose possession in a game. Encourage pupils to take their time. Bring in walking defenders instead to slow the game down.",
      misconception:
        "Pupils panic when there is a defender and kick/strike/throw the ball away quickly to prevent the defender getting too close to them.",
    },
  ],
  teacherTips: [
    {
      teacherTip:
        "Select your preferred focus (hands, feet, sticks) and move pupils through the sequence when they are ready in groups. If using hands, limit to chest passes only so pupils learn how to create space and pass around the defender. This is then transferable learning when playing with feet and sticks.",
    },
  ],
  lessonEquipmentAndResources: [
    {
      equipment:
        "1 ball between 2 pupils (the type depends on your focus), 30+ cones, bibs",
    },
  ],
  additionalMaterialUrl: null,
  keyLearningPoints: [
    {
      keyLearningPoint:
        "Move: moving into space and always being ready to receive a pass is important to keep possession of the ball.",
    },
    {
      keyLearningPoint:
        "Move: accurate passing requires stepping into the pass and looking at your partner's target.",
    },
    {
      keyLearningPoint:
        "Think: concentration is important to improve accuracy when passing and receiving the ball to  keep possession.",
    },
    {
      keyLearningPoint:
        "Feel: always working hard and trying your best demonstrates self motivation.",
    },
    {
      keyLearningPoint:
        "Connect: treating teammates with respect makes the task more enjoyable and increases our chance of being successful.",
    },
  ],
  pupilLessonOutcome:
    "I can pass and receive the ball accurately to help my team keep possession.",
  lessonKeywords: [
    {
      keyword: "passing",
      description: "transferring the ball from one player to another",
    },
    {
      keyword: "accuracy",
      description: "the ability to control where we send a ball",
    },
    {
      keyword: "possession",
      description: "the team in control of the ball",
    },
  ],
  supervisionLevel: "Adult supervision required",
  worksheetUrl: null,
  presentationUrl: null,
  videoMuxPlaybackId: null,
  videoWithSignLanguageMuxPlaybackId: null,
  transcriptSentences: null,
  isWorksheetLandscape: false,
  expired: false,
  starterQuiz: [
    {
      questionId: 284480,
      questionUid: "QUES-URDE2-84480",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "Who should we pass a ball to?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "our team",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "other teams",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "no one",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback: "We pass a ball to players on our team.",
      hint: "Players on the same team as you.",
      active: false,
    },
    {
      questionId: 284481,
      questionUid: "QUES-EONO2-84481",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "What should a pass always be?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "fast",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "accurate",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "high",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback: "A pass should always be accurate",
      hint: "The pass should go exactly where you want it to go.",
      active: false,
    },
    {
      questionId: 284482,
      questionUid: "QUES-DQDD2-84482",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "Which of these is a sport where players pass the ball?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "football",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "sprinting",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "swimming",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback: "Football is a sport where players pass the ball.",
      hint: "The sport must involve a ball.",
      active: false,
    },
    {
      questionId: 284483,
      questionUid: "QUES-IHQR2-84483",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "What should we do if our team mate is finding passing accurately difficult?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "get cross",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "help them",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "leave them out",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback:
        "If our team mate is finding passing accurately difficult, we should help them.",
      hint: "Showing respect and kindness.",
      active: false,
    },
  ],
  exitQuiz: [
    {
      questionId: 284489,
      questionUid: "QUES-SKKD2-84489",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "Why is it important to show respect to our team mates when we are passing the ball?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "to lose possession",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "to support them ",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "to be funny",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback:
        "It is important to show respect to our team mates when we are passing the ball to keep possession.",
      hint: "Working together respectfully leads to success in games.",
      active: false,
    },
    {
      questionId: 284487,
      questionUid: "QUES-EOXG2-84487",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "Where should we step to give our pass better power and accuracy?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "step into it",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "step backwards",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "step sideways",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback:
        "To give our pass better power and accuracy, we should step into it.",
      hint: "Pushing forwards, or moving forwards.",
      active: false,
    },
    {
      questionId: 284488,
      questionUid: "QUES-GUFC2-84488",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "Where should we move, to be ready to receive a pass?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "space",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "beside defenders",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "far away",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback: "We should move into space to be ready to receive a pass.",
      hint: "If we are close to a defender they could intercept the ball.",
      active: false,
    },
    {
      questionId: 284486,
      questionUid: "QUES-FVQC2-84486",
      questionType: "short-answer",
      questionStem: [
        {
          text: "Where should we aim when passing?",
          type: "text",
        },
      ],
      answers: {
        "short-answer": [
          {
            answer: [
              {
                text: "our teammates' target",
                type: "text",
              },
            ],
            answerIsDefault: true,
          },
          {
            answer: [
              {
                text: "to the target",
                type: "text",
              },
            ],
            answerIsDefault: false,
          },
          {
            answer: [
              {
                text: "at the target",
                type: "text",
              },
            ],
            answerIsDefault: false,
          },
          {
            answer: [
              {
                text: "our teammates' hands",
                type: "text",
              },
            ],
            answerIsDefault: false,
          },
          {
            answer: [
              {
                text: "our teammates' feet",
                type: "text",
              },
            ],
            answerIsDefault: false,
          },
        ],
      },
      feedback: "When passing, we should aim at our teammates' target.",
      hint: "We want the pass to be accurate. ",
      active: false,
    },
  ],
  videoTitle: null,
  lessonCohort: "2023-2024",
  lessonGuideUrl: placeholderDocUrl,
  phonicsOutcome: "",
  actions: {
    exclusions: ["pupil"],
    isPePractical: true,
    displayPETitle: true,
    disablePupilShare: true,
  },
  hasMediaClips: true,
  lessonOutline: [
    {
      lessonOutline: "Passing and receiving",
    },
    {
      lessonOutline: "Passing and moving",
    },
    {
      lessonOutline: "Passing and receiving to keep possession",
    },
  ],
  lessonMediaClips: {
    intro: [
      {
        order: "1",
        mediaId: "194536",
        videoId: 36713,
        mediaType: "video",
        customTitle: "Warm up",
        mediaObject: {
          url: placeholderMediaClipUrl,
          type: "upload",
          bytes: 59016109,
          format: "mp4",
          displayName:
            "Invasion games - principles of attack and defence through ball games - passing and recieving skills - Warm up",
          resourceType: "video",
        },
        videoObject: {
          duration: 36.48,
          muxAssetId: "storybook-media-clip-asset-1",
          playbackIds: [
            {
              id: "storybook-media-clip-1-public-0",
              policy: "public",
            },
            {
              id: "storybook-media-clip-1-signed-1",
              policy: "signed",
            },
          ],
          muxPlaybackId: "storybook-media-clip-1",
        },
      },
    ],
    cycle1: [
      {
        order: "1",
        mediaId: "194532",
        videoId: 36712,
        mediaType: "video",
        customTitle: "Passing and receiving",
        mediaObject: {
          url: placeholderMediaClipUrl,
          type: "upload",
          bytes: 41643630,
          format: "mp4",
          displayName:
            "Invasion games - principles of attack and defence through ball games - passing and recieving skills - Passing and receiving",
          resourceType: "video",
        },
        videoObject: {
          duration: 25.36,
          muxAssetId: "storybook-media-clip-asset-2",
          playbackIds: [
            {
              id: "storybook-media-clip-2-public-0",
              policy: "public",
            },
            {
              id: "storybook-media-clip-2-signed-1",
              policy: "signed",
            },
          ],
          muxPlaybackId: "storybook-media-clip-2",
        },
      },
    ],
    cycle2: [
      {
        order: "1",
        mediaId: "194527",
        videoId: 36710,
        mediaType: "video",
        customTitle: "Passing and moving",
        mediaObject: {
          url: placeholderMediaClipUrl,
          type: "upload",
          bytes: 52723591,
          format: "mp4",
          displayName:
            "Invasion games - principles of attack and defence through ball games - passing and recieving skills - Passing and Moving",
          resourceType: "video",
        },
        videoObject: {
          duration: 32.28,
          muxAssetId: "storybook-media-clip-asset-3",
          playbackIds: [
            {
              id: "storybook-media-clip-3-signed-0",
              policy: "signed",
            },
            {
              id: "storybook-media-clip-3-public-1",
              policy: "public",
            },
          ],
          muxPlaybackId: "storybook-media-clip-3",
        },
      },
    ],
    cycle3: [
      {
        order: "1",
        mediaId: "194529",
        videoId: 36711,
        mediaType: "video",
        customTitle: "Passing and receiving to keep possession",
        mediaObject: {
          url: placeholderMediaClipUrl,
          type: "upload",
          bytes: 45558949,
          format: "mp4",
          displayName:
            "Invasion games - principles of attack and defence through ball games - passing and recieving skills - Passing and receiving to keep possession",
          resourceType: "video",
        },
        videoObject: {
          duration: 27.64,
          muxAssetId: "storybook-media-clip-asset-4",
          playbackIds: [
            {
              id: "storybook-media-clip-4-signed-0",
              policy: "signed",
            },
            {
              id: "storybook-media-clip-4-public-1",
              policy: "public",
            },
          ],
          muxPlaybackId: "storybook-media-clip-4",
        },
      },
    ],
  },
  additionalFiles: null,
  pathwayTitle: null,
  lessonReleaseDate: "2025-02-12 16:54:50.759655+00",
  orderInUnit: 1,
  unitTotalLessonCount: 6,
  geoRestricted: false,
  loginRequired: false,
  excludedFromTeachingMaterials: false,
  shouldHideCreateWithAi: false,
  subjectCategories: null,
  previousLesson: null,
  nextLesson: {
    lessonSlug: "passing-and-creating-space",
    lessonTitle: "Passing and creating space",
    lessonIndex: 2,
  },
};
