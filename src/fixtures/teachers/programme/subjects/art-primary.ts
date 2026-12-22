import {
  createProgrammeProps,
  type CompactUnit,
} from "../createProgrammeProps";

const threads = {
  collage: {
    title: "Collage",
    slug: "collage",
    order: 1,
  },
  draw: {
    title: "Draw",
    slug: "draw",
    order: 1,
  },
  design: {
    title: "Design",
    slug: "design",
    order: 2,
  },
  paint: {
    title: "Paint",
    slug: "paint",
    order: 2,
  },
  digital: {
    title: "Digital",
    slug: "digital",
    order: 3,
  },
  sculpt: {
    title: "Sculpt",
    slug: "sculpt",
    order: 3,
  },
  print: {
    title: "Print",
    slug: "print",
    order: 4,
  },
  textiles: {
    title: "Textiles",
    slug: "textiles",
    order: 5,
  },
};

const units: CompactUnit[] = [
  {
    slug: "mark-making-using-drawing-tools-and-techniques",
    title: "Mark-making: using drawing tools and techniques",
    year: "1",
    keystage_slug: "ks1",
    threads: [threads.draw],
    lessons: [
      ["how-artists-make-marks", "How artists make marks"],
      ["expressive-mark-making", "Expressive mark-making"],
      ["mark-making-with-ink-and-water", "Mark-making with ink and water"],
      ["textured-marks-with-charcoal", "Textured marks with charcoal"],
      ["mark-making-and-patterns", "Mark-making and patterns"],
      ["building-drawing-machines", "Building drawing machines"],
    ],
  },
  {
    slug: "reflections-on-water-introducing-painting",
    title: "Reflections on water: introducing painting",
    year: "1",
    keystage_slug: "ks1",
    threads: [threads.collage, threads.draw, threads.paint],
    lessons: [
      [
        "how-has-water-been-depicted-by-artists-makers-and-designers",
        "How has water been depicted by artists, makers and designers",
      ],
      [
        "sketchbook-experimentation-water-like-marks",
        "Sketchbook experimentation: water-like marks",
      ],
      [
        "depicting-water-with-watercolour-and-collage",
        "Depicting water with watercolour and collage",
      ],
      ["painting-with-water-as-a-subject", "Painting with water as a subject"],
      ["watercolour-water-collaboration", "Watercolour water collaboration"],
      [
        "make-a-collaborative-mixed-media-collage",
        "Make a collaborative mixed media collage",
      ],
    ],
  },
  {
    slug: "watery-weavings-introducing-textiles",
    title: "Watery weavings: introducing textiles",
    year: "1",
    keystage_slug: "ks1",
    threads: [threads.textiles],
    lessons: [
      [
        "the-qualities-of-different-textiles",
        "The qualities of different textiles",
      ],
      ["exploring-weaving-techniques", "Exploring weaving techniques"],
      ["circular-weaving", "Circular weaving"],
      ["design-an-underwater-weaving", "Design an underwater weaving"],
      [
        "weaving-using-everyday-objects-as-a-frame",
        "Weaving using everyday objects as a frame",
      ],
      ["embellish-and-evaluate", "Embellish and evaluate"],
    ],
  },
  {
    slug: "the-seasons-painting-and-colour-mixing",
    title: "The seasons: painting and colour mixing",
    year: "1",
    keystage_slug: "ks1",
    threads: [threads.paint],
    lessons: [
      [
        "mixing-secondary-colours-spring-greens",
        "Mixing secondary colours: spring greens",
      ],
      [
        "mixing-secondary-colours-autumn-oranges",
        "Mixing secondary colours: autumn oranges",
      ],
      [
        "mixing-secondary-colours-summer-purples",
        "Mixing secondary colours: summer purples",
      ],
      ["hot-and-cold-colours", "Hot and cold colours"],
      [
        "paint-the-seasons-plan-a-colourful-work",
        "Paint the seasons: plan a colourful work",
      ],
      ["painting-the-seasons", "Painting the seasons"],
    ],
  },
  {
    slug: "create-a-flower-garden-introducing-the-7-elements-of-art",
    title: "Create a flower garden: introducing the 7 elements of art",
    year: "1",
    keystage_slug: "ks1",
    threads: [threads.digital, threads.draw, threads.paint, threads.sculpt],
    lessons: [
      ["drawing-flowers-shape-and-line", "Drawing flowers: shape and line"],
      ["make-flower-sculptures-texture", "Make flower sculptures: texture"],
      ["tonal-flowers", "Tonal flowers"],
      ["colour-mixing-for-the-garden", "Colour mixing for the garden"],
      [
        "print-and-pattern-with-vegetables",
        "Print and pattern with vegetables",
      ],
      [
        "combine-elements-and-create-a-flower-garden",
        "Combine elements and create a flower garden",
      ],
    ],
  },
  {
    slug: "moon-and-space-drawing-and-mixed-media",
    title: "Moon and space: drawing and mixed media",
    year: "1",
    keystage_slug: "ks1",
    threads: [threads.draw, threads.print],
    lessons: [
      ["draw-the-moon", "Draw the moon"],
      ["create-a-chalk-planet", "Create a chalk planet"],
      ["chalk-prints", "Chalk prints"],
      [
        "make-decorative-paper-using-marbling-techniques",
        "Make decorative paper using marbling techniques",
      ],
      [
        "create-planets-and-stars-using-collage-papers",
        "Create planets and stars using collage papers",
      ],
      [
        "create-a-space-inspired-composition",
        "Create a space inspired composition",
      ],
    ],
  },
  {
    slug: "my-world-art-and-nature",
    title: "My world: art and nature",
    year: "1",
    keystage_slug: "ks1",
    threads: [],
    lessons: [
      ["paint-a-walking-line", "Paint a walking line"],
      ["make-a-clay-picture", "Make a clay picture"],
      ["art-with-music-and-colour", "Art with music and colour"],
      [
        "print-a-sea-pattern-on-cloth-stories-in-indigo",
        "Print a sea pattern on cloth – stories in indigo",
      ],
    ],
  },
  {
    slug: "i-am-beautiful-drawing-and-mixed-media",
    title: "I am beautiful: drawing and mixed media",
    year: "2",
    order: 1,
    keystage_slug: "ks1",
    threads: [
      threads.collage,
      threads.digital,
      threads.draw,
      threads.print,
      threads.sculpt,
    ],
    lessons: [
      ["profile-portraits-in-art", "Profile portraits in art"],
      ["draw-a-profile-portrait", "Draw a profile portrait"],
      [
        "take-and-edit-a-portrait-photograph",
        "Take and edit a portrait photograph",
      ],
      ["create-an-identity-mood-board", "Create an identity mood board"],
      ["make-a-print-profile-portrait", "Make a print profile portrait"],
      [
        "relief-sculpture-profile-portrait",
        "Relief sculpture profile portrait",
      ],
    ],
  },
  {
    slug: "our-spaces-drawing-and-printing",
    title: "Our spaces: drawing and printing",
    year: "2",
    order: 2,
    keystage_slug: "ks1",
    threads: [threads.draw, threads.paint, threads.print],
    lessons: [
      [
        "drawing-and-painting-my-dream-building",
        "Drawing and painting my dream building",
      ],
      ["drawing-buildings-using-charcoal", "Drawing buildings using charcoal"],
      ["drawing-like-an-architect", "Drawing like an architect"],
      ["sustainable-architecture", "Sustainable architecture"],
      [
        "design-and-build-a-home-using-recycled-materials",
        "Design and build a home using recycled materials",
      ],
      ["make-a-monoprint-of-a-building", "Make a monoprint of a building"],
    ],
  },
  {
    slug: "me-myself-and-others-clay-sculpture",
    title: "Me, myself and others: clay sculpture",
    year: "2",
    order: 3,
    keystage_slug: "ks1",
    threads: [threads.digital, threads.draw, threads.print, threads.sculpt],
    lessons: [
      ["representing-relationships", "Representing relationships"],
      ["connections-through-photography", "Connections through photography"],
      ["people-that-are-important-to-me", "People that are important to me"],
      ["digital-printing", "Digital printing"],
      ["creating-an-armature-figure", "Creating an armature figure"],
      ["sculpting-myself", "Sculpting Myself"],
    ],
  },
  {
    slug: "paradise-island-drawing-and-sculpture",
    title: "Paradise island: drawing and sculpture",
    year: "2",
    order: 4,
    keystage_slug: "ks1",
    threads: [threads.draw, threads.sculpt],
    lessons: [
      ["imaginative-memory-drawing", "Imaginative memory drawing"],
      [
        "respond-to-artists-visions-of-paradise",
        "Respond to artists' visions of paradise",
      ],
      [
        "invent-a-collaborative-paradise-island",
        "Invent a collaborative paradise island",
      ],
      ["construct-a-paradise-island-base", "Construct a paradise island base"],
      [
        "make-a-papier-mache-paradise-island",
        "Make a papier-maché paradise island",
      ],
      [
        "decorate-a-papier-mache-paradise-island",
        "Decorate a papier-mâché paradise island",
      ],
    ],
  },
  {
    slug: "reclaimed-materials-drawing-and-sculpture",
    title: "Reclaimed materials: drawing and sculpture",
    year: "2",
    order: 7,
    keystage_slug: "ks1",
    threads: [threads.draw, threads.sculpt],
    lessons: [
      [
        "respond-to-nocturnal-animals-through-modelling-materials",
        "Respond to nocturnal animals through modelling materials",
      ],
      ["make-a-silhouette-scene", "Make a silhouette scene"],
      ["create-a-silhouette-plaque", "Create a silhouette plaque"],
      [
        "sculpture-make-a-simple-clay-animal",
        "Sculpture: make a simple clay animal",
      ],
      [
        "create-a-background-using-reclaimed-materials",
        "Create a background using reclaimed materials",
      ],
      [
        "reclaimed-materials-finalising-a-mixed-media-piece",
        "Reclaimed materials: finalising a mixed-media piece",
      ],
    ],
  },
  {
    slug: "frank-bowling-map-paintings",
    title: "Maps to explore identity, journeys, and imagination.",
    year: "2",
    order: 8,
    keystage_slug: "ks1",
    threads: [threads.paint, threads.print],
    lessons: [
      ["maps-as-art", "Maps as art"],
      ["personal-geography", "Personal geography"],
      ["places-and-migration", "Places and migration"],
      ["abstract-expression", "Abstract expression"],
      ["layering-and-mixed-media", "Layering and mixed-media"],
    ],
  },
  {
    slug: "art-that-travels-stories-land-and-journeys",
    title: "Art that travels: stories, land and journeys",
    year: "2",
    order: 9,
    keystage_slug: "ks1",
    threads: [],
    lessons: [
      ["cutting-stories-with-paper", "Cutting stories with paper"],
      ["create-a-history-map", "Create a history map"],
      [
        "clay-travellers-figures-from-the-silk-road",
        "Clay travellers: figures from the Silk Road",
      ],
      [
        "collage-sails-pattern-and-identity",
        "Collage sails: pattern and identity",
      ],
    ],
  },
  {
    slug: "the-rainforest-drawing-and-painting",
    title: "The Rainforest: drawing and painting",
    year: "3",
    order: 1,
    keystage_slug: "ks2",
    threads: [threads.collage, threads.draw, threads.paint],
    lessons: [
      [
        "artists-who-use-the-rainforest-as-inspiration-for-their-artwork",
        "Artists who use the rainforest as inspiration for their artwork",
      ],
      ["make-frottage-leaf-studies", "Make frottage leaf studies"],
      [
        "collage-skills-using-the-rainforest-as-inspiration",
        "Collage skills using the rainforest as inspiration",
      ],
      [
        "draw-the-rainforest-studies-of-plants-and-leaves-20895",
        "Draw the rainforest: studies of plants and leaves",
      ],
      [
        "explore-the-shades-textures-and-colours-of-a-rainforest",
        "Explore the shades, textures and colours of a rainforest",
      ],
      ["paint-a-rainforest", "Paint a rainforest"],
    ],
  },
  {
    slug: "monsters-sculpture-and-digital-design",
    title: "Monsters: sculpture and digital design",
    year: "3",
    order: 2,
    keystage_slug: "ks2",
    threads: [threads.design, threads.digital, threads.sculpt],
    lessons: [
      ["monsters-in-myths-and-film", "Monsters in myths and film"],
      ["design-a-monster", "Design a monster"],
      ["plan-a-monster-animation", "Plan a monster animation"],
      ["make-a-modelling-clay-monster", "Make a modelling clay monster"],
      [
        "make-your-monster-move-stop-motion-animation",
        "Make your monster move - stop motion animation",
      ],
      [
        "edit-and-complete-a-stop-motion-animation",
        "Edit and complete a stop motion animation",
      ],
    ],
  },
  {
    slug: "creature-construction-sculpture",
    title: "Creature Construction: sculpture",
    year: "3",
    order: 3,
    keystage_slug: "ks2",
    threads: [threads.draw, threads.sculpt],
    lessons: [
      [
        "sketchbook-research-artists-who-have-assembled-materials-to-make-sculpture",
        "Sketchbook research: artists who have assembled materials to make sculpture",
      ],
      [
        "sketchbook-research-insect-animal-and-bird-studies-and-designs",
        "Sketchbook research: insect, animal and bird studies and designs",
      ],
      ["sculpture-make-a-maquette", "Sculpture: make a maquette"],
      [
        "select-and-assemble-recyclable-materials-to-make-a-creature",
        "Select and assemble recyclable materials to make a creature",
      ],
      [
        "sculpture-refine-and-finish-creature-creations",
        "Sculpture: refine and finish creature creations",
      ],
      [
        "make-a-tonal-study-of-a-sculpture",
        "Make a tonal study of a sculpture",
      ],
    ],
  },
  {
    slug: "insects-drawing-and-printmaking",
    title: "Insects: drawing and printmaking",
    year: "3",
    order: 4,
    keystage_slug: "ks2",
    threads: [threads.draw, threads.print],
    lessons: [
      [
        "draw-and-observe-insects-in-detail",
        "Draw and observe insects in detail",
      ],
      [
        "refine-and-prepare-drawings-for-print",
        "Refine and prepare drawings for print",
      ],
      ["insect-printmaking-monoprint", "Insect printmaking: monoprint"],
      ["insect-printmaking-block-print", "Insect printmaking: block print"],
      ["make-a-repeat-pattern-print", "Make a repeat pattern print"],
      ["insect-printmaking-chine-colle", "Insect printmaking: Chine collé"],
    ],
  },
  {
    slug: "recycled-robots-drawing-and-sculpture",
    title: "Recycled robots: drawing and sculpture",
    year: "3",
    order: 5,
    keystage_slug: "ks2",
    threads: [threads.digital, threads.draw, threads.sculpt],
    lessons: [
      ["research-robots-in-art", "Research robots in art"],
      ["design-a-robot", "Design a robot"],
      ["create-a-maquette-of-a-robot", "Create a maquette of a robot"],
      [
        "sculpt-a-robot-using-recyclable-materials",
        "Sculpt a robot using recyclable materials",
      ],
      [
        "refine-and-evaluate-a-robot-sculpture",
        "Refine and evaluate a robot sculpture",
      ],
      [
        "make-a-tonal-study-of-a-robot-sculpture",
        "Make a tonal study of a robot sculpture",
      ],
    ],
  },
  {
    slug: "perfect-patterns-drawing-and-design",
    title: "Perfect Patterns: drawing and design",
    year: "3",
    order: 6,
    keystage_slug: "ks2",
    threads: [threads.design, threads.draw],
    lessons: [
      ["patterns-in-nature", "Patterns in nature"],
      ["investigating-patterns-in-art", "Investigating patterns in art"],
      [
        "creating-a-pattern-using-a-square-grid",
        "Creating a pattern using a square grid",
      ],
      ["create-a-kaleidoscope-pattern", "Create a kaleidoscope pattern"],
      ["design-and-make-a-pattern-motif", "Design and make a pattern motif"],
      [
        "print-a-repeat-pattern-using-a-motif",
        "Print a repeat pattern using a motif",
      ],
    ],
  },
  {
    slug: "imagined-spaces-and-shared-stories",
    title: "Imagined spaces and shared stories",
    year: "3",
    order: 7,
    keystage_slug: "ks2",
    threads: [],
    lessons: [
      [
        "charcoal-worlds-draw-smudge-imagine",
        "Charcoal worlds: draw, smudge, imagine",
      ],
      [
        "balance-and-print-telling-stories-with-everyday-things",
        "Balance and print: telling stories with everyday things",
      ],
      [
        "art-installation-sculpture-you-can-walk-through",
        "Art installation: sculpture you can walk through",
      ],
      [
        "clay-landscapes-hand-building-towers-together",
        "Clay landscapes: hand building towers together",
      ],
    ],
  },
  {
    slug: "architecture-drawing-and-3d-design",
    title: "Architecture: drawing and 3D design",
    year: "4",
    order: 1,
    keystage_slug: "ks2",
    threads: [threads.design, threads.digital, threads.draw, threads.sculpt],
    lessons: [
      ["investigate-an-architect", "Investigate an architect"],
      [
        "draw-buildings-using-simple-perspective",
        "Draw buildings using simple perspective",
      ],
      ["tonally-shade-architecture", "Tonally shade architecture"],
      [
        "develop-a-collaborative-group-design",
        "Develop a collaborative group design",
      ],
      ["make-an-architectural-3d-model", "Make an architectural 3D model"],
      ["present-a-group-design-proposal", "Present a group design proposal"],
    ],
  },
  {
    slug: "views-of-a-local-landmark-ceramics",
    title: "Views of a local landmark: ceramics",
    year: "4",
    order: 2,
    keystage_slug: "ks2",
    threads: [threads.digital, threads.draw, threads.sculpt],
    lessons: [
      ["photograph-a-local-landmark", "Photograph a local landmark"],
      [
        "research-and-photograph-a-local-landmark",
        "Research and photograph a local landmark",
      ],
      [
        "design-a-local-landmark-low-relief-tile",
        "Design a local landmark low relief tile",
      ],
      [
        "create-a-low-relief-ceramic-tile-trace-and-transfer-a-design",
        "Create a low relief ceramic tile: trace and transfer a design",
      ],
      [
        "create-a-low-relief-ceramic-tile-transfer-and-carve",
        "Create a low relief ceramic tile: transfer and carve",
      ],
      [
        "create-a-low-relief-ceramic-tile-decorate-and-evaluate",
        "Create a low relief ceramic tile: decorate and evaluate",
      ],
    ],
  },
  {
    slug: "local-landscape-painting",
    title: "Local landscape : painting",
    year: "4",
    order: 3,
    keystage_slug: "ks2",
    threads: [threads.digital, threads.draw, threads.paint],
    lessons: [
      [
        "photograph-a-landscape-in-your-local-area",
        "Photograph a landscape in your local area",
      ],
      [
        "analyse-a-local-landscape-through-the-formal-elements",
        "Analyse a local landscape through the formal elements",
      ],
      [
        "explore-a-variety-of-painting-techniques",
        "Explore a variety of painting techniques",
      ],
      [
        "identifying-and-applying-the-influence-of-other-artists",
        "Identifying and applying the influence of other artists",
      ],
      [
        "lay-the-foundations-for-a-local-landscape-painting",
        "Lay the foundations for a local landscape painting",
      ],
      [
        "realise-the-details-of-a-local-landscape-painting",
        "Realise the details of a local landscape painting",
      ],
    ],
  },
  {
    slug: "dream-portraits-drawing-and-digital-design",
    title: "Dream portraits: drawing and digital design",
    year: "4",
    order: 4,
    keystage_slug: "ks2",
    threads: [threads.collage, threads.digital, threads.draw],
    lessons: [
      ["art-about-dreams", "Art about dreams"],
      [
        "illustrate-a-piece-of-text-about-dreams",
        "Illustrate a piece of text about dreams",
      ],
      [
        "make-a-portrait-of-a-sleeping-person",
        "Make a portrait of a sleeping person",
      ],
      [
        "add-tone-to-your-sleeping-portrait",
        "Add tone to your sleeping portrait",
      ],
      ["surreal-dreamscape-collage", "Surreal dreamscape collage"],
      ["design-a-digital-dreamscape", "Design a digital dreamscape"],
    ],
  },
  {
    slug: "hidden-worlds-drawing-and-mixed-media",
    title: "Hidden worlds: collage and mixed media",
    year: "4",
    order: 5,
    keystage_slug: "ks2",
    threads: [threads.collage, threads.draw, threads.paint],
    lessons: [
      [
        "observe-and-record-microorganisms",
        "Observe and record microorganisms",
      ],
      ["tonal-studies-of-microorganisms", "Tonal studies of microorganisms"],
      [
        "scrap-fabric-microrganism-collage",
        "Scrap fabric microrganism collage",
      ],
      [
        "monoprint-onto-a-collaged-surface",
        "Monoprint onto a collaged surface",
      ],
      [
        "creating-monoprinted-papers-using-different-textures-and-surfaces",
        "Creating monoprinted papers using different textures and surfaces",
      ],
      ["make-an-abstract-composition", "Make an abstract composition"],
    ],
  },
  {
    slug: "future-fossils-drawing-and-sculpture",
    title:
      "Recording, noticing, and caring: responding to nature and the planet",
    year: "4",
    order: 6,
    keystage_slug: "ks2",
    threads: [threads.draw, threads.sculpt],
    lessons: [
      [
        "draw-fossils-in-an-abstract-style",
        "Drawing natural forms in an abstract style",
      ],
      [
        "an-artists-response-to-plastic-waste",
        "An artist's response to plastic waste",
      ],
      [
        "take-a-high-quality-photo-using-a-lightbox",
        "Recording environmental textures",
      ],
      [
        "future-fossils-discussion-and-sketchbook-work",
        "Art that shows nature’s resilience",
      ],
      ["make-a-future-fossil-sculpture", "Imagining a better future"],
    ],
  },
  {
    slug: "clothes-and-culture-wearable-art",
    title: "Clothes and culture: wearable art",
    year: "4",
    order: 7,
    keystage_slug: "ks2",
    threads: [],
    lessons: [
      [
        "wrapping-a-sculpture-hidden-stories",
        "Wrapping a sculpture: hidden stories",
      ],
      [
        "masque-sculpture-clothes-and-messages",
        "Masque: sculpture, clothes and messages",
      ],
      ["clay-beads-meanings-and-patterns", "Clay beads: meanings and patterns"],
      [
        "printing-symbols-banners-and-identity",
        "Printing symbols: banners and identity",
      ],
    ],
  },
  {
    slug: "lettering-graphic-design",
    title: "Lettering: graphic design",
    year: "5",
    order: 1,
    keystage_slug: "ks2",
    threads: [threads.design, threads.digital, threads.draw, threads.print],
    lessons: [
      [
        "graphic-design-the-art-of-letters",
        "Graphic design: the art of letters",
      ],
      ["create-a-concrete-poem", "Create a concrete poem"],
      ["practise-calligraphic-techniques", "Practise calligraphic techniques"],
      [
        "learn-to-draw-typographic-letter-forms",
        "Learn to draw typographic letter forms",
      ],
      ["design-an-expressive-letter-form", "Design an expressive letter form"],
      [
        "create-expressive-typographic-work",
        "Create  expressive typographic work",
      ],
    ],
  },
  {
    slug: "photography-and-painting-facial-expressions-in-portraiture",
    title: "Photography and painting: facial expressions in portraiture",
    year: "5",
    order: 2,
    keystage_slug: "ks2",
    threads: [threads.digital, threads.draw, threads.paint],
    lessons: [
      [
        "digital-photography-creating-a-series-of-facial-expression-photographs",
        "Digital photography: creating a series of facial expression photographs",
      ],
      [
        "investigate-facial-expressions-in-portraits",
        "Investigate facial expressions in portraits",
      ],
      [
        "analyse-a-facial-expression-through-drawing",
        "Analyse a facial expression through drawing",
      ],
      [
        "drawing-use-tone-and-colour-for-facial-expressions",
        "Drawing: use tone and colour for facial expressions",
      ],
      [
        "painting-the-foundations-of-a-facial-expression",
        "Painting: the foundations of a facial expression",
      ],
      [
        "painting-finalising-a-facial-expression-painting",
        "Painting: finalising a facial expression painting",
      ],
    ],
  },
  {
    slug: "sculpture-make-a-mask",
    title: "Sculpture: make a mask",
    year: "5",
    order: 3,
    keystage_slug: "ks2",
    threads: [threads.draw, threads.sculpt],
    lessons: [
      [
        "mask-designs-research-and-mood-board",
        "Mask designs: research and mood board",
      ],
      ["design-a-mask-using-sources-28492", "Design a mask using sources"],
      [
        "sculpture-card-construction-techniques",
        "Sculpture: card construction techniques",
      ],
      ["creating-a-mask-shape", "Creating a mask shape"],
      ["mask-construction-using-modroc", "Mask construction using modroc"],
      [
        "surface-decoration-and-completion-of-a-mask",
        "Surface decoration and completion of a mask",
      ],
    ],
  },
  {
    slug: "drawing-and-sculpture-self-identity",
    title: "Me in a box: drawing and sculpture",
    year: "5",
    order: 4,
    keystage_slug: "ks2",
    threads: [threads.draw, threads.sculpt],
    lessons: [
      [
        "draft-a-self-portrait-concrete-poem",
        "Draft a self-portrait concrete poem",
      ],
      [
        "use-monoprinting-to-create-a-self-portrait",
        "Use monoprinting to create a self-portrait",
      ],
      ["create-an-art-box", "Create an art box"],
      ["plan-for-an-assemblage-sculpture", "Plan for an assemblage sculpture"],
      ["assemblage-interior-box-design", "Assemblage: interior box design"],
      ["assemblage-exterior-box-design", "Assemblage: exterior box design"],
    ],
  },
  {
    slug: "abstract-art-drawing-painting-and-textiles",
    title: "Abstract art: drawing, printing and textiles",
    year: "5",
    order: 5,
    keystage_slug: "ks2",
    threads: [threads.collage, threads.draw, threads.paint, threads.textiles],
    lessons: [
      ["exploring-abstract-art", "Exploring abstract art"],
      ["devise-a-mark-making-toolkit", "Devise a mark-making toolkit"],
      ["create-an-abstract-composition", "Create an abstract composition"],
      [
        "make-an-abstract-print-using-a-paper-cut-technique",
        "Make an abstract print using a paper-cut technique",
      ],
      ["design-an-abstract-textile-panel", "Design an abstract textile panel"],
      ["make-an-abstract-felt-panel", "Make an abstract felt panel"],
    ],
  },
  {
    slug: "ceramics-cake-culture",
    title: "Ceramics: cake culture",
    year: "5",
    order: 6,
    keystage_slug: "ks2",
    threads: [threads.draw, threads.paint, threads.sculpt],
    lessons: [
      [
        "drawing-observe-and-draw-cakes-using-charcoal",
        "Drawing: observe and draw cakes using charcoal",
      ],
      [
        "sketching-and-designing-a-celebration-cake",
        "Sketching and designing a celebration cake",
      ],
      [
        "experimenting-with-clay-for-a-cake-sculpture",
        "Experimenting with clay for a cake sculpture",
      ],
      [
        "experiment-with-coil-and-pinch-pot-techniques",
        "Experiment with coil and pinch pot techniques",
      ],
      ["build-a-clay-celebration-cake", "Build a clay celebration cake"],
      [
        "ceramics-finalising-a-cake-inspired-creation",
        "Ceramics: finalising a cake inspired creation",
      ],
    ],
  },
  {
    slug: "art-for-change-visual-voices",
    title: "Art for change: visual voices",
    year: "5",
    order: 7,
    keystage_slug: "ks2",
    threads: [],
    lessons: [
      [
        "unweaving-wrapping-transforming-textile-sculpture",
        "Unweaving, wrapping, transforming: textile sculpture",
      ],
      [
        "cut-colour-speak-pop-art-placards-for-protest",
        "Cut, colour, speak: Pop Art placards for protest",
      ],
      [
        "set-the-scene-collage-figure-and-symbol",
        "Set the scene: collage, figure and symbol",
      ],
      [
        "shadow-stories-silhouette-clay-and-light",
        "Shadow stories: silhouette, clay and light",
      ],
    ],
  },
  {
    slug: "street-art-digital-and-new-media",
    title: "Street Art: digital and new media",
    year: "6",
    order: 1,
    keystage_slug: "ks2",
    threads: [threads.design, threads.digital, threads.print],
    lessons: [
      ["artists-who-create-street-art", "Artists who create street art"],
      [
        "sketching-street-art-and-designing-graffiti-letters",
        "Sketching street art and designing graffiti letters",
      ],
      [
        "developing-graffiti-letter-designs-using-digital-media",
        "Developing graffiti letter designs using digital media",
      ],
      [
        "exploring-social-messages-in-street-art",
        "Exploring social messages in street art",
      ],
      ["design-a-street-art-mural", "Design a street art mural"],
      [
        "use-digital-techniques-to-make-street-art-compositions",
        "Use digital techniques to make street art compositions",
      ],
    ],
  },
  {
    slug: "urban-life-drawing-and-design",
    title: "Urban Life: Drawing and design",
    year: "6",
    order: 2,
    keystage_slug: "ks2",
    threads: [threads.digital, threads.draw],
    lessons: [
      ["investigating-urban-design", "Investigating urban design"],
      [
        "researching-the-urban-environment",
        "Researching the urban environment",
      ],
      ["introduction-to-design-thinking", "Introduction to design thinking"],
      ["design-a-space-to-play", "Design a space to play"],
      [
        "design-a-space-for-urban-wildlife",
        "Design a space for urban wildlife",
      ],
      [
        "design-a-sustainable-transport-system",
        "Design a sustainable transport system",
      ],
    ],
  },
  {
    slug: "meaning-and-symbolism-in-art-drawing-and-painting",
    title: "Meaning and symbolism in art: drawing and painting",
    year: "6",
    order: 3,
    keystage_slug: "ks2",
    threads: [threads.collage, threads.draw, threads.paint],
    lessons: [
      [
        "symbolism-and-stories-in-art-craft-and-design",
        "Symbolism and stories in art, craft and design",
      ],
      [
        "drawing-create-a-character-for-a-story",
        "Drawing: create a character for a story",
      ],
      [
        "develop-understanding-of-symbolism-collect-and-draw-objects",
        "Develop understanding of symbolism: collect and draw objects",
      ],
      [
        "plan-a-story-artwork-including-character-and-objects",
        "Plan a story artwork including character and objects",
      ],
      [
        "develop-a-story-creating-a-scenic-composition",
        "Develop a story: creating a scenic composition",
      ],
      [
        "complete-a-story-artwork-colour-and-detail",
        "Complete a story artwork: colour and detail",
      ],
    ],
  },
  {
    slug: "war-and-conflict-in-art-textiles",
    title: "War and conflict in art: textiles",
    year: "6",
    order: 4,
    keystage_slug: "ks2",
    threads: [threads.collage, threads.draw, threads.paint, threads.textiles],
    lessons: [
      ["research-art-about-conflict", "Art about conflict"],
      [
        "develop-a-design-for-an-arpillera",
        "Develop a design for an arpillera",
      ],
      [
        "creating-templates-for-fabric-from-drawings",
        "Creating templates for fabric from drawings",
      ],
      ["stitch-an-arpillera", "Stitch an arpillera"],
      ["explore-needle-felting", "Explore needle felting"],
      [
        "evaluate-and-refine-your-arpillera",
        "Evaluate and refine your arpillera",
      ],
    ],
  },
  {
    slug: "new-pop-art-sculpture-and-mixed-media",
    title: "New Pop Art: sculpture and mixed-media",
    year: "6",
    order: 6,
    keystage_slug: "ks2",
    threads: [threads.digital, threads.sculpt],
    lessons: [
      ["the-history-of-pop-art", "The history of Pop Art"],
      ["pop-art-in-depth-artist-study", "Pop Art: in depth artist study"],
      [
        "pop-art-finding-sources-and-researching-an-idea",
        "Pop Art: finding sources and researching an idea",
      ],
      [
        "sketchbook-idea-development-thinking-through-sketching",
        "Idea development: thinking through sketching",
      ],
      ["develop-a-pop-art-piece", "Develop a Pop Art piece"],
      ["pop-art-realise-a-final-outcome", "Pop Art: realise a final outcome"],
    ],
  },
  {
    slug: "creative-careers-critical-and-contextual",
    title: "Creative careers: critical and contextual",
    year: "6",
    order: 7,
    keystage_slug: "ks2",
    threads: [
      threads.collage,
      threads.design,
      threads.digital,
      threads.draw,
      threads.paint,
      threads.print,
      threads.sculpt,
      threads.textiles,
    ],
    lessons: [
      ["festivals-from-around-the-world", "Festivals from around the world"],
      [
        "creative-careers-graphic-designer",
        "Creative careers: graphic designer",
      ],
      ["creative-careers-content-creator", "Creative careers: content creator"],
      [
        "creative-careers-fashion-designer",
        "Creative careers: fashion designer",
      ],
      ["creative-careers-makeup-artist", "Creative careers: makeup artist"],
      ["creative-careers-games-designer", "Creative careers: games designer"],
    ],
  },
  {
    slug: "charting-self-exploring-portrait-and-identity",
    title: "Charting self: exploring portrait and identity",
    year: "6",
    order: 8,
    keystage_slug: "ks2",
    threads: [],
    lessons: [
      [
        "painting-a-portrait-with-colour-and-feeling",
        "Painting a portrait with colour and feeling",
      ],
      [
        "layers-and-symbols-surface-texture-and-identity",
        "Layers and symbols: surface, texture and identity",
      ],
      ["patterns-in-medieval-art", "Patterns in medieval art"],
      [
        "raised-portraits-representation-through-dots-and-relief",
        "Raised portraits: representation through dots and relief",
      ],
    ],
  },
];

