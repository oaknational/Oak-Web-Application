import {
  createProgrammeProps,
  unitOption,
  type CompactUnit,
} from "../createProgrammeProps";

import { historyPrimaryCurriculumCMSInfo } from "./history-primary-explainer";

const threads = {
  empirePersecutionAndResistance: {
    title: "Empire, persecution and resistance",
    slug: "empire-persecution-and-resistance",
    order: 1,
  },
  warfareAndConflict: {
    title: "Warfare and conflict",
    slug: "warfare-and-conflict",
    order: 1,
  },
  invasionMigrationAndSettlement: {
    title: "Invasion, migration and settlement",
    slug: "invasion-migration-and-settlement",
    order: 2,
  },
  tradeIdeasAndCommunication: {
    title: "Trade, ideas and communication",
    slug: "trade-ideas-and-communication",
    order: 2,
  },
  powerGovernmentAndReligion: {
    title: "Power, government and religion",
    slug: "power-government-and-religion",
    order: 3,
  },
};

const units: CompactUnit[] = [
  {
    slug: "changes-within-living-memory-what-changed-during-elizabeth-iis-lifetime",
    title:
      "Changes within living memory: what changed during Elizabeth II's lifetime?",
    year: "1",
    order: 2,
    keystage_slug: "ks1",
    threads: [],
    lessons: [
      ["a-princess-in-wartime-britain", "A princess in wartime Britain"],
      [
        "the-princess-who-spoke-to-the-nation",
        "The princess who spoke to the nation",
      ],
      ["the-first-televised-coronation", "The first televised coronation"],
      ["the-queens-clothes-tell-a-story", "The queen’s clothes tell a story"],
      [
        "a-queen-of-four-nations-head-of-the-commonwealth",
        "A queen of four nations, head of the Commonwealth",
      ],
      [
        "saying-goodbye-and-remembering-a-reign",
        "Saying goodbye and remembering a reign",
      ],
    ],
  },
  {
    slug: "photographs-from-history-what-can-they-tell-us-about-britains-recent-past",
    title:
      "Photographs from history: what can they tell us about Britain's recent past?",
    year: "1",
    order: 3,
    keystage_slug: "ks1",
    threads: [threads.tradeIdeasAndCommunication],
    lessons: [
      ["the-invention-of-photography", "The invention of photography"],
      [
        "the-challenges-of-early-photography",
        "The challenges of early photography",
      ],
      [
        "a-family-portrait-from-140-years-ago",
        "A family portrait from 140 years ago",
      ],
      [
        "late-victorian-seaside-photographs",
        "Late Victorian seaside photographs",
      ],
      [
        "photographs-of-britain-in-the-1940s-and-50s",
        "Photographs of Britain in the 1940s and 50s",
      ],
      [
        "photographs-of-britain-in-the-1960s-and-70s",
        "Photographs of Britain in the 1960s and 70s",
      ],
    ],
  },
  {
    slug: "traditional-stories-what-do-they-tell-us-about-the-distant-past",
    title: "Traditional stories: what do they tell us about the distant past?",
    year: "1",
    order: 4,
    keystage_slug: "ks1",
    unit_options: [
      unitOption(
        {
          title: "England, Scotland and Wales",
          slug: "traditional-stories-what-do-they-tell-us-about-the-distant-past-1753",
          unitvariant_id: 1753,
          state: "published",
        },
        [
          [
            "scotland-england-and-robert-the-bruce",
            "Scotland, England and Robert the Bruce",
          ],
          [
            "robert-the-bruce-and-the-spider",
            "Robert the Bruce and the spider",
          ],
          ["aethelflaed-lady-of-mercia", "Aethelflaed, Lady of Mercia"],
          [
            "aethelflaed-and-the-bones-of-saint-oswald",
            "Aethelflaed and the bones of Saint Oswald",
          ],
          [
            "wales-england-and-owain-glyndwr",
            "Wales, England and Owain Glyndwr",
          ],
          ["owain-glyndwr-prince-of-wales", "Owain Glyndwr, Prince of Wales"],
        ],
      ),
      unitOption(
        {
          title: "England, Scotland, Wales and Ireland",
          slug: "traditional-stories-what-do-they-tell-us-about-the-distant-past-1757",
          unitvariant_id: 1757,
          state: "published",
        },
        [
          [
            "st-patrick-patron-saint-of-ireland",
            "St. Patrick, patron saint of Ireland",
          ],
          [
            "st-patrick-the-shamrock-and-the-snakes-of-ireland",
            "St Patrick, the shamrock and the snakes of Ireland",
          ],
          [
            "scotland-england-and-robert-the-bruce",
            "Scotland, England and Robert the Bruce",
          ],
          [
            "robert-the-bruce-and-the-spider",
            "Robert the Bruce and the spider",
          ],
          ["aethelflaed-lady-of-mercia", "Aethelflaed, Lady of Mercia"],
          [
            "aethelflaed-and-the-bones-of-saint-oswald",
            "Aethelflaed and the bones of Saint Oswald",
          ],
          [
            "wales-england-and-owain-glyndwr",
            "Wales, England and Owain Glyndwr",
          ],
          ["owain-glyndwr-prince-of-wales", "Owain Glyndwr, Prince of Wales"],
        ],
      ),
      unitOption(
        {
          title: "Ireland, Scotland and England",
          slug: "traditional-stories-what-do-they-tell-us-about-the-distant-past-1755",
          unitvariant_id: 1755,
          state: "published",
        },
        [
          [
            "st-patrick-patron-saint-of-ireland",
            "St. Patrick, patron saint of Ireland",
          ],
          [
            "st-patrick-the-shamrock-and-the-snakes-of-ireland",
            "St Patrick, the shamrock and the snakes of Ireland",
          ],
          [
            "scotland-england-and-robert-the-bruce",
            "Scotland, England and Robert the Bruce",
          ],
          [
            "robert-the-bruce-and-the-spider",
            "Robert the Bruce and the spider",
          ],
          ["aethelflaed-lady-of-mercia", "Aethelflaed, Lady of Mercia"],
          [
            "aethelflaed-and-the-bones-of-saint-oswald",
            "Aethelflaed and the bones of Saint Oswald",
          ],
        ],
      ),
      unitOption(
        {
          title: "Scotland, Wales and Ireland",
          slug: "traditional-stories-what-do-they-tell-us-about-the-distant-past-1754",
          unitvariant_id: 1754,
          state: "published",
        },
        [
          [
            "st-patrick-patron-saint-of-ireland",
            "St. Patrick, patron saint of Ireland",
          ],
          [
            "st-patrick-the-shamrock-and-the-snakes-of-ireland",
            "St Patrick, the shamrock and the snakes of Ireland",
          ],
          [
            "scotland-england-and-robert-the-bruce",
            "Scotland, England and Robert the Bruce",
          ],
          [
            "robert-the-bruce-and-the-spider",
            "Robert the Bruce and the spider",
          ],
          [
            "wales-england-and-owain-glyndwr",
            "Wales, England and Owain Glyndwr",
          ],
          ["owain-glyndwr-prince-of-wales", "Owain Glyndwr, Prince of Wales"],
        ],
      ),
      unitOption(
        {
          title: "Wales, England and Ireland",
          slug: "traditional-stories-what-do-they-tell-us-about-the-distant-past-1756",
          unitvariant_id: 1756,
          state: "published",
        },
        [
          [
            "st-patrick-patron-saint-of-ireland",
            "St. Patrick, patron saint of Ireland",
          ],
          [
            "st-patrick-the-shamrock-and-the-snakes-of-ireland",
            "St Patrick, the shamrock and the snakes of Ireland",
          ],
          ["aethelflaed-lady-of-mercia", "Aethelflaed, Lady of Mercia"],
          [
            "aethelflaed-and-the-bones-of-saint-oswald",
            "Aethelflaed and the bones of Saint Oswald",
          ],
          [
            "wales-england-and-owain-glyndwr",
            "Wales, England and Owain Glyndwr",
          ],
          ["owain-glyndwr-prince-of-wales", "Owain Glyndwr, Prince of Wales"],
        ],
      ),
    ],
    threads: [threads.powerGovernmentAndReligion],
    lessons: [
      [
        "st-patrick-patron-saint-of-ireland",
        "St. Patrick, patron saint of Ireland",
      ],
      [
        "st-patrick-the-shamrock-and-the-snakes-of-ireland",
        "St Patrick, the shamrock and the snakes of Ireland",
      ],
      [
        "scotland-england-and-robert-the-bruce",
        "Scotland, England and Robert the Bruce",
      ],
      ["robert-the-bruce-and-the-spider", "Robert the Bruce and the spider"],
      ["aethelflaed-lady-of-mercia", "Aethelflaed, Lady of Mercia"],
      [
        "aethelflaed-and-the-bones-of-saint-oswald",
        "Aethelflaed and the bones of Saint Oswald",
      ],
      ["wales-england-and-owain-glyndwr", "Wales, England and Owain Glyndwr"],
      ["owain-glyndwr-prince-of-wales", "Owain Glyndwr, Prince of Wales"],
    ],
  },
  {
    slug: "significant-explorers-how-has-seafaring-changed-over-time",
    title: "Significant explorers: How has seafaring changed over time?",
    year: "1",
    order: 5,
    keystage_slug: "ks1",
    unit_options: [
      unitOption(
        {
          title: "John Cabot and Brunel",
          slug: "significant-explorers-how-has-seafaring-changed-over-time-1702",
          unitvariant_id: 1702,
          state: "published",
        },
        [
          [
            "early-explorers-and-their-boats",
            "Early explorers and their boats",
          ],
          [
            "how-polynesian-explorers-travelled-and-navigated",
            "How Polynesian explorers travelled and navigated",
          ],
          [
            "seafaring-in-the-early-mediterranean-world",
            "Seafaring in the early Mediterranean world",
          ],
          [
            "the-vikings-and-their-longboats",
            "The Vikings and their longboats",
          ],
          [
            "viking-navigation-and-expansion",
            "Viking navigation and expansion",
          ],
          [
            "the-incredible-voyages-of-zheng-he",
            "The incredible voyages of Zheng He",
          ],
          [
            "chinese-innovation-in-seafaring",
            "Chinese innovation in seafaring",
          ],
          [
            "john-cabots-journeys-across-the-atlantic",
            "John Cabot's journeys across the Atlantic",
          ],
          ["seafaring-550-years-ago", "Seafaring 550 years ago"],
          [
            "brunels-race-to-cross-the-atlantic",
            "Brunel's race to cross the Atlantic",
          ],
          [
            "life-aboard-the-ss-great-britain",
            "Life aboard the SS Great Britain",
          ],
          ["from-sail-to-steam-power", "From sail to steam power"],
        ],
      ),
      unitOption(
        {
          title: "John Cabot and John Franklin",
          slug: "significant-explorers-how-has-seafaring-changed-over-time-1703",
          unitvariant_id: 1703,
          state: "published",
        },
        [
          [
            "early-explorers-and-their-boats",
            "Early explorers and their boats",
          ],
          [
            "how-polynesian-explorers-travelled-and-navigated",
            "How Polynesian explorers travelled and navigated",
          ],
          [
            "seafaring-in-the-early-mediterranean-world",
            "Seafaring in the early Mediterranean world",
          ],
          [
            "the-vikings-and-their-longboats",
            "The Vikings and their longboats",
          ],
          [
            "viking-navigation-and-expansion",
            "Viking navigation and expansion",
          ],
          [
            "the-incredible-voyages-of-zheng-he",
            "The incredible voyages of Zheng He",
          ],
          [
            "chinese-innovation-in-seafaring",
            "Chinese innovation in seafaring",
          ],
          [
            "john-cabots-journeys-across-the-atlantic",
            "John Cabot's journeys across the Atlantic",
          ],
          ["seafaring-550-years-ago", "Seafaring 550 years ago"],
          ["john-franklins-lost-expedition", "John Franklin's lost expedition"],
          ["seafaring-150-years-ago", "Seafaring 150 years ago"],
          ["from-sail-to-steam-power", "From sail to steam power"],
        ],
      ),
      unitOption(
        {
          title: "William Adams and Brunel",
          slug: "significant-explorers-how-has-seafaring-changed-over-time-1704",
          unitvariant_id: 1704,
          state: "published",
        },
        [
          [
            "early-explorers-and-their-boats",
            "Early explorers and their boats",
          ],
          [
            "how-polynesian-explorers-travelled-and-navigated",
            "How Polynesian explorers travelled and navigated",
          ],
          [
            "seafaring-in-the-early-mediterranean-world",
            "Seafaring in the early Mediterranean world",
          ],
          [
            "the-vikings-and-their-longboats",
            "The Vikings and their longboats",
          ],
          [
            "viking-navigation-and-expansion",
            "Viking navigation and expansion",
          ],
          [
            "the-incredible-voyages-of-zheng-he",
            "The incredible voyages of Zheng He",
          ],
          [
            "chinese-innovation-in-seafaring",
            "Chinese innovation in seafaring",
          ],
          ["william-adams-journey-to-japan", "William Adams' journey to Japan"],
          ["seafaring-450-years-ago", "Seafaring 450 years ago"],
          [
            "brunels-race-to-cross-the-atlantic",
            "Brunel's race to cross the Atlantic",
          ],
          [
            "life-aboard-the-ss-great-britain",
            "Life aboard the SS Great Britain",
          ],
          ["from-sail-to-steam-power", "From sail to steam power"],
        ],
      ),
      unitOption(
        {
          title: "William Adams and John Franklin",
          slug: "significant-explorers-how-has-seafaring-changed-over-time-1705",
          unitvariant_id: 1705,
          state: "published",
        },
        [
          [
            "early-explorers-and-their-boats",
            "Early explorers and their boats",
          ],
          [
            "how-polynesian-explorers-travelled-and-navigated",
            "How Polynesian explorers travelled and navigated",
          ],
          [
            "seafaring-in-the-early-mediterranean-world",
            "Seafaring in the early Mediterranean world",
          ],
          [
            "the-vikings-and-their-longboats",
            "The Vikings and their longboats",
          ],
          [
            "viking-navigation-and-expansion",
            "Viking navigation and expansion",
          ],
          [
            "the-incredible-voyages-of-zheng-he",
            "The incredible voyages of Zheng He",
          ],
          [
            "chinese-innovation-in-seafaring",
            "Chinese innovation in seafaring",
          ],
          ["william-adams-journey-to-japan", "William Adams' journey to Japan"],
          ["seafaring-450-years-ago", "Seafaring 450 years ago"],
          ["john-franklins-lost-expedition", "John Franklin's lost expedition"],
          ["seafaring-150-years-ago", "Seafaring 150 years ago"],
          ["from-sail-to-steam-power", "From sail to steam power"],
        ],
      ),
    ],
    planned_number_of_lessons: 16,
    threads: [threads.invasionMigrationAndSettlement],
    lessons: [
      ["early-explorers-and-their-boats", "Early explorers and their boats"],
      [
        "how-polynesian-explorers-travelled-and-navigated",
        "How Polynesian explorers travelled and navigated",
      ],
      [
        "seafaring-in-the-early-mediterranean-world",
        "Seafaring in the early Mediterranean world",
      ],
      ["the-vikings-and-their-longboats", "The Vikings and their longboats"],
      ["viking-navigation-and-expansion", "Viking navigation and expansion"],
      [
        "the-incredible-voyages-of-zheng-he",
        "The incredible voyages of Zheng He",
      ],
      ["chinese-innovation-in-seafaring", "Chinese innovation in seafaring"],
      ["william-adams-journey-to-japan", "William Adams' journey to Japan"],
      ["seafaring-450-years-ago", "Seafaring 450 years ago"],
      [
        "brunels-race-to-cross-the-atlantic",
        "Brunel's race to cross the Atlantic",
      ],
      ["life-aboard-the-ss-great-britain", "Life aboard the SS Great Britain"],
      ["from-sail-to-steam-power", "From sail to steam power"],
    ],
  },
  {
    slug: "significant-rulers-from-the-past-what-can-their-stories-tell-us",
    title: "Significant rulers from the past: what can their stories tell us?",
    year: "2",
    order: 8,
    keystage_slug: "ks1",
    unit_options: [
      unitOption(
        {
          title: "Conflict, conquest and empires",
          slug: "significant-rulers-from-the-past-what-can-their-stories-tell-us-1709",
          unitvariant_id: 1709,
          state: "published",
        },
        [
          ["boudica-and-prasutagus", "Boudica and Prasutagus"],
          ["boudica-the-warrior", "Boudica the warrior"],
          ["boudica-meets-her-end", "Boudica meets her end"],
          [
            "constantine-iis-early-life-and-exile-in-ireland",
            "Constantine II's early life and exile in Ireland",
          ],
          [
            "constantine-ii-the-vikings-and-st-columbas-relics",
            "Constantine II, the Vikings and St Columba's relics",
          ],
          [
            "the-rise-of-alba-under-constantine-ii",
            "The rise of Alba under Constantine II",
          ],
          ["john-and-the-lionheart", "John and the 'Lionheart'"],
          ["king-john-and-his-barons", "King John and his barons"],
          ["king-john-and-magna-carta", "King John and Magna Carta"],
          ["suleiman-the-general", "Suleiman the general"],
          ["suleiman-the-lawgiver", "Suleiman the Lawgiver"],
          [
            "suleiman-and-the-ottoman-golden-age",
            "Suleiman and the Ottoman 'Golden Age'",
          ],
        ],
      ),
      unitOption(
        {
          title: "Ruling and religion",
          slug: "significant-rulers-from-the-past-what-can-their-stories-tell-us-1710",
          unitvariant_id: 1710,
          state: "published",
        },
        [
          ["eleanor-duchess-of-aquitaine", "Eleanor, Duchess of Aquitaine"],
          ["eleanor-and-the-second-crusade", "Eleanor and the Second Crusade"],
          ["eleanor-queen-of-england", "Eleanor, Queen of England"],
          ["mansa-musa-of-mali", "Mansa Musa of Mali"],
          ["mansa-musa-and-the-hajj", "Mansa Musa and the Hajj"],
          ["mansa-musa-and-timbuktu", "Mansa Musa and Timbuktu"],
          [
            "the-half-sisters-elizabeth-and-mary",
            "The half-sisters Elizabeth and Mary",
          ],
          [
            "elizabeth-i-the-queen-who-did-not-marry",
            "Elizabeth I - the queen who did not marry",
          ],
          [
            "queen-elizabeth-and-the-spanish-armada",
            "Queen Elizabeth and the Spanish Armada",
          ],
          [
            "the-birth-of-nur-jahan-sun-among-women",
            "The birth of Nūr Jahān, 'sun among women'",
          ],
          [
            "nur-jahans-journey-to-becoming-emperor-jahangirs-wife",
            "Nūr Jahān's journey to becoming Emperor Jahāngīr's wife",
          ],
          [
            "nur-jahan-wielder-of-the-imperial-seal",
            "Nūr Jahān, wielder of the imperial seal",
          ],
        ],
      ),
    ],
    planned_number_of_lessons: 24,
    threads: [threads.powerGovernmentAndReligion],
    lessons: [
      ["boudica-and-prasutagus", "Boudica and Prasutagus"],
      ["boudica-the-warrior", "Boudica the warrior"],
      ["boudica-meets-her-end", "Boudica meets her end"],
      [
        "constantine-iis-early-life-and-exile-in-ireland",
        "Constantine II's early life and exile in Ireland",
      ],
      [
        "constantine-ii-the-vikings-and-st-columbas-relics",
        "Constantine II, the Vikings and St Columba's relics",
      ],
      [
        "the-rise-of-alba-under-constantine-ii",
        "The rise of Alba under Constantine II",
      ],
      ["john-and-the-lionheart", "John and the 'Lionheart'"],
      ["king-john-and-his-barons", "King John and his barons"],
      ["king-john-and-magna-carta", "King John and Magna Carta"],
      ["suleiman-the-general", "Suleiman the general"],
      ["suleiman-the-lawgiver", "Suleiman the Lawgiver"],
      [
        "suleiman-and-the-ottoman-golden-age",
        "Suleiman and the Ottoman 'Golden Age'",
      ],
    ],
  },
  {
    slug: "queen-victoria-how-did-britain-change-during-her-lifetime",
    title: "Queen Victoria: how did Britain change during her lifetime?",
    year: "2",
    order: 13,
    keystage_slug: "ks1",
    threads: [threads.empirePersecutionAndResistance],
    lessons: [
      ["victorias-melancholy-childhood", "Victoria's 'melancholy' childhood"],
      [
        "victorias-accession-to-the-throne",
        "Victoria's accession to the throne",
      ],
      [
        "victorias-proposal-and-marriage-to-albert",
        "Victoria's proposal and marriage to Albert",
      ],
      ["victorias-children", "Victoria's children"],
      ["victorian-society", "Victorian society"],
      [
        "factories-in-britain-during-victorian-times",
        "Factories in Britain during Victorian times",
      ],
      ["the-great-exhibition", "The Great Exhibition"],
      ["victoria-scotland-and-john-brown", "Victoria, Scotland and John Brown"],
      ["victorian-childhood", "Victorian childhood"],
      [
        "alice-kinloch-and-the-victorian-british-empire",
        "Alice Kinloch and the Victorian British Empire",
      ],
      ["victoria-empress-of-india", "Victoria, Empress of India"],
      [
        "britain-at-the-time-of-victorias-death",
        "Britain at the time of Victoria's death",
      ],
    ],
  },
  {
    slug: "significant-individuals-who-changed-britain-how-did-they-fight-for-change",
    title:
      "Significant individuals who changed Britain: how did they fight for change?",
    year: "2",
    order: 14,
    keystage_slug: "ks1",
    threads: [threads.powerGovernmentAndReligion],
    lessons: [
      [
        "emily-davison-and-the-tragedy-at-epsom-racecourse",
        "Emily Davison and the tragedy at Epsom Racecourse",
      ],
      [
        "emily-davisons-early-life-and-education",
        "Emily Davison's early life and education",
      ],
      [
        "emily-davison-and-the-suffragettes",
        "Emily Davison and the Suffragettes",
      ],
      [
        "stories-from-emily-davisons-activism",
        "Stories from Emily Davison's activism",
      ],
      ["emily-davisons-funeral", "Emily Davison's funeral"],
      [
        "changes-for-women-following-emily-davisons-death",
        "Changes for women following Emily Davison's death",
      ],
      [
        "paul-stephenson-and-the-bay-horse-pub",
        "Paul Stephenson and The Bay Horse pub",
      ],
      [
        "paul-stephensons-early-life-and-evacuation",
        "Paul Stephenson's early life and evacuation",
      ],
      [
        "paul-stephenson-arrives-in-bristol",
        "Paul Stephenson arrives in Bristol",
      ],
      [
        "paul-stephenson-and-the-bristol-bus-boycott",
        "Paul Stephenson and the Bristol Bus Boycott",
      ],
      [
        "paul-stephensons-legacy-in-bristol-and-britain",
        "Paul Stephenson's legacy in Bristol and Britain",
      ],
      [
        "comparing-paul-stephenson-and-emily-davison",
        "Comparing Paul Stephenson and Emily Davison",
      ],
    ],
  },
  {
    slug: "significant-individuals-how-did-they-change-the-world",
    title: "Significant individuals: how did they change the world?",
    year: "2",
    order: 15,
    keystage_slug: "ks1",
    threads: [],
    lessons: [
      [
        "al-razi-the-doctor-who-cared-for-everyone",
        "Al-Razi, the doctor who cared for everyone",
      ],
      [
        "nicolas-copernicus-the-man-who-moved-the-earth",
        "Nicolas Copernicus, the man who moved the Earth",
      ],
      [
        "ada-lovelace-the-woman-who-imagined-computers",
        "Ada Lovelace, the woman who imagined computers",
      ],
      [
        "marie-curie-the-woman-who-lit-up-science",
        "Marie Curie, the woman who lit up science",
      ],
      [
        "sophia-duleep-singh-the-princess-who-fought-for-women-to-have-the-vote",
        "Sophia Duleep Singh, the princess who fought for women to have the vote",
      ],
      [
        "nelson-mandela-the-man-who-forgave",
        "Nelson Mandela, the man who forgave",
      ],
    ],
  },
  {
    slug: "stone-age-britain-and-ireland-what-do-archaeologists-think-they-know-about-it",
    title:
      "Stone Age Britain: what do archaeologists think they know about it?",
    year: "3",
    order: 1,
    keystage_slug: "ks2",
    threads: [threads.invasionMigrationAndSettlement],
    lessons: [
      [
        "the-big-picture-of-the-earliest-humans-in-britain",
        "The big picture of the earliest humans in Britain",
      ],
      [
        "the-evidence-of-the-paleolithic-era",
        "The evidence of the Paleolithic Era",
      ],
      [
        "life-at-the-end-of-the-last-ice-age",
        "Life at the end of the last Ice Age",
      ],
      [
        "settlement-during-the-mesolithic-era",
        "Settlement during the Mesolithic Era",
      ],
      [
        "skara-brae-and-life-in-the-neolithic-era",
        "Skara Brae and life in the Neolithic Era",
      ],
      ["significant-stone-age-artefacts", "Significant Stone Age artefacts"],
    ],
  },
  {
    slug: "bronze-and-iron-age-britain-and-ireland-how-did-life-change-during-this-time",
    title: "Bronze and Iron Age Britain: how did life change during this time?",
    year: "3",
    order: 2,
    keystage_slug: "ks2",
    threads: [threads.invasionMigrationAndSettlement],
    lessons: [
      ["the-first-use-of-bronze", "The first use of bronze"],
      [
        "how-bronze-changed-life-in-britain",
        "How bronze changed life in Britain",
      ],
      ["the-beginning-of-the-iron-age", "The beginning of the Iron Age"],
      [
        "changing-agriculture-in-britain-during-the-iron-age",
        "Changing agriculture in Britain during the Iron Age",
      ],
      [
        "changing-settlements-and-trade-in-iron-age-britain",
        "Changing settlements and trade in Iron Age Britain",
      ],
      [
        "comparing-and-contrasting-bronze-age-and-iron-age-britain",
        "Comparing and contrasting Bronze Age and Iron Age Britain",
      ],
    ],
  },
  {
    slug: "ancient-egypt-what-stayed-the-same-across-3-000-years",
    title: "Ancient Egypt: what stayed the same across 3,000 years?",
    year: "3",
    order: 7,
    keystage_slug: "ks2",
    threads: [threads.powerGovernmentAndReligion],
    lessons: [
      ["the-river-nile", "The River Nile"],
      ["the-three-kingdoms-of-egypt", "The three kingdoms of Egypt"],
      [
        "howard-carter-and-the-valley-of-the-kings",
        "Howard Carter and the Valley of the Kings",
      ],
      [
        "the-rosetta-stone-and-egyptian-writing",
        "The Rosetta Stone and Egyptian writing",
      ],
      ["death-and-the-ancient-egyptians", "Death and the Ancient Egyptians"],
      [
        "change-and-continuity-in-ancient-egypt",
        "Change and continuity in Ancient Egypt",
      ],
    ],
  },
  {
    slug: "sumer-and-other-early-civilisations-what-made-them-similar",
    title: "Sumer and other early civilisations: what made them similar?",
    year: "3",
    order: 8,
    keystage_slug: "ks2",
    threads: [threads.invasionMigrationAndSettlement],
    lessons: [
      [
        "mesopotamia-the-land-between-two-rivers",
        "Mesopotamia, the land 'between two rivers'",
      ],
      [
        "the-growth-of-trade-construction-and-writing-in-mesopotamia",
        "The growth of trade, construction and writing in Mesopotamia",
      ],
      ["other-cradles-of-civilisation", "Other 'cradles of civilisation'"],
      [
        "the-art-and-artefacts-of-the-earliest-civilisations",
        "The art and artefacts of the earliest civilisations",
      ],
      [
        "similarities-between-the-earliest-civilisations",
        "Similarities between the earliest civilisations",
      ],
      [
        "comparing-the-earliest-civilisations",
        "Comparing the earliest civilisations",
      ],
    ],
  },
  {
    slug: "the-earliest-civilisations-the-indus-and-the-shang",
    title: "The earliest civilisations: the Indus and the Shang",
    year: "3",
    order: 9,
    keystage_slug: "ks2",
    unit_options: [
      unitOption(
        {
          title:
            "The Indus Valley civilisation: What have archaeologists found out about it?",
          slug: "the-earliest-civilisations-the-indus-and-the-shang-1698",
          unitvariant_id: 1698,
          state: "published",
        },
        [
          ["the-indus-valley", "The Indus Valley"],
          ["archaeology-and-the-indus", "Archaeology and the Indus"],
          [
            "cities-of-the-indus-valley-civilisation",
            "Cities of the Indus Valley civilisation",
          ],
          [
            "art-in-the-indus-valley-civilisation",
            "Art in the Indus Valley Civilisation",
          ],
          [
            "the-mysteries-of-the-indus-valley-civilisation",
            "The mysteries of the Indus Valley civilisation",
          ],
          [
            "what-archaeologists-have-found-out-about-the-indus-valley-civilisation",
            "What archaeologists have found out about the Indus Valley civilisation",
          ],
        ],
      ),
      unitOption(
        {
          title: "The Shang: What have archaeologists found out about them?",
          slug: "the-earliest-civilisations-the-indus-and-the-shang-1699",
          unitvariant_id: 1699,
          state: "published",
        },
        [
          ["the-discovery-of-fu-haos-tomb", "The discovery of Fu Hao's tomb"],
          ["who-were-the-shang", "Who were the Shang?"],
          ["bronze-dings", "Bronze dings"],
          ["jade-artefacts", "Jade artefacts"],
          ["oracle-bones-and-writing", "Oracle bones and writing"],
          [
            "what-archaeologists-have-found-out-about-the-shang",
            "What archaeologists have found out about the Shang",
          ],
        ],
      ),
    ],
    planned_number_of_lessons: 12,
    threads: [threads.invasionMigrationAndSettlement],
    lessons: [
      ["the-discovery-of-fu-haos-tomb", "The discovery of Fu Hao's tomb"],
      ["who-were-the-shang", "Who were the Shang?"],
      ["bronze-dings", "Bronze dings"],
      ["jade-artefacts", "Jade artefacts"],
      ["oracle-bones-and-writing", "Oracle bones and writing"],
      [
        "what-archaeologists-have-found-out-about-the-shang",
        "What archaeologists have found out about the Shang",
      ],
    ],
  },
  {
    slug: "iron-age-britain-what-have-historians-learnt-about-iron-age-britain",
    title:
      "Iron Age Britain: what have historians learnt about Iron Age Britain?",
    year: "3",
    order: 10,
    keystage_slug: "ks2",
    threads: [threads.invasionMigrationAndSettlement],
    lessons: [
      ["the-discovery-of-lindow-man", "The discovery of Lindow Man"],
      [
        "celtic-art-the-snettisham-great-torc-and-the-battersea-shield",
        "Celtic art, the Snettisham Great Torc and the Battersea Shield",
      ],
      [
        "the-wetwang-chariot-and-celtic-warfare",
        "The Wetwang chariot and Celtic warfare",
      ],
      ["the-women-of-iron-age-britain", "The women of Iron Age Britain"],
      [
        "iron-age-britains-connections-to-the-wider-world",
        "Iron Age Britain's connections to the wider world",
      ],
      [
        "what-historians-have-learnt-about-iron-age-britain",
        "What historians have learnt about Iron Age Britain",
      ],
    ],
  },
  {
    slug: "ancient-greek-civilisation-what-do-we-know-about-ancient-greece",
    title: "Ancient Greek civilisation: what do we know about ancient Greece?",
    year: "4",
    order: 4,
    keystage_slug: "ks2",
    threads: [threads.powerGovernmentAndReligion],
    lessons: [
      [
        "ancient-greeces-location-and-history",
        "Ancient Greece's location and history",
      ],
      ["the-city-state-of-athens", "The city-state of Athens"],
      ["spartas-rivalry-with-athens", "Sparta's rivalry with Athens"],
      [
        "what-greek-myths-can-tell-us-about-ancient-greece",
        "What Greek myths can tell us about Ancient Greece",
      ],
      [
        "the-city-states-of-ancient-greece",
        "The city-states of Ancient Greece",
      ],
      [
        "what-we-know-about-ancient-greece",
        "What we know about Ancient Greece",
      ],
    ],
  },
  {
    slug: "ancient-greek-civilisation-how-has-it-influenced-the-western-world",
    title: "Ancient Greek civilisation: what is its most significant legacy?",
    year: "4",
    order: 5,
    keystage_slug: "ks2",
    threads: [threads.powerGovernmentAndReligion],
    lessons: [
      ["the-trojan-war-and-the-iliad", "The Trojan War and 'The Iliad'"],
      [
        "famous-ancient-greek-philosophers",
        "Famous Ancient Greek philosophers",
      ],
      ["the-ancient-greek-olympic-games", "The Ancient Greek Olympic Games"],
      [
        "athenian-democracy-and-modern-britain",
        "Athenian democracy and modern Britain",
      ],
      [
        "the-legacy-of-ancient-greek-language-and-architecture",
        "The legacy of Ancient Greek language and architecture",
      ],
      [
        "the-most-significant-legacy-of-ancient-greece",
        "The most significant legacy of Ancient Greece",
      ],
    ],
  },
  {
    slug: "ancient-greek-civilisation-why-is-alexander-called-the-great",
    title: "Ancient Greek civilisation: why is Alexander called 'The Great'?",
    year: "4",
    order: 6,
    keystage_slug: "ks2",
    threads: [threads.empirePersecutionAndResistance],
    lessons: [
      ["the-persian-empire", "The Persian Empire"],
      [
        "the-wars-between-greece-and-persia",
        "The wars between Greece and Persia",
      ],
      [
        "alexanders-journey-from-boy-to-king",
        "Alexander's journey from boy to king",
      ],
      ["alexanders-conquests", "Alexander's conquests"],
      ["alexanders-achievements", "Alexander's achievements"],
      [
        "why-alexander-is-called-the-great",
        "Why Alexander is called 'The Great'",
      ],
    ],
  },
  {
    slug: "the-romans-what-did-it-mean-to-be-a-roman",
    title: "The Romans: what did it mean to be a Roman?",
    year: "4",
    order: 7,
    keystage_slug: "ks2",
    threads: [threads.empirePersecutionAndResistance],
    lessons: [
      ["roman-kings", "Roman kings"],
      ["the-roman-republic", "The Roman Republic"],
      ["the-rise-of-the-emperors", "The rise of the Emperors"],
      ["the-division-of-the-roman-empire", "The division of the Roman Empire"],
      [
        "the-fall-of-the-western-roman-empire",
        "The fall of the Western Roman Empire",
      ],
      ["what-it-meant-to-be-a-roman", "What it meant to be a Roman"],
    ],
  },
  {
    slug: "the-romans-what-impact-did-the-romans-have-on-britain",
    title: "The Romans: what impact did the Romans have on Britain?",
    year: "4",
    order: 8,
    keystage_slug: "ks2",
    threads: [threads.empirePersecutionAndResistance],
    lessons: [
      ["the-roman-invasion-of-britain", "The Roman invasion of Britain"],
      [
        "boudicas-rebellion-against-roman-rule",
        "Boudica's rebellion against Roman rule",
      ],
      [
        "how-far-religion-changed-under-roman-rule",
        "How far religion changed under Roman rule",
      ],
      ["the-buildings-of-roman-britain", "The buildings of Roman Britain"],
      ["towns-in-roman-britain", "Towns in Roman Britain"],
      [
        "the-changes-to-life-brought-about-by-roman-settlement",
        "The changes to life brought about by Roman settlement",
      ],
    ],
  },
  {
    slug: "the-romans-what-is-the-story-of-christianitys-rise",
    title: "The Romans: what is the story of Christianity's rise?",
    year: "4",
    order: 9,
    keystage_slug: "ks2",
    threads: [threads.tradeIdeasAndCommunication],
    lessons: [
      ["early-christianity", "Early Christianity"],
      [
        "constantines-conversion-to-christianity",
        "Constantine's conversion to Christianity",
      ],
      ["christianity-in-western-europe", "Christianity in Western Europe"],
      [
        "christianity-in-the-eastern-roman-empire",
        "Christianity in the Eastern Roman Empire",
      ],
      ["the-christian-church-in-aksum", "The Christian Church in Aksum"],
      ["early-christianitys-story", "Early Christianity's story"],
    ],
  },
  {
    slug: "britain-after-the-romans-what-evidence-is-there-that-christianity-survived",
    title:
      "Britain after the Romans: how did Christianity survive in the British Isles?",
    year: "5",
    order: 3,
    keystage_slug: "ks2",
    threads: [threads.powerGovernmentAndReligion],
    lessons: [
      ["roman-christianity-in-britain", "Roman Christianity in Britain"],
      [
        "the-impact-of-the-romans-withdrawal-on-religion",
        "The impact of the Romans' withdrawal on religion",
      ],
      [
        "st-patrick-and-christianity-in-ireland",
        "St Patrick and Christianity in Ireland",
      ],
      ["the-growth-of-irish-monasteries", "The growth of Irish monasteries"],
      ["irish-missionaries", "Irish missionaries"],
      [
        "how-christianity-survived-the-romans-departure",
        "How Christianity survived the Romans' departure",
      ],
    ],
  },
  {
    slug: "early-islamic-civilisation-how-did-baghdad-become-the-city-of-peace",
    title:
      "Early Islamic civilisation: how did Baghdad become the 'City of Peace'?",
    year: "5",
    order: 4,
    keystage_slug: "ks2",
    threads: [threads.tradeIdeasAndCommunication],
    lessons: [
      [
        "muhammad-the-quran-and-the-rise-of-islam",
        "Muhammad, the Qur'an and the rise of Islam",
      ],
      ["the-early-success-of-islam", "The early success of Islam"],
      [
        "the-early-caliphates-and-the-spread-of-islam",
        "The early caliphates and the spread of Islam",
      ],
      [
        "the-geography-of-the-umayyad-caliphate",
        "The geography of the Umayyad Caliphate",
      ],
      ["baghdad-the-city-of-peace", "Baghdad, the ‘City of Peace'"],
      [
        "how-baghdad-became-the-city-of-peace",
        "How Baghdad became the ‘City of Peace'",
      ],
    ],
  },
  {
    slug: "early-islamic-civilisation-what-connected-baghdad-to-the-wider-world",
    title:
      "Early Islamic civilisation: what connected Baghdad to the wider world?",
    year: "5",
    order: 5,
    keystage_slug: "ks2",
    threads: [threads.tradeIdeasAndCommunication],
    lessons: [
      [
        "europe-the-mediterranean-and-asia-in-the-early-9th-century-world",
        "Europe, the Mediterranean and Asia in the early 9th century world",
      ],
      ["baghdads-connections-to-the-east", "Baghdad's connections to the East"],
      ["baghdads-connections-to-the-west", "Baghdad's connections to the West"],
      ["baghdad-and-the-spread-of-ideas", "Baghdad and the spread of ideas"],
      ["baghdad-and-cordoba", "Baghdad and Cordoba"],
      [
        "baghdads-connection-to-the-medieval-world",
        "Baghdad's connection to the medieval world",
      ],
    ],
  },
  {
    slug: "britains-settlement-by-anglo-saxons-what-changed-after-the-romans-left",
    title:
      "Britain's settlement by Anglo-Saxons: what changed after the Romans left?",
    year: "5",
    order: 6,
    keystage_slug: "ks2",
    threads: [threads.tradeIdeasAndCommunication],
    lessons: [
      ["britain-at-the-end-of-roman-rule", "Britain at the end of Roman rule"],
      ["the-anglo-saxons-come-to-britain", "The Anglo-Saxons come to Britain"],
      ["anglo-saxon-kingdoms", "Anglo-Saxon kingdoms"],
      [
        "the-conversion-of-the-british-isles",
        "The conversion of the British Isles",
      ],
      ["the-rise-of-mercia", "The rise of Mercia"],
      [
        "how-britain-changed-after-the-romans",
        "How Britain changed after the Romans",
      ],
    ],
  },
  {
    slug: "the-anglo-saxons-how-do-we-know-about-life-in-anglo-saxon-england",
    title:
      "The Anglo-Saxons: how do we know about life in Anglo-Saxon England?",
    year: "5",
    order: 7,
    keystage_slug: "ks2",
    threads: [threads.tradeIdeasAndCommunication],
    lessons: [
      ["anglo-saxon-grave-goods", "Anglo-Saxon grave goods"],
      ["the-graves-of-anglo-saxon-women", "The graves of Anglo-Saxon women"],
      ["anglo-saxon-coins", "Anglo-Saxon coins"],
      ["anglo-saxon-law-codes", "Anglo-Saxon law codes"],
      [
        "religious-buildings-and-artefacts",
        "Religious buildings and artefacts",
      ],
      [
        "how-we-know-about-life-in-anglo-saxon-england",
        "How we know about life in Anglo-Saxon England",
      ],
    ],
  },
  {
    slug: "the-vikings-why-did-they-come-to-the-british-isles",
    title: "The Vikings: why did they come to the British Isles?",
    year: "5",
    order: 8,
    keystage_slug: "ks2",
    threads: [threads.invasionMigrationAndSettlement],
    lessons: [
      ["early-viking-raids", "Early Viking raids"],
      ["seafaring-vikings", "Seafaring Vikings"],
      ["the-great-heathen-army", "The Great Heathen Army"],
      [
        "aethelred-alfred-the-great-and-wessex",
        "Aethelred, Alfred the Great and Wessex",
      ],
      ["the-anglo-saxon-fightback", "The Anglo-Saxon fightback"],
      ["why-the-vikings-came-to-britain", "Why the Vikings came to Britain"],
    ],
  },
  {
    slug: "the-great-war-how-did-the-great-war-affect-my-local-area",
    title:
      "The Great War: how did the Great War affect local people and their communities?",
    year: "6",
    order: 2,
    keystage_slug: "ks2",
    threads: [threads.warfareAndConflict],
    lessons: [
      ["the-great-war", "The Great War"],
      [
        "trench-warfare-on-the-western-front",
        "Trench warfare on the Western Front",
      ],
      [
        "remembering-those-who-gave-their-lives-in-wwi",
        "Remembering those who gave their lives in WWI",
      ],
      ["captain-noel-chavasse", "Captain Noel Chavasse"],
      ["the-home-front-in-wwi", "The Home Front in WWI"],
      [
        "local-communities-and-the-great-war",
        "Local communities and the Great War",
      ],
    ],
  },
  {
    slug: "the-vikings-how-do-we-know-so-much-about-viking-york",
    title: "The Vikings: how do we know so much about Viking York?",
    year: "6",
    order: 3,
    keystage_slug: "ks2",
    threads: [threads.invasionMigrationAndSettlement],
    lessons: [
      ["discovery-at-coppergate", "Discovery at Coppergate"],
      ["yorks-importance-to-the-vikings", "York's importance to the Vikings"],
      [
        "a-journey-through-viking-york-houses-halls-and-craftspeople",
        "A journey through Viking York: Houses, halls and craftspeople",
      ],
      [
        "a-journey-through-viking-york-merchants-and-traders",
        "A journey through Viking York: Merchants and traders",
      ],
      ["the-artefacts-of-viking-york", "The artefacts of Viking York"],
      [
        "how-we-know-so-much-about-viking-york",
        "How we know so much about Viking York",
      ],
    ],
  },
  {
    slug: "the-vikings-how-did-viking-settlement-help-to-make-england",
    title: "The Vikings: how did Viking settlement change Britain?",
    year: "6",
    order: 4,
    keystage_slug: "ks2",
    threads: [threads.invasionMigrationAndSettlement],
    lessons: [
      ["aethelflaed-and-aethelred", "Aethelflaed and Aethelred"],
      ["aethelflaed-and-edward", "Aethelflaed and Edward"],
      ["aethelflaeds-forgotten-history", "Aethelflaed's forgotten history"],
      [
        "athelstan-and-the-making-of-england",
        "Athelstan and the making of England",
      ],
      [
        "changing-rulers-in-the-11th-century",
        "Changing rulers in the 11th century",
      ],
      ["how-the-vikings-changed-britain", "How the Vikings changed Britain"],
    ],
  },
  {
    slug: "non-european-societies-benin-or-the-maya",
    title: "Non-European societies: Benin or the Maya",
    year: "6",
    order: 6,
    keystage_slug: "ks2",
    unit_options: [
      unitOption(
        {
          title: "Benin: Why have people argued about the Benin Bronzes?",
          slug: "non-european-societies-benin-or-the-maya-1700",
          unitvariant_id: 1700,
          state: "published",
        },
        [
          ["the-benin-bronzes", "The Benin Bronzes"],
          ["benin-city", "Benin City"],
          ["the-oba-of-benin", "The Oba of Benin"],
          ["edo-religion", "Edo religion"],
          ["benin-and-europe", "Benin and Europe"],
          [
            "why-arguments-have-broken-out-about-the-benin-bronzes",
            "Why arguments have broken out about the Benin Bronzes",
          ],
        ],
      ),
      unitOption(
        {
          title: "The Maya: what made the Maya so distinctive?",
          slug: "non-european-societies-benin-or-the-maya-1701",
          unitvariant_id: 1701,
          state: "published",
        },
        [
          [
            "the-mysteries-of-the-copan-tomb",
            "The mysteries of the Copan tomb",
          ],
          [
            "maya-cities-and-the-geography-of-mesoamerica",
            "Maya cities and the geography of Mesoamerica",
          ],
          ["bloodletting-and-the-maya", "Bloodletting and the Maya"],
          ["the-calendars-of-the-maya", "The calendars of the Maya"],
          ["cacao-and-maize", "Cacao and maize"],
          [
            "what-made-the-maya-so-distinctive",
            "What made the Maya so distinctive?",
          ],
        ],
      ),
    ],
    planned_number_of_lessons: 12,
    threads: [threads.powerGovernmentAndReligion],
    lessons: [
      ["the-benin-bronzes", "The Benin Bronzes"],
      ["benin-city", "Benin City"],
      ["the-oba-of-benin", "The Oba of Benin"],
      ["edo-religion", "Edo religion"],
      ["benin-and-europe", "Benin and Europe"],
      [
        "why-arguments-have-broken-out-about-the-benin-bronzes",
        "Why arguments have broken out about the Benin Bronzes",
      ],
    ],
  },
  {
    slug: "significant-turning-points-how-did-experiences-differ-during-ww2",
    title:
      "Significant turning points: how did experiences differ during WWII?",
    year: "6",
    order: 7,
    keystage_slug: "ks2",
    threads: [threads.warfareAndConflict],
    lessons: [
      [
        "the-outbreak-of-the-second-world-war",
        "The outbreak of the Second World War",
      ],
      ["women-in-the-armed-forces", "Women in the armed forces"],
      [
        "a-global-war-fought-by-an-imperial-army",
        "A global war fought by an imperial army",
      ],
      ["bombing-and-evacuation", "Bombing and evacuation"],
      [
        "the-experiences-of-nurses-during-the-second-world-war",
        "The experiences of nurses during the Second World War",
      ],
      [
        "how-experiences-differed-during-the-second-world-war",
        "How experiences differed during the Second World War",
      ],
    ],
  },
  {
    slug: "significant-turning-points-in-what-ways-did-britain-change-after-ww2",
    title:
      "Significant turning points: in what ways did Britain change after WWII?",
    year: "6",
    order: 8,
    keystage_slug: "ks2",
    threads: [threads.tradeIdeasAndCommunication],
    lessons: [
      [
        "the-condition-of-britain-at-the-end-of-the-second-world-war",
        "The condition of Britain at the end of the Second World War",
      ],
      [
        "the-creation-of-the-national-health-service",
        "The creation of the National Health Service",
      ],
      ["the-windrush-generation", "The Windrush generation"],
      [
        "the-impact-of-rapidly-changing-technology",
        "The impact of rapidly changing technology",
      ],
      [
        "social-and-cultural-change-in-the-1960s",
        "Social and cultural change in the 1960s",
      ],
      [
        "the-ways-in-which-britain-changed-after-the-second-world-war",
        "The ways in which Britain changed after the Second World War",
      ],
    ],
  },
];

