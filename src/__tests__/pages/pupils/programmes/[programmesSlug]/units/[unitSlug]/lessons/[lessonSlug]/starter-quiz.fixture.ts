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

export const pupilStarterQuizPageFixture: PupilLessonPageProps = {
  browseData: {
    unitvariantId: lessonBrowseDataFixture({}).unitvariantId,
    lessonSlug: "highest-common-factor-with-algebraic-terms",
    unitSlug: "expressions-and-equations",
    programmeSlug: "maths-secondary-year-7",
    isLegacy: false,
    lessonData: {
      slug: "highest-common-factor-with-algebraic-terms",
      tags: [],
      title: "Highest common factor with algebraic terms",
      _state: "published",
      _cohort: "2023-2024",
      _deleted: false,
      features: {
        agfGeoRestricted: false,
        agfLoginRequired: false,
      },
      keywords: [
        {
          keyword: "Factor",
          description: "A factor is a term which exactly divides another term.",
        },
        {
          keyword: "Highest common factor",
          description:
            "The highest common factor of two or more terms which can be divided by all other possible common factors.",
        },
        {
          keyword: "HCF",
          description: "HCF is an abbreviation for highest common factor.",
        },
        {
          keyword: "Factorise",
          description:
            "Factorise means to express a term as the product of its factors.",
        },
      ],
      videoId: 758,
      lessonId: 127,
      createdAt: "2023-03-15T10:44:52.032184+00:00",
      lessonUid: "LESS-YTPHV-DE127",
      updatedAt: "2025-11-18T16:36:03.415548+00:00",
      _releaseId: 30,
      attribution: null,
      description: "",
      mediaClips: null,
      quizIdExit: 1178,
      teacherTips: [
        {
          teacherTip:
            "Decomposition is the word to use in this lesson. Link this to prime factorisation, where pupils decomposed 12 to 2x2x3. Think of algebraic terms decomposing too. What is 10ef^2 made up of? 2 x 5 x e x f x f. This will make future factorising easier.",
        },
      ],
      lessonOutline: [
        {
          lessonOutline: "Listing factors of algebraic terms",
        },
        {
          lessonOutline: "Finding common factors",
        },
        {
          lessonOutline: "Finding the HCF using Venn diagrams",
        },
      ],
      tpcMediaList: null,
      tpcWorksList: [44, 280],
      expirationDate: null,
      phonicsOutcome: "",
      quizIdStarter: 1177,
      teacherDetails: null,
      contentGuidance: null,
      copyrightContent: null,
      deprecatedFields: null,
      supervisionLevel: "",
      assetIdSlidedeck: 1295,
      assetIdWorksheet: 2444,
      downloadableFiles: null,
      keyLearningPoints: [
        {
          keyLearningPoint:
            "The highest common factor of two numbers can be found.",
        },
        {
          keyLearningPoint: "Common factors of two terms can be found.",
        },
        {
          keyLearningPoint:
            "It is possible to identify the highest common factor of two algebraic terms.",
        },
        {
          keyLearningPoint:
            "It is possible to identify the highest common factor of more than two algebraic terms.",
        },
      ],
      lessonReleaseDate: "2024-01-22T18:20:59.912005+00:00",
      newVocabularyList: null,
      tpcQuizimagesList: [79050, 79042],
      pupilLessonOutcome:
        "I can identify the highest common factor of two (or more) algebraic terms.",
      assetIdLessonGuide: null,
      signLanguageVideoId: null,
      thirdpartycontentList: null,
      equipmentAndResources: null,
      contentGuidanceDetails: null,
      revisitedVocabularyList: null,
      assetIdWorksheetAnswers: 2443,
      tpcDownloadablefilesList: null,
      assetIdSupplementaryAsset: null,
      misconceptionsAndCommonMistakes: [
        {
          response:
            "Whilst this is true for numerical factors, the factors of 7ab are 1, 7, a, b, 7a, 7b and ab.",
          misconception:
            "That factors only apply to whole numbers and a factor needs to be a whole number.",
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
      orderInUnit: 15,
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
    lessonId: 127,
    lessonTitle: "Highest common factor with algebraic terms",
    lessonSlug: "highest-common-factor-with-algebraic-terms",
    deprecatedFields: null,
    isLegacy: false,
    misconceptionsAndCommonMistakes: [
      {
        response:
          "Whilst this is true for numerical factors, the factors of 7ab are 1, 7, a, b, 7a, 7b and ab.",
        misconception:
          "That factors only apply to whole numbers and a factor needs to be a whole number.",
      },
    ],
    equipmentAndResources: null,
    teacherTips: [
      {
        teacherTip:
          "Decomposition is the word to use in this lesson. Link this to prime factorisation, where pupils decomposed 12 to 2x2x3. Think of algebraic terms decomposing too. What is 10ef^2 made up of? 2 x 5 x e x f x f. This will make future factorising easier.",
      },
    ],
    keyLearningPoints: [
      {
        keyLearningPoint:
          "The highest common factor of two numbers can be found.",
      },
      {
        keyLearningPoint: "Common factors of two terms can be found.",
      },
      {
        keyLearningPoint:
          "It is possible to identify the highest common factor of two algebraic terms.",
      },
      {
        keyLearningPoint:
          "It is possible to identify the highest common factor of more than two algebraic terms.",
      },
    ],
    pupilLessonOutcome:
      "I can identify the highest common factor of two (or more) algebraic terms.",
    phonicsOutcome: "",
    lessonKeywords: [
      {
        keyword: "Factor",
        description: "A factor is a term which exactly divides another term.",
      },
      {
        keyword: "Highest common factor",
        description:
          "The highest common factor of two or more terms which can be divided by all other possible common factors.",
      },
      {
        keyword: "HCF",
        description: "HCF is an abbreviation for highest common factor.",
      },
      {
        keyword: "Factorise",
        description:
          "Factorise means to express a term as the product of its factors.",
      },
    ],
    contentGuidance: null,
    videoMuxPlaybackId: "zwp5nsijNsirqje9yhoPUivEDNpSv3SohaWBFFCAdAc",
    videoId: 758,
    videoWithSignLanguageMuxPlaybackId: null,
    starterQuizId: 1177,
    exitQuizId: 1178,
    supervisionLevel: null,
    videoTitle:
      "LESS-YTPHV-DE127-highest-common-factor-with-algebraic-terms-v2",
    hasWorksheetAssetObject: true,
    downloadableFiles: null,
    lessonReleaseDate: "2024-01-22 18:20:59.912005+00",
    starterQuiz: [
      {
        questionId: 7045,
        questionUid: "QUES-TFFVP-K7045",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "$$1, 5, x, y, xy, 5x, 5y$$ and $$5xy$$ are all  __________ of the algebraic term $$5xy$$",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "variables",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "multiples",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "factors",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
            {
              answer: [
                {
                  text: "constants",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
          ],
        },
        feedback:
          "They are all factors. Algebraic terms have factors in the same way that numbers do.",
        hint: "If it were just the number $$5$$, what would you call the numbers $$1$$ and $$5$$?",
        active: false,
        order: 1,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 7046,
        questionUid: "QUES-LGFPI-X7046",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "List all the factors of 36.",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "2, 3, 4, 6, 9, 12, 18",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "1, 2, 3, 4, 9, 12, 18, 36",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "1, 2, 3, 4, 6, 9, 12, 18, 36",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
            {
              answer: [
                {
                  text: "1, 2, 3, 4, 6, 9, 12, 16, 18, 36",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "1, 2, 3, 6, 9, 16, 18, 36",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
          ],
        },
        feedback:
          "$$1, 2, 3, 4, 6, 9, 12, 18, 36$$ is a full list of factors of 36. Students often miss $$1$$ and $$36$$ itself.",
        hint: "Listing factors in pairs is a good strategy. Start with, $$1 \\times 36, 2 \\times 18$$ and continue finding pairs.",
        active: false,
        order: 2,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 7047,
        questionUid: "QUES-HEQXD-X7047",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "What is the Highest Common Factor of 16 and 20?",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "320",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "8",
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
                  text: "2",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "1",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
          ],
        },
        feedback:
          "Factors of 16 are 1, 2, 4, 8, and 16. Factors of 20 are 1, 2, 4, 5, 10, and 20. The common factors are 1, 2, and 4, of which 4 is the Highest Common Factor.",
        hint: "It might help to list the factors of 16 and 20 first.",
        active: false,
        order: 3,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 7048,
        questionUid: "QUES-GXYUT-M7048",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "Simplify $$6ac \\times 3ab$$",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "$$9abc$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$9a^2bc$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$18abc^2$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$18a^2bc$$",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
            {
              answer: [
                {
                  text: "$$18abc$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
          ],
        },
        feedback:
          "$$6ac \\times 3ab \\equiv(6 \\times a \\times c) \\times (3 \\times a \\times b) \\equiv 6 \\times 3 \\times a \\times a \\times b \\times c \\equiv 18a^2bc$$",
        hint: "Unsimplifying can sometimes help to get you started. Thinking of $$6ac \\times 3ab$$ as $$(6 \\times a \\times c) \\times (3 \\times a \\times b) $$ might help you see the correct simplified expression.",
        active: false,
        order: 4,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 7049,
        questionUid: "QUES-ISXSM-Q7049",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "Select all the expressions which are always equal to $$12xy^2z$$",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "$$2xy \\times 6yz$$",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
            {
              answer: [
                {
                  text: "$$3xy \\times 4yz$$",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
            {
              answer: [
                {
                  text: "$$2xy \\times 6xz$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$3xyz \\times 6y$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$xyz \\times 12y$$",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
          ],
        },
        feedback:
          "$$2xy \\times 6yz \\equiv 12xy^2z$$, $$3xy \\times 4yz \\equiv 12xy^2z$$, and $$xyz \\times 12y \\equiv 12xy^2z$$ whereas $$2xy \\times 6xz \\equiv 12x^2yz$$ and $$3xyz \\times 6y \\equiv 18xy^2z$$.",
        hint: "Look at the answers. First check that the numerical factors work, then check the algebraic variables.",
        active: false,
        order: 5,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 7050,
        questionUid: "QUES-ZIMSC-O7050",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "Use this Venn Diagram to find the HCF of 84 and 462.",
            type: "text",
          },
          {
            type: "image",
            imageObject: {
              format: "png",
              secureUrl:
                "https://oaknationalacademy-res.cloudinary.com/image/upload/v1697723282/bhdw274etf2zt5krenrp.png",
              url: "http://oaknationalacademy-res.cloudinary.com/image/upload/v1697723282/bhdw274etf2zt5krenrp.png",
              height: 577,
              width: 1261,
              metadata: {},
              publicId: "bhdw274etf2zt5krenrp",
              version: 1697723282,
            },
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "7",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "2",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "22",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "42",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
            {
              answer: [
                {
                  text: "924",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
          ],
        },
        feedback:
          "The product of the factors in the intersection will tell you the factors that are in common. In this case $$2 \\times 3\\times 7=42$$",
        hint: "With the Venn Diagram which are the 'common' prime factors? You can use those to calculate the HCF.",
        active: false,
        order: 6,
        _state: "published",
        _releaseId: null,
      },
    ],
    exitQuiz: [
      {
        questionId: 7051,
        questionUid: "QUES-ZGDVW-E7051",
        questionType: "short-answer",
        questionStem: [
          {
            text: "HCF is an abbreviation of Highest {{ }} Factor.",
            type: "text",
          },
        ],
        answers: {
          "short-answer": [
            {
              answer: [
                {
                  text: "Common",
                  type: "text",
                },
              ],
              answerIsDefault: true,
            },
            {
              answer: [
                {
                  text: "common",
                  type: "text",
                },
              ],
              answerIsDefault: false,
            },
          ],
        },
        feedback: "HCF stands for Highest Common Factor.",
        hint: "Finding common factors of terms like $$4xy$$ and $$6y$$ will help you to manipulate expressions in algebra.",
        active: false,
        order: 1,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 7052,
        questionUid: "QUES-NJDXY-Z7052",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "List all the factors of $$8f$$.",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "$$8, f$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$1, 8, f, 8f$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$1, 2, 4, 8, f, 8f$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$1, 2, 4, 8, f, 2f, 4f, 8f$$",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
            {
              answer: [
                {
                  text: "$$1, 2, 4, 6, 8, f, 2f, 4f, 6f, 8f$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
          ],
        },
        feedback:
          "Putting them into factor pairs is a useful way to see that you have an exhaustive list. In this case, the pairs are $$1 \\times 8f, 2 \\times 4f, 4 \\times 2f, 8 \\times f$$",
        hint: "Try making factor pairs. $$1 \\times 8f, 2 \\times ... $$ and so on.",
        active: false,
        order: 2,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 7053,
        questionUid: "QUES-GXGGT-C7053",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "List all the factors of $$9y^2$$",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "$$1, 9, y, y^2$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$1, 9y^2, 3y, 3y^2$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$3, 9, y^2, 3y^2$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$1, 3, 9, y, 3y, 9y, y^2, 3y^2, 9y^2$$",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
            {
              answer: [
                {
                  text: "$$3, 6, 9, y, 3y, 6y, 9y, y^2, 3y^2, 9y^2$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
          ],
        },
        feedback:
          "$$9y^2$$ has many factors. Look for factor pairs: $$1$$ and $$ 9y^2$$; $$3$$ and $$3y^2$$;  $$9$$ and $$y^2$$; $$y$$ and $$9y$$ and lastly $$3y$$",
        hint: "Try making factor pairs. $$1 \\times 9y^2, 3 \\times ... $$ and so on.",
        active: false,
        order: 3,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 7054,
        questionUid: "QUES-HBDUM-Y7054",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "List all of the common factors of $$6xy$$ and $$18xz$$.",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "$$1, 2, 3, 6, x, 2x, 3x, 6x, xy, 2xy, 3xy, 6xy$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$1, 2, 3, 6, x, 2x, 3x, 6x$$",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
            {
              answer: [
                {
                  text: "$$1, 2, 3, 6$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$x, 2x, 3x, 6x$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$6x$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
          ],
        },
        feedback:
          "$$6x$$ is the Highest Common Factor but the two terms $$6xy$$ and $18xz$$ have many more 'common' factors. They are all the factors of $$6x$$",
        hint: "Start with the numerical common factors of $$6xy$$ and $18xz$$. Then list the common variables. From there you can systematically list the common factors.",
        active: false,
        order: 4,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 7055,
        questionUid: "QUES-GUXQD-O7055",
        questionType: "match",
        questionStem: [
          {
            text: "Match the pairs of terms to their Highest Common Factor.",
            type: "text",
          },
        ],
        answers: {
          match: [
            {
              matchOption: [
                {
                  text: "$$8e$$ and $$12def$$",
                  type: "text",
                },
              ],
              correctChoice: [
                {
                  text: "$$4e$$",
                  type: "text",
                },
              ],
            },
            {
              matchOption: [
                {
                  text: "$$9ef$$ and $$15df$$",
                  type: "text",
                },
              ],
              correctChoice: [
                {
                  text: "$$3f$$",
                  type: "text",
                },
              ],
            },
            {
              matchOption: [
                {
                  text: "$$9ef$$ and $$15def$$",
                  type: "text",
                },
              ],
              correctChoice: [
                {
                  text: "$$3ef$$",
                  type: "text",
                },
              ],
            },
            {
              matchOption: [
                {
                  text: "$$8de^2$$ and $$12d^2ef$$",
                  type: "text",
                },
              ],
              correctChoice: [
                {
                  text: "$$4de$$",
                  type: "text",
                },
              ],
            },
            {
              matchOption: [
                {
                  text: "$$4de^2$$ and $$12d^3e^2f$$",
                  type: "text",
                },
              ],
              correctChoice: [
                {
                  text: "$$4de^2$$",
                  type: "text",
                },
              ],
            },
          ],
        },
        feedback:
          "There were lots of pitfalls here. Whilst $$4e$$ and $$4de$$ are indeed common factors of $$4de^2$$ and $$12d^3e^2f$$ the question asked for the Highest Common Factor and there was a higher one.",
        hint: "Venn Diagrams are a useful tool to use here. The product of the intersection in each case will us the Highest Common Factor.",
        active: false,
        order: 5,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 7056,
        questionUid: "QUES-MOXGW-F7056",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "Use the Venn Diagram to find the HCF of $$20abc^2$$ and $$25a^2c^3$$",
            type: "text",
          },
          {
            type: "image",
            imageObject: {
              format: "png",
              secureUrl:
                "https://oaknationalacademy-res.cloudinary.com/image/upload/v1697723285/vetnqawpw1hcqanzxmfd.png",
              url: "http://oaknationalacademy-res.cloudinary.com/image/upload/v1697723285/vetnqawpw1hcqanzxmfd.png",
              height: 666,
              width: 1882,
              metadata: {},
              publicId: "vetnqawpw1hcqanzxmfd",
              version: 1697723285,
            },
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "$$5ac^2$$",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
            {
              answer: [
                {
                  text: "$$5a^2c$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$5ac$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$4b$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "$$100a^2bc^3$$",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
          ],
        },
        feedback:
          "The terms in the intersection of the Venn Diagram tell you the HCF. In this case, $$5 \\times a \\times c\\times c\\equiv 5ac^2$$.",
        hint: "It's the common factors in the intersection that help you to find the HCF when using Venn Diagrams.",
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
  initialSection: "starter-quiz",
  backUrl:
    "/pupils/programmes/maths-secondary-year-7/units/expressions-and-equations/lessons",
  pageType: "browse",
  variant: null,
};
