import {
  placeholderImageUrl,
  placeholderSlidesUrl,
  placeholderVideoPlaybackId,
} from "../placeholders";

import type { TeachersLessonOverviewPageData } from "@/node-lib/curriculum-api-2023/queries/teachersLessonOverview/teachersLessonOverview.schema";

export const combinedScienceKS4HigherLesson: TeachersLessonOverviewPageData = {
  programmeSlug: "combined-science-secondary-ks4-higher-aqa",
  unitSlug: "measuring-waves",
  unitTitle: "Measuring waves",
  keyStageSlug: "ks4",
  keyStageTitle: "Key Stage 4",
  subjectSlug: "combined-science",
  subjectTitle: "Combined science",
  subjectParent: "Science",
  phaseSlug: "secondary",
  phaseTitle: "Secondary",
  pathwaySlug: null,
  yearGroupTitle: "Year 10",
  year: "10",
  yearGroupSlug: "year-10",
  examBoardTitle: "AQA",
  examBoardSlug: "aqa",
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
  updatedAt: "2025-11-18T16:36:03.415548+00:00",
  lessonSlug: "oscilloscope",
  lessonTitle: "Oscilloscope",
  tierTitle: "Higher",
  tierSlug: "higher",
  contentGuidance: null,
  misconceptionsAndCommonMistakes: [
    {
      response:
        "Emphasise the need to read scales of graphs first and that the horizontal scale of an oscilloscope graph is time.",
      misconception:
        "The distance between two crests of an oscilloscope graph is equal to one wavelength.",
    },
  ],
  teacherTips: [
    {
      teacherTip:
        "Ocilloscopes often appear complex and confusing. It is important to identify the main controls and to develop understanding of each one, one at a time.",
    },
  ],
  lessonEquipmentAndResources: null,
  additionalMaterialUrl: null,
  keyLearningPoints: [
    {
      keyLearningPoint:
        "An oscilloscope is a displacement-time graph of a wave",
    },
    {
      keyLearningPoint:
        "Connected to a microphone, an oscilloscope shows a displacement-time graph of a sound wave",
    },
    {
      keyLearningPoint:
        "The distance between two wave crests on an oscilloscope’s graph is equal to the period of the wave",
    },
    {
      keyLearningPoint:
        "The time period is measured most accurately by measuring the time for, say, 10 waves and dividing time by 10",
    },
    {
      keyLearningPoint:
        "The bigger the amplitude of a sound wave, the louder the sound",
    },
  ],
  pupilLessonOutcome:
    "You can interpret and explain sound waves shown on an oscilloscope.",
  lessonKeywords: [
    {
      keyword: "oscilloscope",
      description:
        "an oscilloscope is a piece of equipment that can display a representation of a sound wave.",
    },
    {
      keyword: "displacement-time graph",
      description:
        "a displacement-time graph shows how the displacement of one part of a wave changes as the wave moves forward.",
    },
    {
      keyword: "period",
      description:
        "the period of a wave is the time for one complete oscillation.",
    },
    {
      keyword: "frequency",
      description:
        "the frequency of a wave is the number of complete oscillations in one second.",
    },
    {
      keyword: "loudness",
      description:
        "the loudness of a sound wave is a measure of how loud it is.",
    },
  ],
  supervisionLevel: null,
  worksheetUrl: placeholderSlidesUrl,
  presentationUrl: placeholderSlidesUrl,
  videoMuxPlaybackId: placeholderVideoPlaybackId,
  videoWithSignLanguageMuxPlaybackId: null,
  transcriptSentences: [
    "Hello, I'm your teacher and this lesson is about the oscilloscope.",
    "In this lesson, we're going to look at the oscilloscope and find out how to interpret and explain the sound waves that they can show on the screen.",
    "When we're looking at how an oscilloscope works, we need to use some key terms.",
  ],
  isWorksheetLandscape: false,
  expired: false,
  starterQuiz: [
    {
      questionId: 1849,
      questionUid: "QUES-CWKUF-A1849",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "What does a loudspeaker do when it makes a louder sound?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "vibrates in and out more slowly ",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "vibrates in and out more quickly",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "vibrates in and out a bigger distance",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "vibrates in and out a smaller distance",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback: "The bigger the vibration, the louder the sound.",
      hint: "How do you hit a drum to make a louder sound?",
      active: false,
    },
    {
      questionId: 1850,
      questionUid: "QUES-QCHWH-E1850",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "What causes a soundwave to have a bigger amplitude?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "a bigger vibration",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "a smaller vibration",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "a faster vibration",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "a slower vibration",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback:
        "Amplitude is equal to the maximum displacement of a wave, which is the size of the vibration.",
      hint: "How does increasing the amplitude of a loudspeaker change how it vibrates?",
      active: false,
    },
    {
      questionId: 1851,
      questionUid: "QUES-APKKU-H1851",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "What sort of sound has a bigger amplitude?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "a louder sound",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "a quieter sound",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "a sound with a higher note",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "a sound with a lower note ",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback: "A bigger amplitude makes a louder sound.",
      hint: "Amplitude is proportional to the size of the vibration.",
      active: false,
    },
    {
      questionId: 1852,
      questionUid: "QUES-TCMTP-X1852",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "What does a loudspeaker do when it makes a higher pitched sound?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "vibrates in and out more slowly ",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "vibrates in and out more quickly",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "vibrates in and out a bigger distance",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "vibrates in and out a smaller distance",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback: "Faster vibrations make higher pitched sounds.",
      hint: "How does a ruler vibrate off the edge of a table when it makes a higher pitched sound?",
      active: false,
    },
    {
      questionId: 1853,
      questionUid: "QUES-LIBWG-P1853",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "What causes a sound to have a lower frequency?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "a bigger vibration",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "a smaller vibration",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "a faster vibration",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "a slower vibration",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
        ],
      },
      feedback: "The slower the vibration, the lower the frequency.",
      hint: "How does decreasing the frequency of a vibrating ruler change its frequency?",
      active: false,
    },
    {
      questionId: 1854,
      questionUid: "QUES-DMMSB-B1854",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "What sort of sound has a higher frequency?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "a louder sound",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "a quieter sound",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "a sound with a higher note",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "a sound with a lower note ",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback:
        "The higher the frequency of a sound, the higher its note (or pitch).",
      hint: "How does increasing the frequency of a vibrating ruler change the sound it makes?",
      active: false,
    },
  ],
  exitQuiz: [
    {
      questionId: 1855,
      questionUid: "QUES-JVGDY-E1855",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "What sort of graph is shown on an oscilloscope?",
          type: "text",
        },
        {
          imageObject: {
            format: "jpg",
            height: 2520,
            width: 5178,
            metadata: {},
            publicId: "ewely8phce1a2jhlwz1g",
            version: 1689857028,
            url: placeholderImageUrl(5178, 2520),
            secureUrl: placeholderImageUrl(5178, 2520),
          },
          type: "image",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "a displacement-distance graph",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "a displacement-time graph",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "a distance-time graph",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback: "An oscilloscope shows a displacement-time graph.",
      hint: "What scale goes up the side of the oscilloscope graph - and what scale goes along the bottom?",
      active: false,
    },
    {
      questionId: 1856,
      questionUid: "QUES-QOJIU-N1856",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "What type of sound causes the height of a graph on an oscilloscope to increase?",
          type: "text",
        },
        {
          imageObject: {
            format: "jpg",
            height: 2520,
            width: 5178,
            metadata: {},
            publicId: "ewely8phce1a2jhlwz1g",
            version: 1689857028,
            url: placeholderImageUrl(5178, 2520),
            secureUrl: placeholderImageUrl(5178, 2520),
          },
          type: "image",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "quieter sound",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "louder sound",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "higher pitched (squeakier) sound",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "lower pitched (deeper note) sound",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback: "A louder sound makes a taller graph on an oscilloscope.",
      hint: "The scale up the side of an oscilloscope graph is displacement.",
      active: false,
    },
    {
      questionId: 1857,
      questionUid: "QUES-FKBSP-V1857",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "What type of sound causes the length of wave on a graph on an oscilloscope to increase?",
          type: "text",
        },
        {
          imageObject: {
            format: "jpg",
            height: 2520,
            width: 5178,
            metadata: {},
            publicId: "ewely8phce1a2jhlwz1g",
            version: 1689857028,
            url: placeholderImageUrl(5178, 2520),
            secureUrl: placeholderImageUrl(5178, 2520),
          },
          type: "image",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "quieter sound",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "louder sound",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "higher pitched (squeakier) sound",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "lower pitched (deeper note) sound",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
        ],
      },
      feedback:
        "A slower vibration is needed for a longer wave on the oscilloscope which is a lower pitched sound.",
      hint: "The scale along the bottom of an oscilloscope shows the time.",
      active: false,
    },
    {
      questionId: 1858,
      questionUid: "QUES-LDCEE-C1858",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "What is the distance between two wave crests on an oscilloscope graph equal to?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "amplitude",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "frequency",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "period",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "wavelength",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback:
        "On an oscilloscope graph the separation of two crests is the time between them, which is the period of the wave.",
      hint: "The scale along the bottom of an oscilloscope is time.",
      active: false,
    },
    {
      questionId: 1859,
      questionUid: "QUES-EJZBY-P1859",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "An oscilloscope shows two complete waves on a screen and it takes 0.1 s for the line to move across the screen. What is the period of the wave?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "0.5 s",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "0.2 s",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "0.1 s",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "0.05 s",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "0.02 s",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback:
        "The period of a wave is the time taken for one complete wave. The time taken for two complete waves is 0.1 s.  0.1 / 2 = 0.05 s.",
      hint: "Will one wave have a bigger or smaller period than the time taken for two waves?",
      active: false,
    },
    {
      questionId: 1860,
      questionUid: "QUES-EAXCG-W1860",
      questionType: "multiple-choice",
      questionStem: [
        {
          text: "The period of a wave is 0.05 s.  How many complete waves are seen on the screen of an oscilloscope if it takes 0.2 s for the line to move across the screen?",
          type: "text",
        },
      ],
      answers: {
        "multiple-choice": [
          {
            answer: [
              {
                text: "0.2",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "2.5",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
          {
            answer: [
              {
                text: "4",
                type: "text",
              },
            ],
            answerIsCorrect: true,
          },
          {
            answer: [
              {
                text: "10",
                type: "text",
              },
            ],
            answerIsCorrect: false,
          },
        ],
      },
      feedback:
        "Number of waves = time to move across the screen/time for one wave = 0.2 s/0.05s = 4",
      hint: "How many waves in 0.2 s?",
      active: false,
    },
  ],
  videoTitle: "LESS-DHVMO-G5047-oscilloscope",
  lessonCohort: "2023-2024",
  lessonGuideUrl: null,
  phonicsOutcome: "",
  actions: null,
  hasMediaClips: false,
  lessonOutline: [
    {
      lessonOutline: "Oscilloscope",
    },
    {
      lessonOutline: "Oscilloscope graphs",
    },
  ],
  lessonMediaClips: null,
  additionalFiles: null,
  pathwayTitle: null,
  lessonReleaseDate: "2025-03-27 10:45:01.310604+00",
  orderInUnit: 4,
  unitTotalLessonCount: 12,
  geoRestricted: false,
  loginRequired: false,
  excludedFromTeachingMaterials: false,
  shouldHideCreateWithAi: false,
  subjectCategories: ["Physics"],
  previousLesson: {
    lessonSlug: "representing-longitudinal-waves",
    lessonTitle: "Representing longitudinal waves",
    lessonIndex: 3,
  },
  nextLesson: {
    lessonSlug: "measuring-the-speed-of-water-waves-from-distance-and-time",
    lessonTitle: "Measuring the speed of water waves from distance and time",
    lessonIndex: 5,
  },
};
