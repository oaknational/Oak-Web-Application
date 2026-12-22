import {
  createProgrammeProps,
  type CompactUnit,
} from "../createProgrammeProps";

const threads = {
  connectCulturalAndEthicalAwareness: {
    title: "Connect: cultural and ethical awareness",
    slug: "connect-cultural-and-ethical-awareness",
    order: 1,
  },
  moveMovementCompetence: {
    title: "Move: movement competence",
    slug: "move-movement-competence",
    order: 1,
  },
  connectTeamworkAndLeadership: {
    title: "Connect: teamwork and leadership",
    slug: "connect-teamwork-and-leadership",
    order: 2,
  },
  movePhysicalFitness: {
    title: "Move: physical fitness",
    slug: "move-physical-fitness",
    order: 2,
  },
  feelEngagementAndEnjoyment: {
    title: "Feel: engagement and enjoyment",
    slug: "feel-engagement-and-enjoyment",
    order: 3,
  },
  moveApplicationOfTacticsStrategiesAndCompositionalIdeas: {
    title: "Move: application of tactics, strategies and compositional ideas",
    slug: "move-application-of-tactics-strategies-and-compositional-ideas",
    order: 3,
  },
  feelPersonalAndEmotional: {
    title: "Feel: personal and emotional",
    slug: "feel-personal-and-emotional",
    order: 4,
  },
  movePerformanceAndCompetition: {
    title: "Move: performance and competition",
    slug: "move-performance-and-competition",
    order: 4,
  },
  thinkKnowledgeOfRulesTacticsStrategiesAndCompositionalIdeas: {
    title:
      "Think: knowledge of rules, tactics, strategies and compositional ideas",
    slug: "think-knowledge-of-rules-tactics-strategies-and-compositional-ideas",
    order: 5,
  },
  thinkKnowledgeOfHealthyActiveLiving: {
    title: "Think: knowledge of healthy, active living",
    slug: "think-knowledge-of-healthy-active-living",
    order: 6,
  },
  thinkDecisionMakingProblemSolvingAndCreativeThinking: {
    title: "Think: decision making, problem solving and creative thinking",
    slug: "think-decision-making-problem-solving-and-creative-thinking",
    order: 7,
  },
  thinkEvaluationAnalysisAndReflection: {
    title: "Think: evaluation, analysis and reflection",
    slug: "think-evaluation-analysis-and-reflection",
    order: 8,
  },
};