export const historyPrimaryProps = createProgrammeProps({
  subjectSlug: "history",
  subjectTitle: "History",
  phaseSlug: "primary",
  unitDefaults: {
    pathway: null,
    pathway_slug: null,
    subjectcategories: [],
    features: {
      national_curriculum_content: true,
    },
    parent_programme_features: {
      cycle: 1,
      related_units: true,
      unit_description: true,
      prior_knowledge_requirements: true,
      subject_phase_parent_programme: true,
    },
    actions: null,
  },
  units,
  subjectPhaseSanityData: {
    id: "9104e396-fcea-44c5-b5b4-65e5368cb544",
    slug: "history-primary",
    bodyCopy:
      "Our history curriculum helps pupils build curiosity about the past, use sources with confidence and understand how narratives, evidence and interpretations shape historical knowledge.",
    bullets: [
      "National curriculum aligned",
      "Sequenced, flexible, adaptable",
      "Develops historical enquiry",
      "Rich, diverse sources and interpretations",
    ],
  },
  overrides: {
    ks4Options: [
      {
        slug: "aqa",
        title: "AQA",
      },
      {
        slug: "edexcel",
        title: "Edexcel",
      },
    ],
    fileSizes: [
      {
        downloadId: "curriculumPlan",
        size: 1061748,
        tier: null,
        childSubject: null,
      },
      {
        downloadId: "nationalCurriculum",
        size: 27505,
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
          size: 1083686,
          url: "https://cdn.sanity.io/files/cuvjke51/production/53fc0cc35c1dfd10a4f9987e8e0f57eb177e302c.pdf",
        },
      },
      commonQuestions: {
        asset: {
          extension: "pdf",
          size: 1240196,
          url: "https://cdn.sanity.io/files/cuvjke51/production/c3faecb0530379a579676f5d36e7523fdb67c1bf.pdf",
        },
      },
      equipmentList: null,
    },
    mvRefreshTime: 1797897608578,
    curriculumCMSInfo: historyPrimaryCurriculumCMSInfo,
  },
});
