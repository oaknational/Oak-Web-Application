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

export const pupilLessonOverviewPageFixture: PupilLessonPageProps = {
  browseData: {
    unitvariantId: lessonBrowseDataFixture({}).unitvariantId,
    lessonSlug: "physical-geography-of-north-and-south-america",
    unitSlug:
      "north-and-south-america-how-diverse-are-their-places-and-landscapes",
    programmeSlug: "geography-primary-year-5",
    isLegacy: false,
    lessonData: {
      slug: "physical-geography-of-north-and-south-america",
      tags: [],
      title: "Physical geography of North and South America",
      _state: "published",
      _cohort: "2023-2024",
      _deleted: false,
      features: {},
      keywords: [
        {
          keyword: "physical geographical feature",
          description:
            "A physical geographical feature is natural and has not been built by humans.",
        },
        {
          keyword: "landscape",
          description:
            "A landscape is an area and its landforms and features that can be seen when viewed from another place.",
        },
        {
          keyword: "biome",
          description:
            "Biomes are regions of the world with places that have similar climates, vegetation and animals that have adapted to living there.",
        },
      ],
      videoId: 2576,
      lessonId: 3267,
      createdAt: "2023-03-24T11:45:08.104307+00:00",
      lessonUid: "LESS-LURGV-G3267",
      updatedAt: "2025-10-29T13:47:30.706744+00:00",
      _releaseId: 637,
      attribution: null,
      description: "",
      mediaClips: null,
      quizIdExit: 756,
      teacherTips: [
        {
          teacherTip:
            "Digital maps, images and videos could be used to explore some of the landscapes and biomes in North and South America in more detail.",
        },
      ],
      lessonOutline: [
        {
          lessonOutline: "Landscapes in North and South America",
        },
        {
          lessonOutline: "Types of biomes in North and South America",
        },
      ],
      tpcMediaList: [
        76835, 76836, 76837, 2221, 589, 76834, 3827, 76831, 8832, 585, 1241,
        76826, 9360, 1835, 2972, 2074, 154382,
      ],
      tpcWorksList: [281],
      expirationDate: null,
      phonicsOutcome: "",
      quizIdStarter: 755,
      teacherDetails: null,
      contentGuidance: null,
      copyrightContent: null,
      deprecatedFields: null,
      supervisionLevel: "",
      assetIdSlidedeck: 61712,
      assetIdWorksheet: 1994,
      downloadableFiles: null,
      keyLearningPoints: [
        {
          keyLearningPoint:
            "There is a diverse range of landscapes in North and South America.",
        },
        {
          keyLearningPoint:
            "There is a diverse range of biomes in North and South America.",
        },
        {
          keyLearningPoint:
            "The key physical features of North and South America can be investigated using a variety of resources.",
        },
      ],
      lessonReleaseDate: "2025-05-20T12:33:19.45865+00:00",
      newVocabularyList: null,
      tpcQuizimagesList: [],
      pupilLessonOutcome:
        "I can describe the key features of the physical geography of North and South America, including a range of landscapes and biomes.",
      assetIdLessonGuide: null,
      signLanguageVideoId: null,
      thirdpartycontentList: null,
      equipmentAndResources: null,
      contentGuidanceDetails: null,
      revisitedVocabularyList: null,
      assetIdWorksheetAnswers: 1995,
      tpcDownloadablefilesList: null,
      assetIdSupplementaryAsset: null,
      misconceptionsAndCommonMistakes: [
        {
          response:
            "Use lesson to emphasise the diversity of landscapes in these continents.",
          misconception:
            "The landscape in North and South America is mainly the same.",
        },
      ],
    },
    unitData: {
      slug: "north-and-south-america-how-diverse-are-their-places-and-landscapes",
      tags: null,
      title:
        "North and South America: how diverse are their places and landscapes?",
      _state: "published",
      _cohort: "2023-2024",
      unitId: 290,
      unitUid: "UNIT-MIEEL-KP290",
      description:
        "This unit introduces the continents of North and South America through their physical and human features. Pupils explore climate, land use, and economic activity across different regions, and plan a journey that connects a range of contrasting places.",
      expirationDate: null,
      deprecatedFields: {
        legacyNationalcurriculumList: [],
        nationalCurriculumList240613: [641, 643, 644, 645, 646, 1526, 1527],
        originalNationalcurriculumList: [641, 643, 644, 645, 646, 1526, 1527],
        nationalCurriculumSquashed240613: [641, 643, 644, 645, 646, 1526, 1527],
      },
      subjectcategories: null,
      priorKnowledgeRequirements: [
        "Knowledge of the location of the continents.",
        "Knowledge of the diversity of physical and human geography at a continental scale.",
      ],
    },
    programmeFields: {
      tier: null,
      year: "5",
      phase: "primary",
      pathway: null,
      subject: "Geography",
      tierId: null,
      yearId: 5,
      keystage: "KS2",
      phaseId: 2,
      examboard: null,
      tierSlug: null,
      yearSlug: "year-5",
      pathwayId: null,
      phaseSlug: "primary",
      subjectId: 2,
      keystageId: 2,
      examboardId: null,
      pathwaySlug: null,
      subjectSlug: "geography",
      keystageSlug: "ks2",
      examboardSlug: null,
      tierDescription: null,
      yearDescription: "Year 5",
      phaseDescription: "Primary",
      tierDisplayOrder: null,
      yearDisplayOrder: 6,
      pathwayDescription: null,
      phaseDisplayOrder: 2,
      subjectDescription: "",
      keystageDescription: "Key Stage 2",
      examboardDescription: null,
      pathwayDisplayOrder: null,
      subjectDisplayOrder: 17,
      keystageDisplayOrder: 3,
      examboardDisplayOrder: null,
    },
    supplementaryData: {
      unitOrder: 3,
      orderInUnit: 3,
    },
    actions: null,
    features: {},
  },
  lessonContent: {
    ...fieldsOmittedByPupilQuery,
    lessonId: 3267,
    lessonTitle: "Physical geography of North and South America",
    lessonSlug: "physical-geography-of-north-and-south-america",
    deprecatedFields: null,
    isLegacy: false,
    misconceptionsAndCommonMistakes: [
      {
        response:
          "Use lesson to emphasise the diversity of landscapes in these continents.",
        misconception:
          "The landscape in North and South America is mainly the same.",
      },
    ],
    equipmentAndResources: null,
    teacherTips: [
      {
        teacherTip:
          "Digital maps, images and videos could be used to explore some of the landscapes and biomes in North and South America in more detail.",
      },
    ],
    keyLearningPoints: [
      {
        keyLearningPoint:
          "There is a diverse range of landscapes in North and South America.",
      },
      {
        keyLearningPoint:
          "There is a diverse range of biomes in North and South America.",
      },
      {
        keyLearningPoint:
          "The key physical features of North and South America can be investigated using a variety of resources.",
      },
    ],
    pupilLessonOutcome:
      "I can describe the key features of the physical geography of North and South America, including a range of landscapes and biomes.",
    phonicsOutcome: "",
    lessonKeywords: [
      {
        keyword: "physical geographical feature",
        description:
          "A physical geographical feature is natural and has not been built by humans.",
      },
      {
        keyword: "landscape",
        description:
          "A landscape is an area and its landforms and features that can be seen when viewed from another place.",
      },
      {
        keyword: "biome",
        description:
          "Biomes are regions of the world with places that have similar climates, vegetation and animals that have adapted to living there.",
      },
    ],
    contentGuidance: null,
    videoMuxPlaybackId: "UNf00mb3xFU2AoF3kOCgvR69daS00TuaXns3TAz6ujuXI",
    videoId: 2576,
    videoWithSignLanguageMuxPlaybackId: null,
    starterQuizId: 755,
    exitQuizId: 756,
    supervisionLevel: null,
    videoTitle:
      "LESS-LURGV-G3267-physical-geography-of-north-and-south-america",
    hasWorksheetAssetObject: true,
    downloadableFiles: null,
    lessonReleaseDate: "2025-05-20 12:33:19.45865+00",
    starterQuiz: [
      {
        questionId: 4525,
        questionUid: "QUES-ORYCD-X4525",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "Which of these countries has a tropical climate?",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "Cuba",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
            {
              answer: [
                {
                  text: "Chile",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "Greenland",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "Uruguay",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
          ],
        },
        feedback:
          "Cuba has a tropical climate. It is located in central America, close to the Equator.",
        hint: "Tropical climates are found in countries closer to the Equator.",
        active: false,
        order: 1,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 4526,
        questionUid: "QUES-EQLXG-Q4526",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "Which of these countries has regions that have a polar climate?",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "Brazil",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "Ecuador",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "Mexico",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "USA",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
          ],
        },
        feedback: "Parts of  northern Alaska in the USA have a polar climate.",
        hint: "This large country extends across several different climate zones.",
        active: false,
        order: 2,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 4527,
        questionUid: "QUES-KBXIF-A4527",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "Which of these is not a physical geographical feature?",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "mountain",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "river",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "road",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
            {
              answer: [
                {
                  text: "waterfall",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
          ],
        },
        feedback:
          "A road is not a physical geographical feature. It is a human geographical feature.",
        hint: "Physical geographical features are natural features in the environment.",
        active: false,
        order: 3,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 4528,
        questionUid: "QUES-UJTKW-P4528",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "Which of the following physical geographical features is no longer found in the UK?",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "glacier",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
            {
              answer: [
                {
                  text: "hill",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "river",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "valley",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
          ],
        },
        feedback:
          "There aren't any glaciers in the UK anymore. Glaciers covered a large part of the UK during the last ice age.",
        hint: "This feature used to cover much of the UK during the last ice age.",
        active: false,
        order: 4,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 4529,
        questionUid: "QUES-GAAWQ-Y4529",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "What is a landscape?",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "a steep-sided valley",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "an area of high land",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "the types of rock that make up an area of land",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "the visible features of an area of land ",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
          ],
        },
        feedback:
          "In geography, landscape means the visible features of an area of land. These features might be physical or human features.",
        hint: "Landscapes can change over time.",
        active: false,
        order: 5,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 4530,
        questionUid: "QUES-XQWIR-N4530",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "What is a vegetation belt?",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "the layer of plants growing closest to the ground",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "the plant life as a whole covering a particular area ",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
            {
              answer: [
                {
                  text: "the tallest trees in a forest",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "the vegetables covering a particular area",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
          ],
        },
        feedback:
          "A vegetation belt is the plant life as a whole covering a particular area.",
        hint: "A vegetation belt can contain many different plant species.",
        active: false,
        order: 6,
        _state: "published",
        _releaseId: null,
      },
    ],
    exitQuiz: [
      {
        questionId: 4531,
        questionUid: "QUES-VBFDU-E4531",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "Which country is Death Valley in?",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "Brazil",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "Canada",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "Mexico",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "USA",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
          ],
        },
        feedback:
          "Death Valley is located near the border of the Mojave Desert and Great Basin Desert in the USA.",
        hint: "Death Valley is the hottest and driest part of North America.",
        active: false,
        order: 1,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 4532,
        questionUid: "QUES-XIEUQ-U4532",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "Which mountain range stretches across the western edge of South America?",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "Alps",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "Andes",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
            {
              answer: [
                {
                  text: "Himalayas",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "Rockies",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
          ],
        },
        feedback:
          "The Andes stretch along the western edge of South America. They are the longest continental mountain range in the world. ",
        hint: "Aconcagua is the highest mountain in this range.",
        active: false,
        order: 2,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 4533,
        questionUid: "QUES-YFHQY-C4533",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "__________ are regions of the Earth whch have similar climates, landscapes, plants and animals.",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "biomes",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
            {
              answer: [
                {
                  text: "ecosystems",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "landscapes",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "vegetation belts",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
          ],
        },
        feedback:
          "Biomes are regions of the Earth which have similar climates, landscapes, plants and animals.",
        hint: "Tundra is an example of a biome.",
        active: false,
        order: 3,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 4534,
        questionUid: "QUES-DTFRJ-H4534",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "Which of these is not a biome?",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "desert",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "grassland",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "rainforest",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "water",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
          ],
        },
        feedback:
          "Water is not a biome. Biomes are regions of the Earth which have similar climates, landscapes, plants and animals.",
        hint: "Biomes are regions of the Earth whch have similar climates, landscapes, plants and animals.",
        active: false,
        order: 4,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 4535,
        questionUid: "QUES-BJHGG-W4535",
        questionType: "multiple-choice",
        questionStem: [
          {
            text: "Which type of biome is found in the northernmost part of North America?",
            type: "text",
          },
        ],
        answers: {
          "multiple-choice": [
            {
              answer: [
                {
                  text: "desert",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "rainforest",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "savannah",
                  type: "text",
                },
              ],
              answerIsCorrect: false,
            },
            {
              answer: [
                {
                  text: "tundra",
                  type: "text",
                },
              ],
              answerIsCorrect: true,
            },
          ],
        },
        feedback:
          "Tundra covers much of the northernmost part of North America.",
        hint: "The northermost part of North America has a polar climate.",
        active: false,
        order: 5,
        _state: "published",
        _releaseId: null,
      },
      {
        questionId: 4536,
        questionUid: "QUES-MKSTG-C4536",
        questionType: "match",
        questionStem: [
          {
            text: "Match each biome with its description.",
            type: "text",
          },
        ],
        answers: {
          match: [
            {
              matchOption: [
                {
                  text: "desert",
                  type: "text",
                },
              ],
              correctChoice: [
                {
                  text: "little rainfall and vegetation",
                  type: "text",
                },
              ],
            },
            {
              matchOption: [
                {
                  text: "coniferous forest",
                  type: "text",
                },
              ],
              correctChoice: [
                {
                  text: "found in cool climates with moderate rainfall",
                  type: "text",
                },
              ],
            },
            {
              matchOption: [
                {
                  text: "savannah",
                  type: "text",
                },
              ],
              correctChoice: [
                {
                  text: "area of open land with grasses, shrubs and sometimes trees",
                  type: "text",
                },
              ],
            },
            {
              matchOption: [
                {
                  text: "rainforest",
                  type: "text",
                },
              ],
              correctChoice: [
                {
                  text: "found in areas of high rainfall",
                  type: "text",
                },
              ],
            },
          ],
        },
        feedback:
          "Desert: little rainfall and vegetation. Coniferous forest: found in cool climates with moderate rainfall. Savannah: area of open land with grasses, shrubs and sometimes trees. Rainforest: found in areas of high rainfall",
        hint: "A large area of Canada is covered with coniferous forest.",
        active: false,
        order: 6,
        _state: "published",
        _releaseId: null,
      },
    ],
    transcriptSentences: [],
  },
  hasWorksheet: true,
  worksheetInfo: null,
  hasAdditionalFiles: false,
  additionalFiles: null,
  initialSection: "overview",
  backUrl:
    "/pupils/programmes/geography-primary-year-5/units/north-and-south-america-how-diverse-are-their-places-and-landscapes/lessons",
  pageType: "browse",
  variant: null,
};