const units: CompactUnit[] = [
  {
    slug: "locomotion-running-and-jumping",
    title: "Locomotion: running and jumping",
    year: "1",
    keystage_slug: "ks1",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [threads.feelPersonalAndEmotional, threads.moveMovementCompetence],
    lessons: [
      ["running", "Running"],
      ["running-in-a-game", "Running in a game"],
      ["running-at-different-speeds", "Running at different speeds"],
      ["accelerating-when-running", "Accelerating when running"],
      ["running-as-a-team", "Running as a team"],
      ["running-in-a-competitive-game", "Running in a competitive game"],
      ["jumping", "Jumping"],
      ["jumping-far", "Jumping far"],
      ["jumping-high", "Jumping high"],
      ["hopping-and-skipping", "Hopping & skipping"],
      ["hopping-and-skipping-in-games", "Hopping & skipping in games"],
      ["jumping-in-a-game", "Jumping in a game"],
    ],
  },
  {
    slug: "health-and-wellbeing-the-effects-of-exercise",
    title: "Health and wellbeing: the effects of exercise",
    year: "1",
    keystage_slug: "ks1",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.movePhysicalFitness,
      threads.thinkKnowledgeOfHealthyActiveLiving,
    ],
    lessons: [
      ["movement-and-exercise", "Movement and exercise"],
      [
        "effect-of-exercise-on-our-heartbeat",
        "Effect of exercise on our heartbeat",
      ],
      [
        "effect-of-exercise-on-our-breathing",
        "Effect of exercise on our breathing",
      ],
      [
        "playing-games-to-make-our-heartbeat-and-breathing-faster-warming-up",
        "Playing games to make our heartbeat and breathing faster (warming up)",
      ],
      ["happy-heart-happy-mind", "Happy heart happy mind"],
      [
        "playing-together-to-make-our-heartbeat-and-breathing-faster",
        "Playing together to make our heartbeat and breathing faster",
      ],
    ],
  },
  {
    slug: "dance-my-moves-my-brilliant-body",
    title: "Dance: my moves, my brilliant body",
    year: "1",
    keystage_slug: "ks1",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.connectCulturalAndEthicalAwareness,
      threads.moveApplicationOfTacticsStrategiesAndCompositionalIdeas,
    ],
    lessons: [
      ["actions", "Actions"],
      ["space", "Space"],
      ["dynamics", "Dynamics"],
      ["relationships", "Relationships"],
      [
        "my-moves-actions-space-dynamics-and-relationship",
        "My moves: actions, space, dynamics and relationship",
      ],
      ["my-brilliant-body-performing", "My brilliant body: performing"],
    ],
  },
  {
    slug: "ball-skills-sending-receiving-and-dribbling",
    title: "Ball skills: sending, receiving and dribbling",
    year: "1",
    keystage_slug: "ks1",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.feelEngagementAndEnjoyment,
      threads.moveMovementCompetence,
    ],
    lessons: [
      ["dribbling-with-hands", "Dribbling with hands"],
      ["dribbling-and-sending-with-hands", "Dribbling and sending with hands"],
      [
        "moving-with-a-ball-using-our-feet",
        "Moving with a ball using our feet",
      ],
      [
        "develop-moving-with-the-ball-using-our-feet-dribbling",
        "Develop moving with the ball using our feet (dribbling)",
      ],
      ["dribbling-with-our-feet-in-games", "Dribbling with our feet in games"],
      ["kicking-passing", "Kicking (passing)"],
      ["rolling-and-stopping", "Rolling and stopping"],
      ["rolling-and-stopping-in-games", "Rolling and stopping in games"],
      ["throwing-underarm", "Throwing (underarm)"],
      ["throwing-and-catching", "Throwing and catching"],
      [
        "rolling-sending-and-stopping-skills-to-win-a-game",
        "Rolling (sending) and stopping skills to win a game",
      ],
      [
        "throwing-with-accuracy-to-win-a-game",
        "Throwing with accuracy to win a game",
      ],
    ],
  },
  {
    slug: "gymnastics-individual-movements-and-balances",
    title: "Gymnastics: individual movements and balances",
    year: "1",
    keystage_slug: "ks1",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.moveMovementCompetence,
      threads.thinkEvaluationAnalysisAndReflection,
    ],
    lessons: [
      ["high-movements", "High movements"],
      ["high-jumping", "High jumping"],
      ["low-movements", "Low movements"],
      ["apparatus", "Apparatus"],
      ["high-and-low-on-apparatus", "High and low on apparatus"],
      ["high-low-over-and-under", "High, low, over and under"],
      ["wide-movements", "Wide movements"],
      ["narrow-movements", "Narrow movements"],
      ["curled-movements", "Curled movements"],
      [
        "the-difference-between-wide-narrow-and-curled",
        "The difference between wide, narrow and curled",
      ],
      [
        "transition-between-wide-narrow-and-curled-movements",
        "Transition between wide, narrow and curled movements",
      ],
      ["link-two-movements-together", "Link two movements together"],
    ],
  },
  {
    slug: "outdoor-adventurous-activities-working-with-others",
    title: "Outdoor adventurous activities: working with others",
    year: "1",
    keystage_slug: "ks1",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.moveApplicationOfTacticsStrategiesAndCompositionalIdeas,
      threads.thinkDecisionMakingProblemSolvingAndCreativeThinking,
    ],
    lessons: [
      ["partner-activities-taking-turns", "Partner activities: taking turns"],
      [
        "partner-activities-developing-communication",
        "Partner activities: developing communication",
      ],
      [
        "partner-activities-solving-problems",
        "Partner activities: solving problems",
      ],
      [
        "partner-activities-playing-against-each-other",
        "Partner activities: playing against each other",
      ],
      [
        "partner-activities-scoring-points-with-a-partner",
        "Partner activities: scoring points with a partner",
      ],
      [
        "partner-activities-cooperating-successfully",
        "Partner activities: cooperating successfully",
      ],
      [
        "team-activities-playing-fairly-in-groups",
        "Team activities: playing fairly in groups",
      ],
      [
        "team-activities-developing-communication",
        "Team activities: developing communication",
      ],
      ["team-activities-solving-problems", "Team activities: solving problems"],
      [
        "team-activities-cooperating-successfully",
        "Team activities: cooperating successfully",
      ],
      [
        "team-activities-cooperating-in-a-team-game",
        "Team activities: cooperating in a team game",
      ],
      [
        "team-activities-decision-making-in-a-team-game",
        "Team activities: decision making in a team game",
      ],
    ],
  },
  {
    slug: "dance-my-moves-my-journeys",
    title: "Dance: my moves, my journeys",
    year: "1",
    keystage_slug: "ks1",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.connectCulturalAndEthicalAwareness,
      threads.moveApplicationOfTacticsStrategiesAndCompositionalIdeas,
    ],
    lessons: [
      [
        "travelling-and-stopping-journey-by-bus-or-train",
        "Travelling and stopping: journey by bus or train",
      ],
      [
        "turning-and-directions-journey-by-bus-or-train",
        "Turning and directions: journey by bus or train",
      ],
      [
        "linear-curved-pathways-journey-by-foot",
        "Linear/curved pathways: journey by foot",
      ],
      [
        "irregular-pathways-journey-by-foot",
        "Irregular pathways: journey by foot",
      ],
      ["speeds-transport", "Speeds: transport"],
      ["journeys-performing", "Journeys: performing"],
    ],
  },
  {
    slug: "ball-skills-pushing-and-striking",
    title: "Ball skills: pushing and striking",
    year: "1",
    keystage_slug: "ks1",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.connectTeamworkAndLeadership,
      threads.moveMovementCompetence,
    ],
    lessons: [
      ["pushing-a-ball-with-a-racket-bat", "Pushing a ball with a racket/bat"],
      [
        "pushing-a-ball-using-a-racket-bat-with-control",
        "Pushing a ball using a racket/bat with control",
      ],
      [
        "pushing-a-ball-with-a-racket-bat-into-space",
        "Pushing a ball with a racket/bat into space",
      ],
      [
        "striking-and-pushing-a-ball-with-a-racket-bat-towards-a-target",
        "Striking and pushing a ball with a racket/bat towards a target",
      ],
      [
        "striking-a-ball-using-a-racket-bat-with-power",
        "Striking a ball using a racket/bat with power",
      ],
      [
        "striking-a-ball-using-a-racket-bat-with-accuracy",
        "Striking a ball using a racket/bat with accuracy",
      ],
    ],
  },
  {
    slug: "home-learning-locomotion",
    title: "Remote learning: locomotion",
    year: "1",
    keystage_slug: "ks1",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [],
    lessons: [
      [
        "locomotion-can-you-move-your-body-with-control-when-you-run",
        "Locomotion: can you move your body with control when you run?",
      ],
      [
        "locomotion-can-you-move-your-body-with-control-when-you-jump",
        "Locomotion: can you move your body with control when you jump?",
      ],
      [
        "locomotion-can-you-create-a-range-of-movements",
        "Locomotion: can you create a range of movements?",
      ],
      [
        "locomotion-can-you-move-using-high-and-low-movements",
        "Locomotion: can you move using high and low movements?",
      ],
      [
        "locomotion-can-you-balance-on-different-body-parts-and-hold-them-still",
        "Locomotion: can you balance on different body parts and hold them still?",
      ],
      [
        "locomotion-can-you-link-a-set-of-balances-together-to-create-a-short-sequence",
        "Locomotion: can you link a set of balances together to create a short sequence?",
      ],
    ],
  },
  {
    slug: "home-learning-an-introduction-to-target-games",
    title: "Remote learning: an introduction to target games",
    year: "1",
    keystage_slug: "ks1",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [],
    lessons: [
      ["accuracy-can-you-strike-a-star", "Accuracy: can you strike a star?"],
      ["accuracy-can-you-hit-the-zone", "Accuracy: can you hit the zone?"],
      [
        "accuracy-can-you-throw-accurately-within-increasingly-difficult-challenges",
        "Accuracy: can you throw accurately within increasingly difficult challenges?",
      ],
      [
        "accuracy-can-you-throw-accurately-to-score-points-against-an-opponent",
        "Accuracy: can you throw accurately to score points against an opponent?",
      ],
      [
        "accuracy-can-you-kick-and-roll-a-ball-accurately-towards-a-target",
        "Accuracy: can you kick and roll a ball accurately towards a target?",
      ],
      [
        "accuracy-can-you-kick-and-roll-a-ball-accurately-to-score-points",
        "Accuracy: can you kick and roll a ball accurately to score points?",
      ],
    ],
  },
  {
    slug: "home-learning-an-introduction-to-dance",
    title: "Remote learning: an introduction to dance",
    year: "1",
    keystage_slug: "ks1",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [],
    lessons: [
      [
        "dance-can-you-create-movements-as-you-explore-space",
        "Dance: can you create movements as you explore space?",
      ],
      [
        "dance-can-you-move-throughout-the-jungle-and-discover-different-animals",
        "Dance: can you move throughout the jungle and discover different animals?",
      ],
      [
        "dance-can-you-create-a-range-of-movements-to-represent-different-animals",
        "Dance: can you create a range of movements to represent different animals?",
      ],
      [
        "dance-can-you-create-a-range-of-different-movements-to-represent-superheroes",
        "Dance: can you create a range of different movements to represent superheroes?",
      ],
      [
        "dance-can-you-create-actions-to-tell-the-story-of-a-real-life-hero",
        "Dance: can you create actions to tell the story of a real life hero?",
      ],
      [
        "dance-can-you-create-actions-to-tell-the-story-of-a-visit-to-the-zoo",
        "Dance: can you create actions to tell the story of a visit to the zoo?",
      ],
    ],
  },
  {
    slug: "locomotion-running-jumping-and-dodging",
    title: "Locomotion: running, jumping and dodging",
    year: "2",
    order: 1,
    keystage_slug: "ks1",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.feelEngagementAndEnjoyment,
      threads.moveMovementCompetence,
    ],
    lessons: [
      ["dodging", "Dodging"],
      ["dodging-in-simple-games", "Dodging in simple games"],
      [
        "dodging-when-attacking-and-defending",
        "Dodging when attacking and defending",
      ],
      ["dodging-in-teams", "Dodging in teams"],
      [
        "where-and-why-to-dodge-in-game-situation",
        "Where and why to dodge in game situation",
      ],
      ["dodging-in-competitive-games", "Dodging in competitive games"],
      ["jumping-higher", "Jumping higher"],
      ["skipping-and-jumping-in-games", "Skipping and jumping in games"],
      ["linking-jumping", "Linking jumping"],
      ["jumping-combinations", "Jumping combinations"],
      [
        "jumping-combinations-hop-step-jump",
        "Jumping combinations: hop, step, jump",
      ],
      ["jumping-competitions", "Jumping competitions"],
    ],
  },
  {
    slug: "health-and-wellbeing-agility-balance-and-coordination",
    title: "Health and wellbeing: agility, balance and coordination",
    year: "2",
    order: 2,
    keystage_slug: "ks1",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.feelPersonalAndEmotional,
      threads.movePhysicalFitness,
      threads.thinkKnowledgeOfHealthyActiveLiving,
    ],
    lessons: [
      ["agility", "Agility"],
      ["balance", "Balance"],
      ["coordination", "Coordination"],
      ["agility-circuit", "Agility circuit"],
      ["balance-circuit", "Balance circuit"],
      ["coordination-circuit", "Coordination circuit"],
    ],
  },
  {
    slug: "dance-my-world-weather",
    title: "Dance: my world, weather",
    year: "2",
    order: 3,
    keystage_slug: "ks1",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.connectCulturalAndEthicalAwareness,
      threads.movePerformanceAndCompetition,
    ],
    lessons: [
      [
        "weather-gestures-turns-travel-and-jumps",
        "Weather: gestures, turns, travel and jumps",
      ],
      [
        "sunshine-and-rain-size-and-levels",
        "Sunshine and rain: size and levels",
      ],
      [
        "snow-and-ice-contrast-and-mirroring",
        "Snow and ice: contrast and mirroring",
      ],
      ["storms-speed-and-force", "Storms: speed and force"],
      ["wind-and-clouds-travel-and-size", "Wind and clouds: travel and size"],
      [
        "weather-conditions-performing-as-a-duet-trio",
        "Weather conditions: performing as a duet/trio",
      ],
    ],
  },
  {
    slug: "ball-skills-passing-dribbling-and-scoring",
    title: "Ball skills: passing, dribbling and scoring",
    year: "2",
    order: 4,
    keystage_slug: "ks1",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.moveMovementCompetence,
      threads.thinkKnowledgeOfRulesTacticsStrategiesAndCompositionalIdeas,
    ],
    lessons: [
      [
        "dribbling-and-keeping-possession-using-our-hands",
        "Dribbling and keeping possession using our hands",
      ],
      [
        "dribbling-to-score-a-point-using-our-hands",
        "Dribbling to score a point using our hands",
      ],
      [
        "passing-and-receiving-using-our-hands",
        "Passing and receiving using our hands",
      ],
      [
        "passing-receiving-and-dribbling-to-score-a-point-using-our-hands",
        "Passing, receiving and dribbling to score a point using our hands",
      ],
      [
        "dribbling-and-keeping-possession-using-our-feet",
        "Dribbling and keeping possession using our feet",
      ],
      [
        "passing-and-receiving-using-our-feet",
        "Passing and receiving using our feet",
      ],
      [
        "dribbling-to-score-a-point-in-game-activities-using-our-feet",
        "Dribbling to score a point in game activities using our feet",
      ],
      [
        "combine-dribbling-passing-and-receiving-with-our-hands",
        "Combine dribbling, passing and receiving with our hands",
      ],
      [
        "application-and-understanding-of-underarm-throwing",
        "Application and understanding of underarm throwing",
      ],
      [
        "underarm-throwing-to-beat-an-opponent",
        "Underarm throwing to beat an opponent",
      ],
      ["overarm-throwing", "Overarm throwing"],
      ["overarm-throwing-to-win-a-game", "Overarm throwing to win a game"],
    ],
  },
  {
    slug: "gymnastics-linking-movements-and-balances",
    title: "Gymnastics: linking movements and balances",
    year: "2",
    order: 5,
    keystage_slug: "ks1",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.movePerformanceAndCompetition,
      threads.thinkEvaluationAnalysisAndReflection,
    ],
    lessons: [
      ["linking", "Linking"],
      ["linking-on-apparatus", "Linking on apparatus"],
      ["jump-roll-balance-sequences", "Jump, roll, balance sequences"],
      ["jump-roll-balance-on-apparatus", "Jump, roll, balance on apparatus"],
      ["creation-of-sequences", "Creation of sequences"],
      [
        "completion-of-sequences-and-performance",
        "Completion of sequences and performance",
      ],
      ["zigzag-pathways", "Zigzag pathways"],
      ["zigzag-pathways-on-apparatus", "Zigzag pathways on apparatus"],
      ["curved-pathways", "Curved pathways"],
      ["curved-pathways-on-apparatus", "Curved pathways on apparatus"],
      ["creation-of-pathway-sequences", "Creation of pathway sequences"],
      [
        "completion-of-pathways-sequences-and-performance",
        "Completion of pathways sequences and performance",
      ],
    ],
  },
  {
    slug: "outdoor-adventurous-activities-team-building",
    title: "Outdoor adventurous activities: team building",
    year: "2",
    order: 6,
    keystage_slug: "ks1",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.moveApplicationOfTacticsStrategiesAndCompositionalIdeas,
      threads.thinkDecisionMakingProblemSolvingAndCreativeThinking,
    ],
    lessons: [
      ["working-as-a-team", "Working as a team"],
      [
        "working-together-including-everyone",
        "Working together including everyone",
      ],
      ["trust-and-communication", "Trust and communication"],
      ["roles-and-responsibilities", "Roles and responsibilities"],
      ["cooperation-and-communication", "Cooperation and communication"],
      [
        "showing-respect-through-listening",
        "Showing respect through listening",
      ],
      [
        "showing-respect-by-supporting-and-encouraging-others",
        "Showing respect by supporting and encouraging others",
      ],
      ["helping-my-teammates", "Helping my teammates"],
      ["using-simple-strategies", "Using simple strategies"],
      [
        "collaborating-successfully-when-playing-simple-games",
        "Collaborating successfully when playing simple games",
      ],
      [
        "working-together-and-competing-as-a-team",
        "Working together and competing as a team",
      ],
      ["collaborating-in-teams", "Collaborating in teams"],
    ],
  },
  {
    slug: "ball-skills-hitting-and-striking",
    title: "Ball skills: hitting and striking",
    year: "2",
    order: 7,
    keystage_slug: "ks1",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.moveMovementCompetence,
      threads.thinkEvaluationAnalysisAndReflection,
    ],
    lessons: [
      [
        "striking-the-ball-using-a-racket-or-bat-with-accuracy",
        "Striking the ball using a racket or bat with accuracy",
      ],
      [
        "combine-hitting-striking-a-ball-with-accuracy-and-power",
        "Combine hitting/striking a ball with accuracy and power",
      ],
      [
        "hitting-striking-a-ball-with-accuracy-and-power-to-beat-an-opponent",
        "Hitting/striking a ball with accuracy and power to beat an opponent",
      ],
      [
        "hitting-striking-a-ball-into-a-space",
        "Hitting/striking a ball into a space",
      ],
      [
        "hitting-striking-the-ball-with-intent",
        "Hitting/striking the ball with intent",
      ],
      [
        "striking-the-ball-into-space-to-beat-an-opponent",
        "Striking the ball into space to beat an opponent",
      ],
    ],
  },
  {
    slug: "dance-my-world-how-we-dance",
    title: "Dance: my world, how we dance",
    year: "2",
    order: 8,
    keystage_slug: "ks1",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.connectTeamworkAndLeadership,
      threads.moveApplicationOfTacticsStrategiesAndCompositionalIdeas,
    ],
    lessons: [
      ["american-line-dancing", "American line dancing"],
      ["traditional-greek-dance", "Traditional Greek dance"],
      ["south-african-gumboot-dance", "South African gumboot dance"],
      ["salsa-dance", "Salsa dance"],
      ["hula-dance", "Hula dance"],
      ["kathak-dance", "Kathak dance"],
    ],
  },
  {
    slug: "outdoor-adventurous-activities-team-challenges",
    title: "Outdoor adventurous activities: team challenges",
    year: "3",
    order: 1,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.connectTeamworkAndLeadership,
      threads.moveApplicationOfTacticsStrategiesAndCompositionalIdeas,
    ],
    lessons: [
      [
        "create-and-use-simple-tactics-through-team-challenges",
        "Create and use simple tactics through team challenges",
      ],
      ["leadership", "Leadership"],
      ["communication", "Communication"],
      ["communicating-as-a-team", "Communicating as a team"],
      [
        "collaborate-effectively-as-a-team",
        "Collaborate effectively as a team",
      ],
      [
        "communicating-to-create-tactics-as-a-team",
        "Communicating to create tactics as a team",
      ],
    ],
  },
  {
    slug: "invasion-games-principles-of-attack-and-defence-through-ball-games",
    title:
      "Invasion games: principles of attack and defence through ball games",
    year: "3",
    order: 2,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.feelEngagementAndEnjoyment,
      threads.moveApplicationOfTacticsStrategiesAndCompositionalIdeas,
    ],
    lessons: [
      ["passing-and-receiving-skills", "Passing and receiving skills"],
      ["passing-and-creating-space", "Passing and creating space"],
      [
        "passing-and-moving-to-create-space",
        "Passing and moving to create space",
      ],
      ["scoring", "Scoring"],
      [
        "defending-and-the-concept-of-marking",
        "Defending and the concept of marking",
      ],
      [
        "attacking-and-defending-in-small-sided-games",
        "Attacking and defending in small sided games",
      ],
    ],
  },
  {
    slug: "dance-my-word-links-to-language",
    title: "Dance: my word links to language",
    year: "3",
    order: 3,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.feelPersonalAndEmotional,
      threads.moveApplicationOfTacticsStrategiesAndCompositionalIdeas,
    ],
    lessons: [
      [
        "actions-upper-and-lowercase-letter-shapes",
        "Actions: upper and lowercase letter shapes",
      ],
      [
        "commas-and-full-stops-pauses-and-stillness",
        "Commas and full stops: pauses and stillness",
      ],
      [
        "a-combination-of-actions-writing-short-sentences",
        "A combination of actions: writing short sentences",
      ],
      [
        "curving-linear-and-irregular-pathways-letters",
        "Curving, linear and irregular pathways: letters",
      ],
      ["directions-and-levels-movement", "Directions and levels: movement"],
      ["location-and-level-paragraphs", "Location and level: paragraphs"],
      ["force-exclamation-marks", "Force: exclamation marks"],
      ["dynamics-fronted-adverbial", "Dynamics: fronted adverbial"],
      [
        "dynamics-exclamation-marks-and-fronted-adverbials",
        "Dynamics: exclamation marks and fronted adverbials",
      ],
      [
        "formations-and-contrast-prepositions",
        "Formations and contrast: prepositions",
      ],
      ["question-and-answer-dialogue", "Question and answer: dialogue"],
      [
        "formations-contrast-and-question-and-answer-performing",
        "Formations, contrast and question and answer: performing",
      ],
    ],
  },
  {
    slug: "invasion-games-principles-of-attack-and-defence-in-netball",
    title: "Invasion games: principles of attack and defence in netball",
    year: "3",
    order: 5,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.moveMovementCompetence,
      threads.thinkKnowledgeOfRulesTacticsStrategiesAndCompositionalIdeas,
    ],
    lessons: [
      ["passing-and-receiving-in-games", "Passing and receiving in games"],
      [
        "passing-and-moving-creating-space",
        "Passing and moving: creating space",
      ],
      ["passing-moving-and-scoring", "Passing, moving and scoring"],
      ["footwork", "Footwork"],
      [
        "defending-and-the-concept-of-marking-a-player",
        "Defending and the concept of marking a player",
      ],
      [
        "attacking-and-defending-in-small-sided-netball-games",
        "Attacking and defending in small sided netball games",
      ],
    ],
  },
  {
    slug: "net-and-wall-games-tactics-and-strategies-to-overcome-an-opponent",
    title: "Net and wall games: tactics and strategies to overcome an opponent",
    year: "3",
    order: 6,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.feelPersonalAndEmotional,
      threads.moveApplicationOfTacticsStrategiesAndCompositionalIdeas,
    ],
    lessons: [
      ["throwing-with-accuracy", "Throwing with accuracy"],
      [
        "throwing-with-accuracy-towards-space",
        "Throwing with accuracy towards space",
      ],
      ["outwitting-an-opponent", "Outwitting an opponent"],
      ["creating-space-to-win-a-point", "Creating space to win a point"],
      ["how-to-win-a-game", "How to win a game"],
      ["introduction-to-rackets", "Introduction to Rackets"],
    ],
  },
  {
    slug: "gymnastics-movements-balances-and-sequence-composition",
    title: "Gymnastics: movements, balances and sequence composition",
    year: "3",
    order: 7,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.movePerformanceAndCompetition,
      threads.thinkEvaluationAnalysisAndReflection,
    ],
    lessons: [
      [
        "balances-individually-and-in-pairs",
        "Balances individually and in pairs",
      ],
      [
        "application-of-learning-onto-apparatus",
        "Application of learning onto apparatus",
      ],
      ["sequence-ideas", "Sequence ideas"],
      [
        "sequence-formation-combining-individual-and-pair-balances",
        "Sequence formation combining individual and pair balances",
      ],
      ["changes-in-level", "Changes in level"],
      [
        "changes-in-level-on-the-apparatus",
        "Changes in level on the apparatus",
      ],
      ["changes-in-direction", "Changes in direction"],
      [
        "changes-in-direction-on-apparatus",
        "Changes in direction on apparatus",
      ],
      [
        "combine-balances-and-movements-to-finalise-sequences-in-pairs",
        "Combine balances and movements to finalise sequences in pairs",
      ],
      [
        "changes-in-level-and-direction-to-create-sequences-in-groups-using-apparatus",
        "Changes in level and direction to create sequences in groups using apparatus",
      ],
      [
        "sequence-completion-and-peer-to-peer-review",
        "Sequence completion and peer to peer review",
      ],
      [
        "sequence-completion-and-performance-to-peers",
        "Sequence completion and performance to peers",
      ],
    ],
  },
  {
    slug: "health-and-wellbeing-mindfulness-and-meditative-balances",
    title: "Health and wellbeing: mindfulness and meditative balances",
    year: "3",
    order: 8,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.feelPersonalAndEmotional,
      threads.movePhysicalFitness,
      threads.thinkKnowledgeOfHealthyActiveLiving,
    ],
    lessons: [
      ["relaxation-techniques", "Relaxation techniques"],
      [
        "using-relaxation-techniques-effectively",
        "Using relaxation techniques effectively",
      ],
      ["performing-meditative-balances", "Performing meditative balances"],
      [
        "performing-meditative-balances-in-pairs",
        "Performing meditative balances in pairs",
      ],
      [
        "using-props-to-balance-in-meditative-balances",
        "Using props to balance in meditative balances",
      ],
      [
        "balancing-skills-in-pairs-using-an-imaginary-prop",
        "Balancing skills in pairs using an imaginary prop",
      ],
    ],
  },
  {
    slug: "athletics-athletic-challenges",
    title: "Athletics: athletic challenges",
    year: "3",
    order: 9,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.movePerformanceAndCompetition,
      threads.thinkEvaluationAnalysisAndReflection,
    ],
    lessons: [
      ["running-for-speed-sprinting", "Running for speed: sprinting"],
      ["sprinting-explore-acceleration", "Sprinting: explore acceleration"],
      ["relay", "Relay"],
      ["running-for-speed-in-a-team", "Running for speed in a team"],
      ["throwing-accuracy-vs-distance", "Throwing: accuracy vs distance"],
      [
        "jumping-for-distance-standing-long-jump",
        "Jumping for distance: standing long jump",
      ],
    ],
  },
  {
    slug: "striking-and-fielding-games-fielding-vs-batting",
    title: "Striking and fielding games: fielding vs batting",
    year: "3",
    order: 10,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.feelEngagementAndEnjoyment,
      threads.moveMovementCompetence,
    ],
    lessons: [
      ["striking-and-fielding-games", "Striking and fielding games"],
      ["throwing-underarm-with-accuracy", "Throwing underarm with accuracy"],
      ["throwing-overarm", "Throwing overarm"],
      [
        "throwing-overarm-and-underarm-in-striking-and-fielding-games",
        "Throwing overarm and underarm in striking and fielding games",
      ],
      ["striking-focus-on-the-batter", "Striking: focus on the batter"],
      [
        "game-play-apply-batting-and-fielding-skills-in-competition",
        "Game play: apply batting and fielding skills in competition",
      ],
    ],
  },
  {
    slug: "home-learning-moving-well",
    title: "Remote learning: moving well",
    year: "3",
    order: 11,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [],
    lessons: [
      [
        "moving-well-can-you-challenge-your-personal-best-through-strength-activities",
        "Moving well: can you challenge your personal best through strength activities?",
      ],
      [
        "moving-well-can-you-challenge-your-personal-best-through-aerobic-activities",
        "Moving well: can you challenge your personal best through aerobic activities?",
      ],
      [
        "moving-well-can-you-challenge-your-personal-best-using-flexibility-activities",
        "Moving well: can you challenge your personal best using flexibility activities?",
      ],
      [
        "moving-well-can-you-balance-on-a-range-of-body-parts-and-link-them-together",
        "Moving well: can you balance on a range of body parts and link them together?",
      ],
      [
        "moving-well-can-you-jump-for-distance-using-the-correct-technique",
        "Moving well: can you jump for distance using the correct technique?",
      ],
      [
        "i-can-apply-the-correct-technique-for-a-range-of-actions-in-a-movement-circuit",
        "I can apply the correct technique for a range of actions in a movement circuit.",
      ],
    ],
  },
  {
    slug: "home-learning-target-games",
    title: "Remote learning: target games",
    year: "3",
    order: 12,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [],
    lessons: [
      [
        "accuracy-can-you-outwit-an-opponent-using-accurate-throwing-to-win-points",
        "Accuracy: can you outwit an opponent using accurate throwing to win points?",
      ],
      [
        "accuracy-can-you-think-tactically-using-accuracy-skills-to-beat-an-opponent",
        "Accuracy: can you think tactically, using accuracy skills to beat an opponent?",
      ],
      [
        "accuracy-can-you-complete-different-golf-challenges-applying-accurate-rolling",
        "Accuracy: can you complete different golf challenges applying accurate rolling?",
      ],
      [
        "accuracy-can-you-compete-against-an-opponent-using-accuracy-in-boccia",
        "Accuracy: can you compete against an opponent, using accuracy in Boccia?",
      ],
      [
        "accuracy-can-you-outwit-an-opponent-by-aiming-for-space-to-score-points",
        "Accuracy: can you outwit an opponent by aiming for space to score points?",
      ],
      [
        "accuracy-can-you-demonstrate-accurate-throwing-skills-and-send-a-ball-to-space",
        "Accuracy: can you demonstrate accurate throwing skills and send a ball to space?",
      ],
    ],
  },
  {
    slug: "home-learning-dance",
    title: "Remote learning: dance",
    year: "3",
    order: 13,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [],
    lessons: [
      [
        "dance-can-you-move-in-time-to-the-beat-and-link-your-actions-together",
        "Dance: can you move in time to the beat and link your actions together?",
      ],
      [
        "dance-can-you-create-a-sequence-of-actions-and-mirror-a-partner",
        "Dance: can you create a sequence of actions and mirror a partner?",
      ],
      [
        "dance-can-you-perform-a-sequence-of-actions-in-canon-and-unison",
        "Dance: can you perform a sequence of actions in canon and unison?",
      ],
    ],
  },
  {
    slug: "home-learning-outdoor-adventurous-activities",
    title: "Remote learning: outdoor adventurous activities",
    year: "3",
    order: 14,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [],
    lessons: [
      [
        "problem-solving-can-you-create-effective-strategies-to-cross-the-river",
        "Problem solving: can you create effective strategies to cross the river?",
      ],
      [
        "problem-solving-can-you-complete-an-obstacle-course-and-solve-problems",
        "Problem solving: can you complete an obstacle course and solve problems?",
      ],
      [
        "problem-solving-can-you-build-a-den-as-a-base-and-complete-a-scavenger-hunt",
        "Problem solving: can you build a den as a base and complete a scavenger hunt?",
      ],
    ],
  },
  {
    slug: "outdoor-adventurous-activities-solving-problems",
    title: "Outdoor adventurous activities: solving problems",
    year: "4",
    order: 1,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.connectTeamworkAndLeadership,
      threads.moveApplicationOfTacticsStrategiesAndCompositionalIdeas,
    ],
    lessons: [
      [
        "solving-problems-by-cooperating-in-pairs",
        "Solving problems by cooperating in pairs",
      ],
      [
        "solving-problems-with-communication-and-trust",
        "Solving problems with communication and trust",
      ],
      [
        "solving-problems-using-leadership-and-motivation",
        "Solving problems using leadership and motivation",
      ],
      ["solving-problems-with-a-team", "Solving problems with a team"],
      [
        "solving-problems-by-working-together-to-score-points",
        "Solving problems by working together to score points",
      ],
      [
        "solving-problems-with-good-teamwork-in-a-challenge",
        "Solving problems with good teamwork in a challenge",
      ],
    ],
  },
  {
    slug: "invasion-games-maintaining-possession-and-stopping-an-attack-in-ball-games",
    title:
      "Invasion games:  maintaining possession and stopping an attack in ball games",
    year: "4",
    order: 2,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.connectTeamworkAndLeadership,
      threads.moveApplicationOfTacticsStrategiesAndCompositionalIdeas,
    ],
    lessons: [
      ["combine-passing-and-receiving", "Combine passing and receiving"],
      [
        "passing-receiving-and-creating-space-in-games",
        "Passing, receiving and creating space in games",
      ],
      [
        "combine-passing-and-moving-to-create-shooting-opportunities",
        "Combine passing and moving to create shooting opportunities",
      ],
      [
        "combine-passing-moving-and-shooting",
        "Combine passing, moving and shooting",
      ],
      ["defending-to-stop-an-attack", "Defending to stop an attack"],
      [
        "game-application-of-attack-and-defence",
        "Game application of attack and defence",
      ],
    ],
  },
  {
    slug: "dance-traditional-dances-of-the-british-isles",
    title: "Dance: traditional dances of the British Isles",
    year: "4",
    order: 3,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.movePerformanceAndCompetition,
      threads.thinkEvaluationAnalysisAndReflection,
    ],
    lessons: [
      ["maypole-dancing-england", "Maypole dancing: England"],
      ["clog-dancing-england", "Clog dancing: England"],
      ["barn-dancing-england", "Barn dancing: England"],
      ["sword-dancing-scotland", "Sword dancing: Scotland"],
      ["gay-gordons-scotland", "Gay Gordons: Scotland"],
      ["strathspey-scotland", "Strathspey: Scotland"],
      ["irish-dancing-ireland", "Irish Dancing: Ireland"],
      ["musical-structure-ireland", "Musical structure: Ireland"],
      ["emphasis-in-dance-ireland", "Emphasis in dance: Ireland"],
      ["changing-formations-wales", "Changing formations: Wales"],
      ["using-props-in-dance-wales", "Using props in dance: Wales"],
      ["contrasting-dance-wales", "Contrasting dance: Wales"],
    ],
  },
  {
    slug: "invasion-games-maintaining-possession-and-stopping-an-attack-through-basketball",
    title:
      "Invasion games: maintaining possession and stopping an attack through basketball",
    year: "4",
    order: 5,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.moveMovementCompetence,
      threads.thinkKnowledgeOfRulesTacticsStrategiesAndCompositionalIdeas,
    ],
    lessons: [
      ["dribbling-hand", "Dribbling (hand)"],
      [
        "passing-receiving-and-creating-space",
        "Passing, receiving and creating space",
      ],
      [
        "combine-passing-and-dribbling-to-create-space",
        "Combine passing and dribbling to create space",
      ],
      [
        "shooting-and-how-to-create-shooting-opportunities",
        "Shooting and how to create shooting opportunities",
      ],
      [
        "defending-to-stop-the-oppositions-attack",
        "Defending to stop the opposition's attack",
      ],
      [
        "game-application-of-attacking-and-defending",
        "Game application of attacking and defending",
      ],
    ],
  },
  {
    slug: "net-and-wall-games-tactics-to-overcome-an-opponent-through-pickleball",
    title:
      "Net and wall games: tactics to overcome an opponent through pickleball",
    year: "4",
    order: 6,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.feelEngagementAndEnjoyment,
      threads.moveMovementCompetence,
    ],
    lessons: [
      [
        "forehand-underarm-shots-using-paddles",
        "Forehand (underarm shots) using paddles",
      ],
      [
        "develop-forehand-underarm-shots-using-paddles",
        "Develop forehand (underarm shots) using paddles",
      ],
      [
        "creating-space-to-win-a-point-using-a-paddle",
        "Creating space to win a point using a paddle",
      ],
      ["backhand", "Backhand"],
      ["the-forehand-and-backhand", "The forehand and backhand"],
      [
        "the-forehand-and-backhand-in-game-situations",
        "The forehand and backhand in game situations",
      ],
    ],
  },
  {
    slug: "gymnastics-symmetry-and-asymmetry",
    title: "Gymnastics: symmetry and asymmetry",
    year: "4",
    order: 7,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.movePerformanceAndCompetition,
      threads.thinkDecisionMakingProblemSolvingAndCreativeThinking,
    ],
    lessons: [
      ["symmetry", "Symmetry"],
      ["asymmetry", "Asymmetry"],
      [
        "symmetrical-and-asymmetrical-learning-on-apparatus",
        "Symmetrical and asymmetrical learning on apparatus",
      ],
      ["sequence-formation-in-pairs", "Sequence formation in pairs"],
      ["unison-in-sequences", "Unison in sequences"],
      ["canon-in-sequences", "Canon in sequences"],
      [
        "create-sequences-in-unison-on-apparatus-with-symmetrical-balances",
        "Create sequences in unison on apparatus with symmetrical balances",
      ],
      [
        "create-sequences-in-canon-on-apparatus-with-symmetrical-balances",
        "Create sequences in canon on apparatus with symmetrical balances",
      ],
      [
        "sequences-on-apparatus-in-pairs-using-symmetrical-and-asymmetrical-balances",
        "Sequences on apparatus in pairs using symmetrical and asymmetrical balances",
      ],
      [
        "sequence-work-in-groups-combining-concepts",
        "Sequence work in groups combining concepts",
      ],
      [
        "sequence-completion-and-peer-review",
        "Sequence completion and peer review",
      ],
      [
        "sequence-completion-and-performance",
        "Sequence completion and performance",
      ],
    ],
  },
  {
    slug: "health-and-wellbeing-mindfulness-meditative-balances-and-relaxation-techniques",
    title:
      "Health and wellbeing: mindfulness, meditative balances and relaxation techniques",
    year: "4",
    order: 8,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.movePhysicalFitness,
      threads.thinkKnowledgeOfHealthyActiveLiving,
    ],
    lessons: [
      [
        "interpret-music-to-create-expressive-movement",
        "Interpret music to create expressive movement",
      ],
      [
        "create-movement-sequences-to-express-emotions",
        "Create movement sequences to express emotions",
      ],
      [
        "use-mime-to-explore-positive-and-negative-emotions",
        "Use mime to explore positive and negative emotions",
      ],
      [
        "performing-meditative-balances-incorporating-mindfulness-techniques",
        "Performing meditative balances incorporating mindfulness techniques",
      ],
      [
        "combine-and-perform-mime-with-meditative-balances",
        "Combine and perform mime with meditative balances",
      ],
      [
        "use-mindfulness-techniques-to-help-manage-emotions",
        "Use mindfulness techniques to help manage emotions",
      ],
    ],
  },
  {
    slug: "athletics-athletic-challenges-developed",
    title: "Athletics: athletic challenges developed",
    year: "4",
    order: 9,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.feelPersonalAndEmotional,
      threads.movePerformanceAndCompetition,
    ],
    lessons: [
      ["sprinting-running-at-speed", "Sprinting: running at speed"],
      ["sprinting-stride-pattern", "Sprinting: stride pattern"],
      ["introduction-to-pacing", "Introduction to pacing"],
      [
        "use-tactics-when-running-for-distance",
        "Use tactics when running for distance",
      ],
      ["throwing-for-distance-javelin", "Throwing for distance: javelin"],
      [
        "jumping-for-distance-standing-triple-jump",
        "Jumping for distance: standing triple jump",
      ],
    ],
  },
  {
    slug: "striking-and-fielding-games-tactics-and-strategies-through-racing-rounders",
    title:
      "Striking and fielding games: tactics and strategies through racing rounders",
    year: "4",
    order: 10,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.moveApplicationOfTacticsStrategiesAndCompositionalIdeas,
      threads.thinkKnowledgeOfRulesTacticsStrategiesAndCompositionalIdeas,
    ],
    lessons: [
      ["the-concept-of-racing-rounders", "The concept of racing rounders"],
      ["fielding-bowling-and-backstop", "Fielding: bowling and backstop"],
      ["batting-technique", "Batting: technique"],
      ["batting-where-and-why", "Batting: where and why"],
      ["basic-fielding-tactics", "Basic fielding tactics"],
      [
        "game-play-apply-batting-and-fielding-skills-24602",
        "Game play: apply batting and fielding skills",
      ],
    ],
  },
  {
    slug: "outdoor-adventurous-activities-orienteering",
    title: "Outdoor adventurous activities: orienteering",
    year: "5",
    order: 1,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.connectTeamworkAndLeadership,
      threads.moveApplicationOfTacticsStrategiesAndCompositionalIdeas,
    ],
    lessons: [
      ["introduce-maps-working-together", "Introduce maps working together"],
      ["using-a-map-to-follow-a-route", "Using a map to follow a route"],
      [
        "orientating-a-map-to-locate-points",
        "Orientating a map to locate points",
      ],
      [
        "following-a-set-route-using-a-map",
        "Following a set route using a map",
      ],
      [
        "collaborate-effectively-to-complete-a-timed-course",
        "Collaborate effectively to complete a timed course",
      ],
      ["orienteering-competition", "Orienteering competition"],
    ],
  },
  {
    slug: "invasion-games-shooting-scoring-and-denying-space-in-ball-games",
    title: "Invasion games: shooting, scoring and denying space in ball games",
    year: "5",
    order: 2,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.moveApplicationOfTacticsStrategiesAndCompositionalIdeas,
      threads.thinkDecisionMakingProblemSolvingAndCreativeThinking,
    ],
    lessons: [
      ["dribbling-and-keeping-control", "Dribbling and keeping control"],
      [
        "dribbling-to-attack-and-create-space",
        "Dribbling to attack and  create space",
      ],
      [
        "dribbling-and-passing-to-maintain-possession-and-create-scoring-opportunities",
        "Dribbling and passing to maintain possession and create scoring opportunities",
      ],
      ["denying-space", "Denying space"],
      [
        "transition-from-defence-to-attack-with-a-defensive-focus",
        "Transition from defence to attack with a defensive focus",
      ],
      ["attack-vs-defence", "Attack vs defence"],
    ],
  },
  {
    slug: "invasion-games-shooting-scoring-and-denying-space-through-hockey",
    title: "Invasion games: shooting, scoring and denying space through hockey",
    year: "5",
    order: 3,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.moveMovementCompetence,
      threads.thinkKnowledgeOfRulesTacticsStrategiesAndCompositionalIdeas,
    ],
    lessons: [
      ["dribbling-and-control", "Dribbling and control"],
      ["accurately-passing-and-receiving", "Accurately passing and receiving"],
      [
        "dribbling-and-passing-to-maintain-possession-to-create-scoring-opportunities",
        "Dribbling and passing to maintain possession to create scoring opportunities",
      ],
      ["denying-space-and-defending", "Denying space and defending"],
      ["shooting-in-hockey", "Shooting in Hockey"],
      ["attack-v-defence", "Attack v defence"],
    ],
  },
  {
    slug: "net-and-wall-games-tactics-to-overcome-an-opponent-through-tennis",
    title: "Net and wall games: tactics to overcome an opponent through tennis",
    year: "5",
    order: 4,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.feelEngagementAndEnjoyment,
      threads.moveMovementCompetence,
    ],
    lessons: [
      [
        "forehand-underarm-shots-using-rackets",
        "Forehand (underarm shots) using rackets",
      ],
      [
        "develop-forehand-underarm-shots-using-rackets",
        "Develop forehand (underarm shots) using rackets",
      ],
      [
        "introduce-backhand-shots-with-a-racket",
        "Introduce backhand shots with a racket",
      ],
      ["volley", "Volley"],
      [
        "controlling-the-game-from-the-serve",
        "Controlling the game from the serve",
      ],
      [
        "game-application-through-competition",
        "Game application through competition",
      ],
    ],
  },
  {
    slug: "striking-and-fielding-games-striking-and-fielding-skills-through-cricket",
    title:
      "Striking and fielding games: striking and fielding skills through cricket",
    year: "5",
    order: 5,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.moveMovementCompetence,
      threads.thinkKnowledgeOfRulesTacticsStrategiesAndCompositionalIdeas,
    ],
    lessons: [
      ["the-concept-of-cricket", "The concept of cricket"],
      ["bowling", "Bowling"],
      ["stopping-and-returning-the-ball", "Stopping and returning the ball"],
      [
        "striking-the-ball-at-different-angles-and-speeds",
        "Striking the ball at different angles and speeds",
      ],
      [
        "create-and-apply-tactics-introduce-umpiring-and-scoring",
        "Create and apply tactics, introduce umpiring and scoring",
      ],
      ["game-play-game-scenarios", "Game play: game scenarios"],
    ],
  },
  {
    slug: "gymnastics-counter-balance-and-counter-tension",
    title: "Gymnastics: counter balance and counter tension",
    year: "5",
    order: 6,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.moveApplicationOfTacticsStrategiesAndCompositionalIdeas,
      threads.thinkEvaluationAnalysisAndReflection,
    ],
    lessons: [
      ["counter-balance", "Counter balance"],
      ["counter-balance-on-apparatus", "Counter balance on apparatus"],
      [
        "sequences-to-include-counter-balance-on-apparatus",
        "Sequences to include counter balance on apparatus",
      ],
      ["counter-tension", "Counter tension"],
      [
        "sequences-to-include-counter-balance-and-counter-tension-on-apparatus",
        "Sequences to include counter balance and counter tension on apparatus",
      ],
      [
        "performance-and-giving-feedback-to-others",
        "Performance and giving feedback to others",
      ],
    ],
  },
  {
    slug: "gymnastics-flight",
    title: "Gymnastics: flight",
    year: "5",
    order: 7,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.feelPersonalAndEmotional,
      threads.movePerformanceAndCompetition,
    ],
    lessons: [
      ["flight", "Flight"],
      ["jumping-and-turning", "Jumping and turning"],
      [
        "utilising-apparatus-to-create-moments-of-flight",
        "Utilising apparatus to create moments of flight",
      ],
      [
        "jumping-on-apparatus-canon-and-unison",
        "Jumping on apparatus: canon and unison",
      ],
      [
        "group-jumping-sequences-turning-canon-unison-levels-and-direction",
        "Group jumping sequences; turning, canon, unison, levels and direction",
      ],
      ["performance-and-self-reflection", "Performance and self-reflection"],
    ],
  },
  {
    slug: "dance-your-tag-everyday-art",
    title: "Dance: your tag, everyday art",
    year: "5",
    order: 8,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.connectCulturalAndEthicalAwareness,
      threads.movePerformanceAndCompetition,
    ],
    lessons: [
      ["my-tag-your-tag", "My tag, your tag"],
      ["influences-hip-hop", "Influences: Hip Hop"],
      [
        "making-your-mark-applying-a-style",
        "Making your mark: applying a style",
      ],
      ["everyday-heroes", "Everyday heroes"],
      ["multimedia", "Multimedia"],
      ["breaking-the-code", "Breaking the code"],
      ["stencilling", "Stencilling"],
      ["social-comment", "Social comment"],
      ["visual-metaphors", "Visual metaphors"],
      [
        "developing-motifs-using-question-and-answer",
        "Developing motifs using question and answer",
      ],
      [
        "applying-a-range-of-motifs-and-structuring-a-dance",
        "Applying a range of motifs and structuring a dance",
      ],
      [
        "refining-rehearsing-and-performing-a-dance-using-a-combination-of-relationships",
        "Refining, rehearsing and performing a dance using a combination of relationships",
      ],
    ],
  },
  {
    slug: "health-and-wellbeing-stamina-strength-and-flexibility",
    title: "Health and wellbeing: stamina, strength and flexibility",
    year: "5",
    order: 10,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.movePhysicalFitness,
      threads.thinkKnowledgeOfHealthyActiveLiving,
    ],
    lessons: [
      ["fitness", "Fitness"],
      ["the-cardiovascular-system", "The cardiovascular system"],
      ["cardiovascular-fitness", "Cardiovascular fitness"],
      ["strength", "Strength"],
      ["flexibility", "Flexibility"],
      ["my-personal-best", "My personal best"],
    ],
  },
  {
    slug: "athletics-enhanced-athletic-challenges",
    title: "Athletics: enhanced athletic challenges",
    year: "5",
    order: 11,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.feelPersonalAndEmotional,
      threads.movePerformanceAndCompetition,
    ],
    lessons: [
      ["finishing-a-race", "Finishing a race"],
      [
        "evaluating-sprinting-personal-bests",
        "Evaluating sprinting: personal bests",
      ],
      [
        "evaluating-triple-jump-personal-bests",
        "Evaluating triple jump: personal bests",
      ],
      ["relay-changeovers", "Relay changeovers"],
      ["shot-put", "Shot put"],
      ["the-hurdles", "The hurdles"],
    ],
  },
  {
    slug: "outdoor-adventurous-activities-leadership",
    title: "Outdoor adventurous activities: leadership",
    year: "6",
    order: 1,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.connectTeamworkAndLeadership,
      threads.moveApplicationOfTacticsStrategiesAndCompositionalIdeas,
    ],
    lessons: [
      ["effective-leaders", "Effective leaders"],
      ["communicating-as-a-leader", "Communicating as a leader"],
      [
        "introduce-the-step-principle-focusing-on-space",
        "Introduce the STEP principle focusing on space",
      ],
      ["focusing-on-the-task", "Focusing on the task"],
      ["organising-people", "Organising people"],
      ["using-equipment-to-adapt-a-task", "Using equipment to adapt a task"],
    ],
  },
  {
    slug: "invasion-games-scenarios-tactics-and-power-play-in-ball-games",
    title: "Invasion games: scenarios, tactics and power play in ball games",
    year: "6",
    order: 2,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.moveApplicationOfTacticsStrategiesAndCompositionalIdeas,
      threads.thinkDecisionMakingProblemSolvingAndCreativeThinking,
    ],
    lessons: [
      ["possession-scenarios", "Possession scenarios"],
      ["defensive-scenarios", "Defensive scenarios"],
      ["attacking-tactics-in-games", "Attacking tactics in games"],
      ["defensive-tactics-in-games", "Defensive tactics in games"],
      [
        "application-of-powers-into-game-play-to-challenge-tactical-thinking",
        "Application of 'powers' into game play to challenge tactical thinking",
      ],
      [
        "game-application-through-competitions",
        "Game application through competitions",
      ],
    ],
  },
  {
    slug: "invasion-games-scenarios-tactics-and-power-play-through-tag-rugby",
    title:
      "Invasion games: scenarios, tactics and power play through tag rugby",
    year: "6",
    order: 3,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.moveMovementCompetence,
      threads.thinkKnowledgeOfRulesTacticsStrategiesAndCompositionalIdeas,
    ],
    lessons: [
      [
        "passing-and-moving-to-create-attacking-opportunities",
        "Passing and moving to create attacking opportunities",
      ],
      ["defending-as-a-team", "Defending as a team"],
      [
        "create-and-apply-defensive-tactics",
        "Create and apply defensive tactics",
      ],
      [
        "create-understand-and-apply-attacking-tactics-in-game-situations",
        "Create, understand and apply attacking tactics in game situations",
      ],
      [
        "application-of-powers-into-game-play-to-challenge-tactical-awareness",
        "Application of 'powers' into game play to challenge tactical awareness",
      ],
      [
        "consolidate-attacking-and-defending-in-mini-games",
        "Consolidate attacking and defending in mini games",
      ],
    ],
  },
  {
    slug: "net-and-wall-games-tactics-to-overcome-an-opponent-through-badminton",
    title:
      "Net and wall games: tactics to overcome an opponent through badminton",
    year: "6",
    order: 4,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.moveMovementCompetence,
      threads.thinkEvaluationAnalysisAndReflection,
    ],
    lessons: [
      ["badminton-outwitting-an-opponent", "Badminton: outwitting an opponent"],
      ["the-forehand", "The forehand"],
      ["the-backhand", "The backhand"],
      [
        "applying-the-forehand-and-backhand-creating-space-to-win-a-point",
        "Applying the forehand and backhand: creating space to win a point",
      ],
      [
        "controlling-the-game-from-the-serve-in-badminton",
        "Controlling the game from the serve in badminton",
      ],
      [
        "game-application-consolidate-outwitting-an-opponent",
        "Game application: consolidate outwitting an opponent",
      ],
    ],
  },
  {
    slug: "striking-and-fielding-games-striking-and-fielding-tactics-through-rounders",
    title:
      "Striking and fielding games: striking and fielding tactics through rounders",
    year: "6",
    order: 5,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.moveApplicationOfTacticsStrategiesAndCompositionalIdeas,
      threads.thinkKnowledgeOfRulesTacticsStrategiesAndCompositionalIdeas,
    ],
    lessons: [
      ["rounders", "Rounders"],
      ["fielding-tactics", "Fielding tactics"],
      [
        "game-understanding-focused-on-if-the-batter-misses-or-hits-the-ball-backwards",
        "Game understanding focused on if the batter misses or hits the ball backwards",
      ],
      ["batting-tactics", "Batting tactics"],
      ["game-play-with-tactics", "Game play with tactics"],
      ["game-play-batting-and-fielding", "Game play: batting and fielding"],
    ],
  },
  {
    slug: "gymnastics-matching-and-mirroring",
    title: "Gymnastics: matching and mirroring",
    year: "6",
    order: 6,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    planned_number_of_lessons: 12,
    threads: [
      threads.moveApplicationOfTacticsStrategiesAndCompositionalIdeas,
      threads.thinkEvaluationAnalysisAndReflection,
    ],
    lessons: [
      ["matching", "Matching"],
      ["matching-on-apparatus", "Matching on apparatus"],
      ["mirroring", "Mirroring"],
      ["mirroring-on-apparatus", "Mirroring on apparatus"],
      ["matching-and-mirroring-sequences", "Matching and mirroring sequences"],
      [
        "matching-and-mirroring-sequences-group-performance",
        "Matching and mirroring sequences: group performance",
      ],
    ],
  },
  {
    slug: "dance-the-power-of-unity",
    title: "Dance: the power of unity",
    year: "6",
    order: 7,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.connectCulturalAndEthicalAwareness,
      threads.movePerformanceAndCompetition,
    ],
    lessons: [
      ["actions-the-domino-effect", "Actions: the domino effect"],
      ["actions-newtons-cradle", "Actions: Newton's Cradle"],
      ["actions-unity-and-cohesion", "Actions: unity and cohesion"],
      ["space-levels", "Space: levels"],
      ["space-proximity", "Space: proximity"],
      ["space-formations", "Space: formations"],
      ["dynamics-force", "Dynamics: force"],
      ["dynamics-speed", "Dynamics: speed"],
      ["dynamics-force-and-speed", "Dynamics: force and speed"],
      ["contact-work-counter-balances", "Contact work: counter balances"],
      ["contact-work-supports", "Contact work: supports"],
      [
        "contact-work-counter-balances-and-supports",
        "Contact work: counter balances and supports",
      ],
    ],
  },
  {
    slug: "health-and-wellbeing-stamina-strength-and-flexibility-refined",
    title: "Health and wellbeing: stamina, strength and flexibility refined",
    year: "6",
    order: 8,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.movePhysicalFitness,
      threads.thinkKnowledgeOfHealthyActiveLiving,
    ],
    lessons: [
      ["being-active-fit-and-healthy", "Being active, fit and healthy"],
      [
        "improve-my-cardiovascular-fitness",
        "Improve my cardiovascular fitness",
      ],
      ["improve-my-flexibility", "Improve my flexibility"],
      ["improve-my-strength", "Improve my strength"],
      [
        "staying-active-fit-and-healthy-with-others",
        "Staying active, fit and healthy with others",
      ],
      ["achieve-a-personal-best", "Achieve a personal best"],
    ],
  },
  {
    slug: "athletics-athletic-challenges-refined",
    title: "Athletics: athletic challenges refined",
    year: "6",
    order: 9,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [
      threads.feelEngagementAndEnjoyment,
      threads.movePerformanceAndCompetition,
    ],
    lessons: [
      ["running-for-speed-competition", "Running for speed competition"],
      ["running-for-distance-competition", "Running for distance competition"],
      ["throwing-competition", "Throwing competition"],
      ["jumping-competition", "Jumping competition"],
      ["individual-athletics-competition", "Individual athletics competition"],
      ["team-athletics-competition", "Team athletics competition"],
    ],
  },
  {
    slug: "parkour-developing-confidence-and-creative-movement",
    title: "Parkour: developing confidence and creative movement",
    year: "6",
    order: 11,
    keystage_slug: "ks2",
    features: {
      national_curriculum_content: true,
    },
    actions: {
      display_PE_title: true,
    },
    threads: [],
    lessons: [
      [
        "travelling-over-equipment-vaulting",
        "Travelling over equipment: vaulting",
      ],
      [
        "controlling-the-body-jumps-and-landings",
        "Controlling the body: jumps and landings",
      ],
      [
        "controlling-the-body-balance-and-control",
        "Controlling the body: balance and control",
      ],
      ["performing-spinning-movements", "Performing spinning movements"],
      [
        "advanced-movements-tic-tacs-and-wall-runs",
        "Advanced movements: tic tacs and wall runs",
      ],
      [
        "combining-movement-and-control-putting-it-all-together",
        "Combining movement and control: putting it all together",
      ],
    ],
  },
  {
    slug: "swimming-pre-swimming-familiarisation-activation-and-water-safety",
    title:
      "Swimming: pre-swimming familiarisation, activation and water safety",
    year: "3",
    order: 4,
    keystage_slug: "ks2",
    features: {
      pe_swimming: true,
      national_curriculum_content: true,
    },
    actions: {
      exclusions: ["pupil"],
      group_units_as: "Swimming and water safety",
      display_PE_title: true,
      programme_field_overrides: {
        year: "All",
        year_slug: "all-years",
        year_description: "All years",
      },
    },
    threads: [
      threads.movePhysicalFitness,
      threads.thinkKnowledgeOfHealthyActiveLiving,
    ],
    lessons: [
      ["getting-ready-to-swim", "Getting ready to swim"],
      [
        "entry-and-exits-regaining-feet-balance-and-movement",
        "Entry and exits, regaining feet, balance and movement",
      ],
      [
        "floating-kicking-front-paddle-arm-action",
        "Floating, kicking, front paddle arm action",
      ],
      ["aquatic-breathing-rotations", "Aquatic breathing, rotations"],
      [
        "water-safety-code-and-beach-flags",
        "Water safety code and beach flags",
      ],
      [
        "retaining-heat-heat-escape-lessening-position-and-huddle-position",
        "Retaining heat: heat escape lessening position and huddle position",
      ],
    ],
  },
  {
    slug: "swimming-an-introduction-to-core-aquatic-skills-and-survival-swimming",
    title:
      "Swimming: an introduction to core aquatic skills and survival swimming",
    year: "4",
    order: 4,
    keystage_slug: "ks2",
    features: {
      pe_swimming: true,
      national_curriculum_content: true,
    },
    actions: {
      exclusions: ["pupil"],
      group_units_as: "Swimming and water safety",
      display_PE_title: true,
      programme_field_overrides: {
        year: "All",
        year_slug: "all-years",
        year_description: "All years",
      },
    },
    threads: [
      threads.movePhysicalFitness,
      threads.thinkKnowledgeOfHealthyActiveLiving,
    ],
    lessons: [
      [
        "entry-and-exits-travel-buoyancy-and-balance",
        "Entry and exits, travel, buoyancy and balance",
      ],
      ["push-and-glides-streamlining", "Push and glides, streamlining"],
      ["front-paddle-and-floating", "Front paddle and floating"],
      ["back-paddle-and-floating", "Back paddle and floating"],
      [
        "rotations-whilst-floating-and-travelling-with-coordination",
        "Rotations whilst floating and travelling with coordination",
      ],
      [
        "aquatic-breathing-health-and-fitness",
        "Aquatic breathing, health and fitness",
      ],
    ],
  },
  {
    slug: "swimming-strokes-distance-and-safe-self-rescue",
    title: "Swimming: strokes, distance and safe self rescue",
    year: "5",
    order: 9,
    keystage_slug: "ks2",
    features: {
      pe_swimming: true,
      national_curriculum_content: true,
    },
    actions: {
      exclusions: ["pupil"],
      group_units_as: "Swimming and water safety",
      display_PE_title: true,
      programme_field_overrides: {
        year: "All",
        year_slug: "all-years",
        year_description: "All years",
      },
    },
    threads: [threads.feelPersonalAndEmotional, threads.moveMovementCompetence],
    lessons: [
      [
        "range-of-skills-alternating-strokes-front-crawl-and-backstroke-floating",
        "Range of skills, alternating strokes front crawl and backstroke, floating",
      ],
      [
        "range-of-strokes-treading-water-and-signalling-for-help",
        "Range of strokes, treading water and signalling for help",
      ],
      [
        "25m-competently-confidently-and-proficiently-rotations-fall-in-entry",
        "25m competently, confidently and proficiently, rotations, fall in entry",
      ],
      [
        "the-appropriate-stroke-for-the-intended-purpose-including-survival-strokes",
        "The appropriate stroke for the intended purpose, including survival strokes",
      ],
      [
        "safe-self-rescue-circuit-swimming-using-different-survival-strokes",
        "Safe self-rescue circuit, swimming using different survival strokes",
      ],
      [
        "safe-self-rescue-and-selecting-appropriate-actions-during-emergencies",
        "Safe self-rescue and selecting appropriate actions during emergencies",
      ],
    ],
  },
  {
    slug: "swimming-water-polo-artistic-swimming-and-rookie-lifeguard",
    title: "Swimming: water polo, artistic swimming and rookie lifeguard",
    year: "6",
    order: 10,
    keystage_slug: "ks2",
    features: {
      pe_swimming: true,
      national_curriculum_content: true,
    },
    actions: {
      exclusions: ["pupil"],
      group_units_as: "Swimming and water safety",
      display_PE_title: true,
      programme_field_overrides: {
        year: "All",
        year_slug: "all-years",
        year_description: "All years",
      },
    },
    threads: [threads.feelPersonalAndEmotional, threads.moveMovementCompetence],
    lessons: [
      [
        "front-crawl-over-increasing-distance",
        "Front crawl over increasing distance",
      ],
      [
        "backstroke-over-increasing-distances-and-safe-entry-into-the-pool",
        "Backstroke over increasing distances and safe entry into the pool",
      ],
      [
        "breaststroke-increasing-distance-artistic-swimming-routines",
        "Breaststroke, increasing distance, artistic swimming routines",
      ],
      [
        "peer-assessment-competitive-swimming-advanced-safe-self-rescue-circuit",
        "Peer assessment, competitive swimming, advanced safe self-rescue circuit",
      ],
      ["swim-safe-outdoors", "Swim safe outdoors"],
      ["rookie-lifeguard", "Rookie lifeguard"],
    ],
  },
];

