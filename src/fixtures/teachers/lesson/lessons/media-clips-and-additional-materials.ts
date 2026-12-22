import {
  placeholderDocUrl,
  placeholderImageUrl,
  placeholderMediaClipUrl,
  placeholderSignLanguagePlaybackId,
  placeholderSlidesUrl,
  placeholderVideoPlaybackId,
} from "../placeholders";

import type { TeachersLessonOverviewPageData } from "@/node-lib/curriculum-api-2023/queries/teachersLessonOverview/teachersLessonOverview.schema";

export const mediaClipsAndAdditionalMaterialsLesson: TeachersLessonOverviewPageData =
  {
    programmeSlug: "computing-primary-ks1",
    unitSlug: "building-sequences-in-programs",
    unitTitle: "Building sequences in programs",
    keyStageSlug: "ks1",
    keyStageTitle: "Key Stage 1",
    subjectSlug: "computing",
    subjectTitle: "Computing",
    subjectParent: null,
    phaseSlug: "primary",
    phaseTitle: "Primary",
    pathwaySlug: null,
    yearGroupTitle: "Year 2",
    year: "2",
    yearGroupSlug: "year-2",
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
        exists: true,
      },
      {
        type: "supplementary-docx",
        exists: true,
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
    updatedAt: "2026-08-08T12:04:45.6594+00:00",
    lessonSlug: "building-blocks-to-create-a-sequence",
    lessonTitle: "Building blocks to create a sequence",
    tierTitle: null,
    tierSlug: null,
    contentGuidance: null,
    misconceptionsAndCommonMistakes: [
      {
        response:
          "All of the actions need to be sequenced and tested properly so that the sprite's actions match the background changing.",
        misconception:
          "When the background changes, the sprite will automatically know what to do next.",
      },
    ],
    teacherTips: [
      {
        teacherTip:
          "Consider software or websites that pupils use every day. Actions will be triggered from events such as clicking on a button. Ask pupils to identify all the actions that could trigger programming events to occur.",
      },
    ],
    lessonEquipmentAndResources: [
      {
        equipment:
          "Pupils will need access to a device with block-based programming software. Examples in this lesson use ScratchJr https://oak.link/scratch-jr",
      },
    ],
    additionalMaterialUrl: placeholderDocUrl,
    keyLearningPoints: [
      {
        keyLearningPoint:
          "An algorithm is a set of instructions that can be turned into a program.",
      },
      {
        keyLearningPoint: "Programs can start with the 'start on tap' event.",
      },
      {
        keyLearningPoint:
          "Sequences of blocks must follow an algorithm to create a working program.",
      },
      {
        keyLearningPoint: "The say block makes a sprite display text.",
      },
    ],
    pupilLessonOutcome: "I can create a program that uses event blocks.",
    lessonKeywords: [
      {
        keyword: "event",
        description: "an input that triggers a block of commands to be run",
      },
      {
        keyword: "sprite",
        description: "a graphic object that can be controlled by a program",
      },
      {
        keyword: "algorithm",
        description:
          "a precise set of ordered steps that can be followed by a human or a computer to complete a task",
      },
    ],
    supervisionLevel: null,
    worksheetUrl: placeholderSlidesUrl,
    presentationUrl: placeholderSlidesUrl,
    videoMuxPlaybackId: placeholderVideoPlaybackId,
    videoWithSignLanguageMuxPlaybackId: placeholderSignLanguagePlaybackId,
    transcriptSentences: [
      "Hello, I'm your teacher and welcome to Computing.",
      "I'm so pleased that you decided to join me today.",
      "In today's lesson, we're going to be learning how to start programmes of event blocks.",
    ],
    isWorksheetLandscape: false,
    expired: false,
    starterQuiz: [
      {
        questionId: 311108,
        questionUid: "QUES-NTII3-11108",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "What is a sprite?",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "a type of background",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "an object that can be programmed",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
            {
              answer: [
                {
                  text: "a button to start a program",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
          ],
        },
        feedback: "Sprites are objects that can be programmed.",
        hint: "Sprites are added with the left plus button.",
        active: false,
      },
      {
        questionId: 311109,
        questionUid: "QUES-KWHR3-11109",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "What do you call a list of instructions that a computer or person can follow?",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "an algorithm",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
            {
              answer: [
                {
                  text: "a question",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "a sentence",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
          ],
        },
        feedback:
          "An algorithm is a list of instructions that a computer or person can follow.",
        hint: "This is followed step by step, like a recipe.",
        active: false,
      },
      {
        questionId: 311110,
        questionUid: "QUES-QJWG3-11110",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "Which block makes a sprite say something?",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  imageObject: {
                    format: "png",
                    height: 1358,
                    width: 1563,
                    metadata: {
                      attribution:
                        "Scratch is a project of the Scratch Foundation. It is available for free at https://scratch.org.  OR ScratchJr is a project of the Scratch Foundation. It is available for free at https://scratchjr.org. OR  Scratch Foundation under CC BY-SA 2.0",
                    },
                    publicId: "tsw3gsjhhr8nyuhrvpnb",
                    version: 1732807175,
                    url: placeholderImageUrl(1563, 1358),
                    secureUrl: placeholderImageUrl(1563, 1358),
                  },
                  type: "image",
                },
                {
                  text: "block 1",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  imageObject: {
                    format: "png",
                    height: 172,
                    width: 161,
                    metadata: {
                      attribution:
                        "Scratch is a project of the Scratch Foundation. It is available for free at https://scratch.org.  OR ScratchJr is a project of the Scratch Foundation. It is available for free at https://scratchjr.org.  OR Scratch Foundation under CC BY-SA 2.0",
                    },
                    publicId: "gumt1p2tvssqhqbs3hqf",
                    version: 1731423968,
                    url: placeholderImageUrl(161, 172),
                    secureUrl: placeholderImageUrl(161, 172),
                  },
                  type: "image",
                },
                {
                  text: "block 2",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  imageObject: {
                    format: "png",
                    height: 1090,
                    width: 1090,
                    metadata: {
                      attribution:
                        "Scratch is a project of the Scratch Foundation. It is available for free at https://scratch.org.  OR ScratchJr is a project of the Scratch Foundation. It is available for free at https://scratchjr.org.  OR Scratch Foundation under CC BY-SA 2.0",
                    },
                    publicId: "lx5dpdolvirzkubpg70h",
                    version: 1738844152,
                    url: placeholderImageUrl(1090, 1090),
                    secureUrl: placeholderImageUrl(1090, 1090),
                  },
                  type: "image",
                },
                {
                  text: "block 3",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
          ],
        },
        feedback: "The say block is block 3.",
        hint: "This block is a type of command block.",
        active: false,
      },
      {
        questionId: 311111,
        questionUid: "QUES-ILPS3-11111",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "What is the outcome of a program?",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "the result",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
            {
              answer: [
                {
                  text: "the beginning",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "the middle",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
          ],
        },
        feedback: "The outcome of a program is the result.",
        hint: "When you kick a ball, the ball moving is the outcome.",
        active: false,
      },
    ],
    exitQuiz: [
      {
        questionId: 311114,
        questionUid: "QUES-NGHI3-11114",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "What is an event block?",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "a block that makes a sprite grow",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "a block that changes the background colour",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "a block that starts a program",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
          ],
        },
        feedback: "Event blocks are blocks that start a program.",
        hint: "Events are the trigger of a program.",
        active: false,
      },
      {
        questionId: 311115,
        questionUid: "QUES-GUTP3-11115",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "Which event block makes a program start when you tap on a sprite?",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "green flag",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "start on tap",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
            {
              answer: [
                {
                  text: "start on bump",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
          ],
        },
        feedback:
          "The start-on-tap block makes a program start when you tap on a sprite.",
        hint: "This block has a finger as the icon.",
        active: false,
      },
      {
        questionId: 311116,
        questionUid: "QUES-SIHY3-11116",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "How do you make the background change during a program?",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "by pressing the green flag",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "by using the change page block",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
            {
              answer: [
                {
                  text: "by adding a new sprite",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
          ],
        },
        feedback:
          "The change page block lets you change the background during a program.",
        hint: "This block helps you move between different scenes.",
        active: false,
      },
      {
        questionId: 311117,
        questionUid: "QUES-TQGU3-11117",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "What must you do before using the change page block?",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "add more than one background",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
            {
              answer: [
                {
                  text: "tap on the green flag",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "draw your own background",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
          ],
        },
        feedback:
          "You must add more than one background before using the change page block.",
        hint: "The change page block will not appear unless you do this.",
        active: false,
      },
    ],
    videoTitle: "LESS-CICPA-24642-building-blocks-to-create-a-sequence-v6",
    lessonCohort: "2023-2024",
    lessonGuideUrl: null,
    phonicsOutcome: "",
    actions: {
      relatedSubjectSlugs: ["digital-literacy"],
    },
    hasMediaClips: true,
    lessonOutline: [
      {
        lessonOutline: "Create sequences using different event blocks",
      },
      {
        lessonOutline: "Create an animation of the seasons",
      },
    ],
    lessonMediaClips: {
      cycle1: [
        {
          order: "1",
          mediaId: "232426",
          videoId: 44349,
          mediaType: "video",
          customTitle: "Moving sprites at different speeds",
          mediaObject: {
            url: placeholderMediaClipUrl,
            type: "upload",
            bytes: 1348804,
            format: "mp4",
            displayName: "Scratch Jr speed block demo",
            resourceType: "video",
          },
          videoObject: {
            duration: 44.063222,
            muxAssetId: "storybook-media-clip-asset-5",
            playbackIds: [
              {
                id: "storybook-media-clip-5-public-0",
                policy: "public",
              },
              {
                id: "storybook-media-clip-5-signed-1",
                policy: "signed",
              },
            ],
            muxPlaybackId: "storybook-media-clip-5",
          },
        },
        {
          order: "2",
          mediaId: "228989",
          videoId: 44346,
          mediaType: "video",
          customTitle: "Chicken hi stage animation",
          mediaObject: {
            url: placeholderMediaClipUrl,
            type: "upload",
            bytes: 225071,
            format: "mp4",
            displayName: "Y2U3L3 chicken hi",
            resourceType: "video",
          },
          videoObject: {
            duration: 16.04,
            muxAssetId: "storybook-media-clip-asset-6",
            playbackIds: [
              {
                id: "storybook-media-clip-6-public-0",
                policy: "public",
              },
              {
                id: "storybook-media-clip-6-signed-1",
                policy: "signed",
              },
            ],
            muxPlaybackId: "storybook-media-clip-6",
          },
        },
        {
          order: "3",
          mediaId: "228994",
          videoId: 44347,
          mediaType: "video",
          customTitle: "Programming a performance",
          mediaObject: {
            url: placeholderMediaClipUrl,
            type: "upload",
            bytes: 8948940,
            format: "mp4",
            displayName: "Y2U3L3 task a feedback",
            resourceType: "video",
          },
          videoObject: {
            duration: 209.063222,
            muxAssetId: "storybook-media-clip-asset-7",
            playbackIds: [
              {
                id: "storybook-media-clip-7-public-0",
                policy: "public",
              },
              {
                id: "storybook-media-clip-7-signed-1",
                policy: "signed",
              },
            ],
            muxPlaybackId: "storybook-media-clip-7",
          },
        },
      ],
      cycle2: [
        {
          order: "1",
          mediaId: "229087",
          videoId: 44348,
          mediaType: "video",
          customTitle: "Changing backgrounds using commands",
          mediaObject: {
            url: placeholderMediaClipUrl,
            type: "upload",
            bytes: 7527296,
            format: "mp4",
            displayName: "Y2L3L3 Task B feedback",
            resourceType: "video",
          },
          videoObject: {
            duration: 226.063222,
            muxAssetId: "storybook-media-clip-asset-8",
            playbackIds: [
              {
                id: "storybook-media-clip-8-public-0",
                policy: "public",
              },
              {
                id: "storybook-media-clip-8-signed-1",
                policy: "signed",
              },
            ],
            muxPlaybackId: "storybook-media-clip-8",
          },
        },
      ],
    },
    additionalFiles: null,
    pathwayTitle: null,
    lessonReleaseDate: "2025-08-26 11:27:22.621587+00",
    orderInUnit: 3,
    unitTotalLessonCount: 6,
    geoRestricted: false,
    loginRequired: false,
    excludedFromTeachingMaterials: false,
    shouldHideCreateWithAi: true,
    subjectCategories: null,
    previousLesson: {
      lessonSlug: "outcomes-of-sequences",
      lessonTitle: "Outcomes of sequences",
      lessonIndex: 2,
    },
    nextLesson: {
      lessonSlug: "programming-multiple-sprites-and-backgrounds",
      lessonTitle: "Programming multiple sprites and backgrounds",
      lessonIndex: 4,
    },
  };
