// Relative URLs used by pa11y and Chromatic

// Commented out urls have pa11y errors to be fixed in this ticket - https://github.com/oaknational/Oak-Web-Application/issues/1693

function getChromaticSnapshotUrls() {
  const urls = [
    // "/500", // Removing as current issue with 500 responses on Netlify previews means this always fails.
    { url: "/lesson-planning", name: "Lesson planning" },
    { url: "/contact-us", name: "Contact us" },
    // About Us pages
    { url: "/about-us/who-we-are", name: "Who we are" },
    { url: "/about-us/oaks-curricula", name: "Oak's curricula" },
    { url: "/about-us/oaks-impact", name: "Oak's impact" },
    { url: "/about-us/case-studies", name: "Case studies" },
    {
      url: "/about-us/case-studies/how-lift-schools-are-using-oak-to-build-strong-foundations-for-language-learning",
      name: "Case study",
    },
    { url: "/about-us/meet-the-team", name: "Meet the team" },
    {
      url: "/about-us/meet-the-team/john-roberts?section=leadership",
      name: "Leadership profile",
    },
    { url: "/about-us/get-involved", name: "Get involved" },
    {
      url: "/about-us/get-involved/join-research-panel",
      name: "Join the research panel",
    },
    // Blog pages
    { url: "/blog", name: "Blogs" },
    {
      url: "/blog/how-to-design-a-unit-of-study",
      name: "Blog",
    },
    { url: "/blog/evolution-of-oak", name: "Blog" },
    {
      url: "/blog/join-the-childrens-mental-health-week-assembly-2022",
      name: "Blog",
    },
    {
      url: "/webinars/effective-feedback-a-practical-guide-to-using-feedback-to-enhance-student",
      name: "Webinar",
    },
    {
      url: "/legal/accessibility-statement",
      name: "Accessibility statement",
    },
    // landing pages
    // "/lp/shape-your-curriculum-with-oak",
    // "/lp/trusted-by-teachers",
    // "/lp/how-to-use-Oak-in-3-easy-steps",
    { url: "/lp/help-shape-oak", name: "Help shape Oak" },
    // "/lp/oak-calendar",
    {
      url: "/teachers/search?term=equate&keyStages=ks4",
      name: "Teacher search results",
    }, // results with tier and examboard drop downs
    { url: "/ai-plugin", name: "MCP landing page" },

    // Programme pages
    {
      url: "/teachers/programmes/history-primary/units",
      name: "Programme primary history",
    }, // primary
    {
      url: "/teachers/programmes/physical-education-primary/units",
      name: "Programme primary PE",
    }, // with all years
    {
      url: "/teachers/programmes/art-primary/units?keystages=ks1",
      name: "Programme key stage filter",
    }, // keystage filter
    {
      url: "/teachers/programmes/art-primary/units?years=2",
      name: "Programme year filter",
    }, // year filter
    {
      url: "/teachers/programmes/maths-secondary/units",
      name: "Programme units with tiers",
    }, // with tiers
    {
      url: "/teachers/programmes/history-primary/curriculum-explainer",
      name: "Programme curriculum explainer tab",
    }, // curriculum explainer
    {
      url: "/teachers/programmes/history-primary/download",
      name: "Programme downloads tab",
    }, // download tab

    // National Curriculum Insights pages
    // "/teachers/national-curriculum-insights",
    {
      url: "/curriculum-change-explained/guidance",
      name: "Curriculum change explained guidance",
    },
    // "/teachers/national-curriculum-insights/science",
    // "/teachers/national-curriculum-insights/science/primary",
    // "/teachers/national-curriculum-insights/science/primary/key-stage-1",

    // Unit pages
    {
      url: "/teachers/programmes/art-primary-ks1/units/reclaimed-materials-drawing-and-sculpture/lessons",
      name: "Unit Primary art",
    }, // primary
    {
      url: "/teachers/programmes/combined-science-secondary-ks4-foundation-aqa/units/eukaryotic-and-prokaryotic-cells/lessons",
      name: "Unit tier and subject toggles",
    }, // with tier and subject toggles
    {
      url: "/teachers/programmes/spanish-secondary-ks4-aqa/units/travel-and-tourism-nuevas-experiencias/lessons",
      name: "Unit unitvariant uses null lessons",
    }, // unitvariant uses null lessons
    {
      url: "/teachers/programmes/history-primary-ks1/units/traditional-stories-what-do-they-tell-us-about-the-distant-past-1757/lessons",
      name: "Unit optionality lesson",
    }, // optionality variant using null lessons
    {
      url: "/teachers/programmes/music-secondary-ks4-edexcel/units/intro-to-pop-music/lessons",
      name: "Unit copyright lesson",
    }, // copyright content

    // Lesson pages
    {
      url: "/teachers/programmes/english-secondary-ks3/units/victorian-childhood-non-fiction-reading-and-writing/lessons/victorian-childhood-preparing-an-argument",
      name: "Lesson KS3 English",
    },
    {
      url: "/teachers/programmes/combined-science-secondary-ks4-higher-aqa/units/measuring-waves/lessons/oscilloscope",
      name: "Lesson KS4 Higher combined science",
    },
    {
      url: "/teachers/programmes/physical-education-primary-ks2/units/invasion-games-principles-of-attack-and-defence-through-ball-games/lessons/passing-and-receiving-skills",
      name: "Lesson practical PE lesson",
    }, // practical PE lesson
    {
      url: "/teachers/programmes/computing-primary-ks1/units/building-sequences-in-programs/lessons/building-blocks-to-create-a-sequence",
      name: "Lesson media clips and additional materials",
    }, // lesson with media clips and additional materials
    {
      url: "/teachers/programmes/computing-primary-ks1/units/digital-writing/lessons/comparing-digital-writing-to-using-a-pencil",
      name: "Lesson lesson files",
    }, // lesson with lesson files,
    {
      url: "/teachers/programmes/computing-primary-ks1/units/digital-writing/lessons/comparing-digital-writing-to-using-a-pencil/share",
      name: "Lesson share page",
    }, // lesson share page (PUPIL-1748)

    // User pages
    {
      url: "/sign-in",
      name: "Sign in",
      timeout: 120000,
    },

    // Pupil pages
    { url: "/pupils/years", name: "Pupil years" },
    {
      url: "/pupils/years/year-10/subjects",
      name: "Pupil subjects",
    },
    {
      url: "/pupils/programmes/combined-science-secondary-year-10/options",
      name: "Pupil exam board options",
    },
    {
      url: "/pupils/programmes/maths-primary-year-5/units",
      name: "Pupil units",
    },
    {
      url: "/pupils/programmes/maths-primary-year-5/units/multiplication-by-partitioning-leading-to-short-multiplication-3-by-1-digit/lessons",
      name: "Pupil lessons page",
    },
    {
      url: "/pupils/programmes/geography-primary-year-5/units/north-and-south-america-how-diverse-are-their-places-and-landscapes/lessons/physical-geography-of-north-and-south-america/overview",
      name: "Pupil lesson",
    },
    // Below urls have tickets raised for pa11y errors
    // "/pupils/lessons/sexual-consent-and-the-law-6gt3et/overview",
    // "/pupils/programmes/art-primary-year-1-l/units/drawing-c92d/lessons/exploring-shadows-and-tone-6hjk0t/intro",
    {
      url: "/pupils/programmes/maths-secondary-year-7/units/expressions-and-equations/lessons/highest-common-factor-with-algebraic-terms/starter-quiz",
      name: "Pupil starter quiz",
    },
    // "/pupils/programmes/biology-secondary-year-11-foundation-edexcel/units/classification-in-modern-biology/lessons/electron-microscopy-and-the-size-and-scale-of-cells/video",
    {
      url: "/pupils/programmes/maths-secondary-year-7/units/expressions-and-equations/lessons/simplifying-before-multiplying-with-multiple-expressions/exit-quiz",
      name: "Pupil exit quiz",
    },
  ];

  return urls;
}

module.exports = getChromaticSnapshotUrls;