export const pePrimaryProps = createProgrammeProps({
  subjectSlug: "physical-education",
  subjectTitle: "Physical education",
  phaseSlug: "primary",
  unitDefaults: {
    pathway: null,
    pathway_slug: null,
    subjectcategories: [],
    cycle: "2",
    parent_programme_features: {
      cycle: 2,
      unit_description: true,
      prior_knowledge_requirements: true,
      subject_phase_parent_programme: true,
    },
  },
  units,
  subjectPhaseSanityData: {
    id: "e58c12bb-7312-43d0-948a-631f48bc7502",
    slug: "physical-education-primary",
    bodyCopy:
      "Our holistic PE curriculum helps pupils move confidently, think tactically and work together – supporting wellbeing and positive lifelong relationships with physical activity.",
    bullets: [
      "National curriculum aligned",
      "Sequenced, flexible, adaptable",
      "Wide range of activities",
      "Practical lesson demo videos",
    ],
  },
  overrides: {
    ks4Options: [
      {
        slug: "aqa",
        title: "AQA",
      },
      {
        slug: "core",
        title: "Core",
      },
      {
        slug: "edexcel",
        title: "Edexcel",
      },
      {
        slug: "ocr",
        title: "OCR",
      },
    ],
    fileSizes: [
      {
        downloadId: "curriculumPlan",
        size: 878390,
        tier: null,
        childSubject: null,
      },
      {
        downloadId: "nationalCurriculum",
        size: 33411,
        tier: null,
        childSubject: null,
      },
    ],
    implementationGuides: {
      curriculumQuality: null,
      whatsIncluded: null,
      assessment: {
        asset: {
          extension: "pdf",
          size: 1060680,
          url: "https://cdn.sanity.io/files/cuvjke51/production/9e2a3ad007cfd6357f445fb7f87076f4cd099af0.pdf",
        },
      },
      commonQuestions: {
        asset: {
          extension: "pdf",
          size: 906967,
          url: "https://cdn.sanity.io/files/cuvjke51/production/aed8e553051933d7265d28bc55eb56faed6492c3.pdf",
        },
      },
      equipmentList: null,
    },
    mvRefreshTime: 1797897608578,
  },
});
