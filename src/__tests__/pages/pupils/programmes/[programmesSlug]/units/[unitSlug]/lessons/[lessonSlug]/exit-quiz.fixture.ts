import { pick } from "lodash";

import type { PupilLessonPageProps } from "@/pages-helpers/pupil/lessons-pages/pupilLessonPage.types";
import { lessonBrowseDataFixture } from "@/node-lib/curriculum-api-2023/fixtures/lessonBrowseData.fixture";
import { lessonContentFixture } from "@/node-lib/curriculum-api-2023/fixtures/lessonContent.fixture";

const fieldsOmittedByPupilQuery = pick(lessonContentFixture({}), [
  "_state",
  "videoDuration",
  "hasWorksheetGoogleDriveDownloadableVersion",
  "slideDeckAssetId",
  "hasSlideDeckAssetObject",
  "worksheetAssetId",
  "worksheetAnswersAssetId",
  "hasWorksheetAnswersAssetObject",
  "supplementaryAssetId",
  "hasSupplementaryAssetObject",
  "supplementaryAssetObjectUrl",
  "worksheetAssetObjectUrl",
  "slideDeckAssetObjectUrl",
  "geoRestricted",
  "loginRequired",
]);

export const pupilExitQuizPageFixture: PupilLessonPageProps = {
  browseData: {
    unitvariantId: lessonBrowseDataFixture({}).unitvariantId,
    lessonSlug: "simplifying-before-multiplying-with-multiple-expressions",
    unitSlug: "expressions-and-equations",
    programmeSlug: "maths-secondary-year-7",
    isLegacy: false,
    lessonData: {
      slug: "simplifying-before-multiplying-with-multiple-expressions",
      tags: [],
      title: "Simplifying before multiplying with multiple expressions",
      _state: "published",
      _cohort: "2023-2024",
      _deleted: false,
      features: {
        agfGeoRestricted: false,
        agfLoginRequired: false,
      },
      keywords: [
        {
          keyword: "Term",
          description:
            "A term is single number or letter, or the product of numbers and/or variables. Each term is separated by the operators + and –",
        },
        {
          keyword: "Expression",
          description:
            "An expression contains one or more terms where each term is separated by an operator.",
        },
      ],
      videoId: 484,
      lessonId: 126,
      createdAt: "2023-03-15T10:44:52.032184+00:00",
      lessonUid: "LESS-HGQDD-JI126",
      updatedAt: "2025-11-18T16:36:03.415548+00:00",
      _releaseId: 30,
      attribution: null,
      description: "",
      mediaClips: null,
      quizIdExit: 1152,
      teacherTips: [
        {
          teacherTip:
            "Coherence is the key here. What does this resemble from their prior learning with which they are very comfortable? 3 tens + 2 tens + 4 tens makes 9 tens. 3m + 2m + 4m makes 9m.",
        },
      ],
      lessonOutline: [
        {
          lessonOutline: "Simplifying with matching expressions",
        },
        {
          lessonOutline: "Simplifying with matching multipliers",
        },
      ],
      tpcMediaList: null,
      tpcWorksList: [44, 280, 281],
      expirationDate: null,
      phonicsOutcome: "",
      quizIdStarter: 1151,
      teacherDetails: null,
      contentGuidance: null,
      copyrightContent: null,
      deprecatedFields: null,
      supervisionLevel: "",
      assetIdSlidedeck: 1208,
      assetIdWorksheet: 2434,
      downloadableFiles: null,
      keyLearningPoints: [
        {
          keyLearningPoint:
            "Collecting together like terms simplifies the expression.",
        },
        {
          keyLearningPoint:
            "Simplifying may be possible before multiplication.",
        },
      ],
      lessonReleaseDate: "2024-01-22T18:20:59.912005+00:00",
      newVocabularyList: null,
      tpcQuizimagesList: [79048],
      pupilLessonOutcome:
        "I can recognise when I can simplify before multiplying expressions by their respective terms.",
      assetIdLessonGuide: null,
      signLanguageVideoId: null,
      thirdpartycontentList: null,
      equipmentAndResources: null,
      contentGuidanceDetails: null,
      revisitedVocabularyList: null,
      assetIdWorksheetAnswers: 2435,
      tpcDownloadablefilesList: null,
      assetIdSupplementaryAsset: null,
      misconceptionsAndCommonMistakes: [
        {
          response:
            "Think of 'Unitising'. What is it we are adding together? In this case, we are summing multiples of (z+7). How many lots do we have?",
          misconception:
            "2(z+7)+3(z+7)+5(z+7) must be expanded first before simplifying.",
        },
      ],
    },
    unitData: {
      slug: "expressions-and-equations",
      tags: [],
      title: "Expressions and equations",
      _state: "published",
      _cohort: "2023-2024",
      unitId: 11,
      unitUid: "UNIT-MCJBE-UXQ11",
      description:
        "In this unit, pupils learn about generalisation and formal algebraic manipulation techniques such as substitution, collecting like terms and factorising.",
      expirationDate: null,
      deprecatedFields: {
        legacyNationalcurriculumList: [],
        nationalCurriculumList240613: [911, 912, 913, 914, 916],
        originalNationalcurriculumList: [911, 912, 913, 914, 916],
        nationalCurriculumSquashed240613: [911, 912, 913, 914, 916],
      },
      subjectcategories: null,
      priorKnowledgeRequirements: [
        "Simplify algebraic expressions",
        "Solve linear equations and substitute values",
        "Rearrange and manipulate formulas",
      ],
    },
    programmeFields: {
      tier: null,
      year: "7",
      phase: "secondary",
      pathway: null,
      subject: "Maths",
      tierId: null,
      yearId: 7,
      keystage: "KS3",
      phaseId: 3,
      examboard: null,
      tierSlug: null,
      yearSlug: "year-7",
      pathwayId: null,
      phaseSlug: "secondary",
      subjectId: 4,
      keystageId: 3,
      examboardId: null,
      pathwaySlug: null,
      subjectSlug: "maths",
      keystageSlug: "ks3",
      examboardSlug: null,
      tierDescription: null,
      yearDescription: "Year 7",
      phaseDescription: "Secondary",
      tierDisplayOrder: null,
      yearDisplayOrder: 8,
      pathwayDescription: null,
      phaseDisplayOrder: 3,
      subjectDescription: "",
      keystageDescription: "Key Stage 3",
      examboardDescription: null,
      pathwayDisplayOrder: null,
      subjectDisplayOrder: 22,
      keystageDisplayOrder: 4,
      examboardDisplayOrder: null,
    },
    supplementaryData: {
      unitOrder: 4,
      orderInUnit: 14,
    },
    actions: {
      relatedSubjectSlugs: ["financial-education"],
    },
    features: {
      agfGeoRestricted: false,
      agfLoginRequired: false,
    },
  },
  lessonContent: {
    ...fieldsOmittedByPupilQuery,
    lessonId: 126,
    lessonTitle: "Simplifying before multiplying with multiple expressions",
    lessonSlug: "simplifying-before-multiplying-with-multiple-expressions",
    deprecatedFields: null,
    isLegacy: false,
    misconceptionsAndCommonMistakes: [
      {
        response:
          "Think of 'Unitising'. What is it we are adding together? In this case, we are summing multiples of (z+7). How many lots do we have?",
        misconception:
          "2(z+7)+3(z+7)+5(z+7) must be expanded first before simplifying.",
      },
    ],
    equipmentAndResources: null,
    teacherTips: [
      {
        teacherTip:
          "Coherence is the key here. What does this resemble from their prior learning with which they are very comfortable? 3 tens + 2 tens + 4 tens makes 9 tens. 3m + 2m + 4m makes 9m.",
      },
    ],
    keyLearningPoints: [
      {
        keyLearningPoint:
          "Collecting together like terms simplifies the expression.",
      },
      {
        keyLearningPoint: "Simplifying may be possible before multiplication.",
      },
    ],
    pupilLessonOutcome:
      "I can recognise when I can simplify before multiplying expressions by their respective terms.",
    phonicsOutcome: "",
    lessonKeywords: [
      {
        keyword: "Term",
        description:
          "A term is single number or letter, or the product of numbers and/or variables. Each term is separated by the operators + and –",
      },
      {
        keyword: "Expression",
        description:
          "An expression contains one or more terms where each term is separated by an operator.",
      },
    ],
    contentGuidance: null,
    videoMuxPlaybackId: "XeXam02MJFuTw9bDaNLCkWqe9DneVHIqxwMpNzvGL2iQ",
    videoId: 484,
    videoWithSignLanguageMuxPlaybackId: null,
    starterQuizId: 1151,
    exitQuizId: 1152,
    supervisionLevel: null,
    videoTitle:
      "LESS-HGQDD-JI126-simplifying-before-multiplying-with-multiple-expressions",
    hasWorksheetAssetObject: true,
    downloadableFiles: null,
    lessonReleaseDate: "2024-01-22 18:20:59.912005+00",
    starterQuiz: [
      {
        questionId: 6889,
        questionUid: "QUES-ZWDPS-M6889",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "Look at $$4(y-7)+8(y-7)$$. Inside each bracket you can see matching __________.",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "equations",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "expressions",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
            {
              answer: [
                {
                  text: "formulas",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "answers",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
          ],
        },
        feedback: "Both brackets contain the same expression: $$y-7$$",
        hint: "Equations and formulas both contain equals signs. Is there an = inside the brackets?",
        active: false,
        order: 1,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 6890,
        questionUid: "QUES-ZPFEE-I6890",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "Which of the below is equivalent to $$6 \\times 7+2 \\times 7$$?",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "$$(6+2)\\times 7$$",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
            {
              answer: [
                {
                  text: "$$42 \\times 14$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$(6+2) \\times 14$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
          ],
        },
        feedback:
          'The distributive law tells us that "Six lots of seven and two lots of seven makes eight lots of seven". Mathematically we would write $$6 \\times 7+2 \\times 7 = (6+2)\\times 7=8 \\times7$$',
        hint: "$$6 \\times 7$$ could be written as $$7+7+7+7+7+7$$ and $$2 \\times 7$$ as $$7+7$$",
        active: false,
        order: 2,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 6891,
        questionUid: "QUES-LSGVD-O6891",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "Expand $$5(x-3)$$",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "$$5x-3$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$5x+3$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$5x+15$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$5x-15$$",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
          ],
        },
        feedback: "$$5(x-3) \\equiv 5\\times x+5 \\times -3 \\equiv 5x-15$$",
        hint: "Draw an area model or a bar model to represent the expression.",
        active: false,
        order: 3,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 6892,
        questionUid: "QUES-QDNQX-D6892",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "Which of the below are equivalent to $$11 \\times 6 + 11 \\times 4$$? ",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "$$66 \\times 44$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$11 \\times 10$$",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
            {
              answer: [
                {
                  text: "$$22 \\times (6+4)$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$22 \\times 10$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$11 \\times (6+4)$$",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
          ],
        },
        feedback:
          "The distributive law tells us that $$11 \\times 6 + 11 \\times 4$$ will give $$11 \\times (6+4)$$ which is also the same as $$11 \\ times 10$$.",
        hint: "$$11$$ is the common number in the two multiplications. How many elevens will you end up with in total?",
        active: false,
        order: 4,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 6893,
        questionUid: "QUES-FFLLR-F6893",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "Expand and simplify $$6(e-f)+2(f-e)$$",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "$$8e+8f$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$8e+4f$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$4e+8f$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$4e+4f$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$4e-4f$$",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
          ],
        },
        feedback: "$$6(e-f)+2(f-e) \\equiv 6e-6f+2f-2e \\equiv4e-4f$$",
        hint: "Take one expression at a time. Expand $$6(e-f)$$ first, then expand $$2(f-e)$$. Pay careful attention to your accuracy when multiplying negatives.",
        active: false,
        order: 5,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 6894,
        questionUid: "QUES-JPVRH-C6894",
        questionType: "match",
        questionStem: [
          {
            text: "Match the expressions to the correct first step when expanding before simpifying.",
            type: "text",
          },
        ],
        answers: {
          match: [
            {
              matchOption: [
                {
                  text: "$$5(a+3)+2(a-8)$$",
                  type: "text",
                },
              ],
              correctChoice: [
                {
                  text: "$$5a+15+2a-16$$",
                  type: "text",
                },
              ],
            },
            {
              matchOption: [
                {
                  text: "$$5(a-3)+2(a-8)$$",
                  type: "text",
                },
              ],
              correctChoice: [
                {
                  text: "$$5a-15+2a-16$$",
                  type: "text",
                },
              ],
            },
            {
              matchOption: [
                {
                  text: "$$5(a+3)-2(a+8)$$",
                  type: "text",
                },
              ],
              correctChoice: [
                {
                  text: "$$5a+15-2a-16$$",
                  type: "text",
                },
              ],
            },
            {
              matchOption: [
                {
                  text: "$$5(2a+3)+2(a-8)$$",
                  type: "text",
                },
              ],
              correctChoice: [
                {
                  text: "$$10a+15+2a-16$$",
                  type: "text",
                },
              ],
            },
            {
              matchOption: [
                {
                  text: "$$5a(a+3)+2(a-8)$$",
                  type: "text",
                },
              ],
              correctChoice: [
                {
                  text: "$$5a^2+15a+2a-16$$",
                  type: "text",
                },
              ],
            },
          ],
        },
        feedback:
          "Expand each bracket first and take care with your signs. Remember $$5 \\times a \\equiv 5a$$, $$5 \\times 2a \\equiv 10a$$, and $$5a \\times a \\equiv 5a^2$$ ",
        hint: "Three of the expressions are very similar. Start with expanding the brackets in $$5(a+3)+2(a+8)$$ which gives you all positive terms. How should this expression change when some terms are negative?",
        active: false,
        order: 6,
        _state: "published",
        _releaseId: null,
      },
    ],
    exitQuiz: [
      {
        questionId: 6895,
        questionUid: "QUES-WVPJS-P6895",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "When you write $$3(y-8)+9(y-8)$$ as $$12(y-8)$$ you have __________ the expression.",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "solved",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "simplified",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
            {
              answer: [
                {
                  text: "expanded",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "factorised",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
          ],
        },
        feedback:
          "Writing $$3(y-8)+9(y-8)$$ as $$12(y-8)$$ simplifies that expression.",
        hint: "In algebra we like to write things as compact and as simply as possible.",
        active: false,
        order: 1,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 6896,
        questionUid: "QUES-PUQQJ-T6896",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "Use this bar model to help you simplify the expression $$5(x+6)+2(x+6)$$",
            type: "text",
          },
          {
            type: "image",
            imageObject: {
              format: "png",
              secureUrl:
                "https://oaknationalacademy-res.cloudinary.com/image/upload/v1697723283/ndispjrtylzuk23mmoof.png",
              url: "http://oaknationalacademy-res.cloudinary.com/image/upload/v1697723283/ndispjrtylzuk23mmoof.png",
              height: 643,
              width: 610,
              metadata: {},
              publicId: "ndispjrtylzuk23mmoof",
              version: 1697723283,
            },
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "$$7(2x+12)$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$7(x+6)$$",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
            {
              answer: [
                {
                  text: "$$7x+6$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$5x+6+2x+6 \\equiv 7x+12$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
          ],
        },
        feedback:
          "The bar model helps you to see that $$5(x+6)+2(x+6) \\equiv 7(x+6)$$",
        hint: "How many times do you see $$x+6$$ ?",
        active: false,
        order: 2,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 6897,
        questionUid: "QUES-OYQPW-C6897",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "Which of the below cannot be simplified before it is expanded?",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "$$5(x+8)+7(x+8)$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$5(y-3)+7(y-3)$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$5(x-3)+7(y-3)$$",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
            {
              answer: [
                {
                  text: "$$5(x+8)-7(x+8)$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$5(x+8)+7(x+8)+3(x+8)$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
          ],
        },
        feedback:
          "$$5(x-3)+7(y-3)$$ does not have matching expressions therefore cannot be simplified without expanding.",
        hint: "In order to simplify before expanding you need to see either matching expressions inside the brackets, or matching multipliers outside.",
        active: false,
        order: 3,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 6898,
        questionUid: "QUES-OBDWL-U6898",
        questionType: "match",
        questionStem: [
          {
            text: "Match each expression with a simplified expression.",
            type: "text",
          },
        ],
        answers: {
          match: [
            {
              matchOption: [
                {
                  text: "$$4(e+2)+6(e+2)$$",
                  type: "text",
                },
              ],
              correctChoice: [
                {
                  text: "$$10(e+2)$$",
                  type: "text",
                },
              ],
            },
            {
              matchOption: [
                {
                  text: "$$4(e+2)+5(e+2)$$",
                  type: "text",
                },
              ],
              correctChoice: [
                {
                  text: "$$9(e+2)$$",
                  type: "text",
                },
              ],
            },
            {
              matchOption: [
                {
                  text: "$$7(e+2)+3(e+2)-5(e+2)$$",
                  type: "text",
                },
              ],
              correctChoice: [
                {
                  text: "$$5(e+2)$$",
                  type: "text",
                },
              ],
            },
            {
              matchOption: [
                {
                  text: "$$4(e+2)-5(e+2)$$",
                  type: "text",
                },
              ],
              correctChoice: [
                {
                  text: "$$-e-2$$",
                  type: "text",
                },
              ],
            },
            {
              matchOption: [
                {
                  text: "$$4(e-2)-5(e-2)$$",
                  type: "text",
                },
              ],
              correctChoice: [
                {
                  text: "$$2-e$$",
                  type: "text",
                },
              ],
            },
          ],
        },
        feedback:
          "There were two particularly tricky ones in here. $$4(e+2)-5(e+2)$$ simplifies to $$-(e+2)$$ which could be written as $$-e-2$$. Also, $$4(e-2)-5(e-2)$$ becomes $$-(e-2)$$ which could be written as $$2-e$$.",
        hint: "Think of the 'unit' as $$e+2$$. How many $$e+2$$ units do you have?",
        active: false,
        order: 4,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 6899,
        questionUid: "QUES-UIDFL-T6899",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "Which of the below is true for $$8y(x-4)+8y(x-5)$$?",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "$$x-4$$ and $$x-5$$ are not matching expressions so you can not simplify.",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "You have to expand first before simplifying.",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "Matching multipliers means you can simplify before expanding.",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
          ],
        },
        feedback:
          "$$8y(x-4)+8y(x-5)$$ gives us $$(x-4+x-5) \\times 8y \\equiv 8y(2x-9)$$. So it can be simplified before you expand.",
        hint: "Think about how you could rewrite a calculation involving numbers. For example, $$10 \\times 3 + 10 \\times 4=(3+4) \\times 10$$.",
        active: false,
        order: 5,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 6900,
        questionUid: "QUES-CLHEX-J6900",
        questionType: "match",
        questionStem: [
          {
            text: "Match each expression with a simplified expression.",
            type: "text",
          },
        ],
        answers: {
          match: [
            {
              matchOption: [
                {
                  text: "$$5(y+2)+5(y+6)$$",
                  type: "text",
                },
              ],
              correctChoice: [
                {
                  text: "$$5(2y+8)$$",
                  type: "text",
                },
              ],
            },
            {
              matchOption: [
                {
                  text: "$$5(y+2)+5(2y+6)$$",
                  type: "text",
                },
              ],
              correctChoice: [
                {
                  text: "$$5(3y+8)$$",
                  type: "text",
                },
              ],
            },
            {
              matchOption: [
                {
                  text: "$$5(y-1)+5(y+6)$$",
                  type: "text",
                },
              ],
              correctChoice: [
                {
                  text: "$$5(2y+5)$$",
                  type: "text",
                },
              ],
            },
            {
              matchOption: [
                {
                  text: "$$5(2y+2)-5(y+6)$$",
                  type: "text",
                },
              ],
              correctChoice: [
                {
                  text: "$$5(y-4)$$",
                  type: "text",
                },
              ],
            },
            {
              matchOption: [
                {
                  text: "$$5(2y+2)-5(6-y)$$",
                  type: "text",
                },
              ],
              correctChoice: [
                {
                  text: "$$5(3y-4)$$",
                  type: "text",
                },
              ],
            },
          ],
        },
        feedback:
          "Manipulating the negative multipliers was crucial here. Recognising that $$5(2y+2)-5(y+6) \\equiv 5(2y+2)+5(-y-6)$$ and $$5(2y+2)-5(6-y) \\equiv 5(2y+2)+5(y-6)$$ were important steps here.",
        hint: "Take care with your signs: $$-5(y+6)$$ is the same as $$5 \\times(-y-6)$$",
        active: false,
        order: 6,
        _state: "published",
        _releaseId: null,
      },
    ],
    // The video transcript only renders on the video section, so it is
    // omitted here.
    transcriptSentences: [],
  },
  hasWorksheet: true,
  worksheetInfo: null,
  hasAdditionalFiles: false,
  additionalFiles: null,
  initialSection: "exit-quiz",
  backUrl:
    "/pupils/programmes/maths-secondary-year-7/units/expressions-and-equations/lessons",
  pageType: "browse",
  variant: null,
};