export const artPrimaryProps = createProgrammeProps({
  subjectSlug: "art",
  subjectTitle: "Art and design",
  phaseSlug: "primary",
  unitDefaults: {
    pathway: null,
    pathway_slug: null,
    subjectcategories: [],
    cycle: "2",
    features: {
      national_curriculum_content: true,
    },
    parent_programme_features: {
      cycle: 2,
      unit_description: true,
      prior_knowledge_requirements: true,
      subject_phase_parent_programme: true,
    },
    actions: null,
  },
  units,
  subjectPhaseSanityData: {
    id: "5ebe93d2-c789-4f48-a971-1aabb9e7693a",
    slug: "art-primary",
    bodyCopy:
      "Our skill-building art and design curriculum helps pupils explore materials, techniques and ideas – supporting creativity, confidence and self-expression for every pupil.",
    bullets: [
      "National curriculum aligned",
      "Sequenced, flexible, adaptable",
      "Multiple perspectives",
      "Range of media and artists",
    ],
  },
  overrides: {
    ks4Options: [],
    fileSizes: [
      {
        downloadId: "curriculumPlan",
        size: 838135,
        tier: null,
        childSubject: null,
      },
      {
        downloadId: "nationalCurriculum",
        size: 24967,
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
          size: 1054729,
          url: "https://cdn.sanity.io/files/cuvjke51/production/b47c08bf506f1423f9bbda1fb93fcdf6a0d7bce1.pdf",
        },
      },
      commonQuestions: {
        asset: {
          extension: "pdf",
          size: 2037644,
          url: "https://cdn.sanity.io/files/cuvjke51/production/43f44c02a051f6683ab7da619de2dd8ba2c11fd5.pdf",
        },
      },
      equipmentList: null,
    },
    mvRefreshTime: 1797897608578,
  },
});
