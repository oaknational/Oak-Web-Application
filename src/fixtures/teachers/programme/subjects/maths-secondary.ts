import {
  createProgrammeProps,
  type CompactUnit,
} from "../createProgrammeProps";

const threads = {
  number: {
    title: "Number",
    slug: "number",
    order: 1,
  },
  probability: {
    title: "Probability",
    slug: "probability",
    order: 1,
  },
  algebra: {
    title: "Algebra",
    slug: "algebra",
    order: 2,
  },
  statistics: {
    title: "Statistics",
    slug: "statistics",
    order: 2,
  },
  ratioAndProportion: {
    title: "Ratio and Proportion",
    slug: "ratio-and-proportion",
    order: 3,
  },
  geometryAndMeasure: {
    title: "Geometry and Measure",
    slug: "geometry-and-measure",
    order: 4,
  },
};

const units: CompactUnit[] = [
  {
    slug: "place-value",
    title: "Place value",
    year: "7",
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.number],
    lessons: [
      [
        "checking-understanding-of-place-value-in-integers",
        "Checking understanding of place value in integers",
      ],
      [
        "securing-understanding-of-place-value-in-integers",
        "Securing understanding of place value in integers",
      ],
      [
        "deepening-understanding-of-place-value-in-integers",
        "Deepening understanding of place value in integers",
      ],
      [
        "exponential-and-fractional-column-headings",
        "Exponential and fractional column headings",
      ],
      ["place-value-in-decimals", "Place value in decimals"],
      [
        "checking-understanding-of-place-value-in-metric-units",
        "Checking understanding of place value in metric units",
      ],
      [
        "securing-understanding-of-place-value-in-metric-units",
        "Securing understanding of place value in metric units",
      ],
      ["place-value-in-imperial-units", "Place value in imperial units"],
      [
        "checking-understanding-of-ordering-and-comparing-numbers",
        "Checking understanding of ordering and comparing numbers",
      ],
      [
        "securing-understanding-of-ordering-and-comparing-numbers",
        "Securing understanding of ordering and comparing numbers",
      ],
      ["problem-solving-with-place-value", "Problem solving with place value"],
    ],
  },
  {
    slug: "properties-of-number-factors-multiples-squares-and-cubes",
    title: "Properties of number: factors, multiples, squares and cubes",
    year: "7",
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.number],
    lessons: [
      [
        "checking-understanding-of-factors-multiples-squares-and-cubes",
        "Checking understanding of factors, multiples, squares and cubes",
      ],
      [
        "securing-understanding-of-factors-multiples-squares-and-cubes",
        "Securing understanding of factors, multiples, squares and cubes",
      ],
      ["listing-multiples", "Listing multiples"],
      ["divisibility-tests-for-2-and-3", "Divisibility tests for 2 and 3"],
      ["divisibility-tests-for-6-and-9", "Divisibility tests for 6 and 9"],
      ["divisibility-tests-for-5-and-10", "Divisibility tests for 5 and 10"],
      ["divisibility-tests-for-4-and-8", "Divisibility tests for 4 and 8"],
      ["square-and-cube-numbers", "Square and cube numbers"],
      ["square-and-cube-roots", "Square and cube roots"],
      ["power-notation", "Power notation"],
      [
        "powers-and-roots-using-a-calculator",
        "Powers and roots using a calculator",
      ],
      ["listing-factors", "Listing factors"],
      [
        "checking-understanding-of-prime-numbers",
        "Checking understanding of prime numbers",
      ],
      [
        "expressing-an-integer-as-a-product-of-its-prime-factors",
        "Expressing an integer as a product of its prime factors",
      ],
      [
        "calculating-integers-from-their-prime-factor-expressions",
        "Calculating integers from their prime factor expressions",
      ],
      ["highest-common-factor", "Highest common factor"],
      ["lowest-common-multiple", "Lowest common multiple"],
      ["hcf-or-lcm", "HCF or LCM"],
      [
        "problem-solving-with-factors-multiples-squares-and-cubes",
        "Problem solving with factors, multiples, squares and cubes",
      ],
    ],
  },
  {
    slug: "arithmetic-procedures-with-integers-and-decimals",
    title: "Arithmetic procedures with integers and decimals",
    year: "7",
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    planned_number_of_lessons: 19,
    threads: [threads.number],
    lessons: [
      [
        "checking-understanding-of-arithmetic-procedures-with-integers-and-decimals",
        "Checking understanding of arithmetic procedures with integers and decimals",
      ],
      [
        "securing-understanding-of-arithmetic-procedures-with-integers-and-decimals",
        "Securing understanding of arithmetic procedures with integers and decimals",
      ],
      [
        "checking-and-securing-understanding-of-negative-numbers-in-context",
        "Checking and securing understanding of negative numbers in context",
      ],
      [
        "addition-of-positive-and-negative-integers",
        "Addition of positive and negative integers",
      ],
      [
        "subtraction-of-positive-and-negative-integers",
        "Subtraction of positive and negative integers",
      ],
      [
        "checking-and-securing-understanding-of-written-addition-and-subtraction-strategies",
        "Checking and securing understanding of written addition and subtraction strategies",
      ],
      [
        "checking-and-securing-understanding-of-multiplication-and-division",
        "Checking and securing understanding of multiplication and division",
      ],
      [
        "multiplication-and-division-where-only-one-value-is-negative",
        "Multiplication and division where only one value is negative",
      ],
      [
        "multiplication-and-division-where-two-or-more-values-are-negative",
        "Multiplication and division where two or more values are negative",
      ],
      [
        "simplifying-multiplication-and-division-using-multiples-of-10",
        "Simplifying multiplication and division using multiples of 10",
      ],
      ["multiplying-with-decimals", "Multiplying with decimals"],
      ["dividing-with-decimals", "Dividing with decimals"],
      [
        "priority-of-operations-with-positive-integers",
        "Priority of operations with positive integers",
      ],
      [
        "priority-of-operations-with-positive-and-negative-integers-and-decimals",
        "Priority of operations with positive and negative integers and decimals",
      ],
      [
        "using-the-associative-commutative-and-distributive-laws-together",
        "Using the associative, commutative and distributive laws together",
      ],
      [
        "using-your-calculator-efficiently",
        "Using your calculator efficiently",
      ],
      [
        "problem-solving-with-integers-and-decimals",
        "Problem solving with integers and decimals",
      ],
    ],
  },
  {
    slug: "expressions-and-equations",
    title: "Expressions and equations",
    year: "7",
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.algebra],
    lessons: [
      [
        "checking-understanding-of-expressions-and-equations",
        "Checking understanding of expressions and equations",
      ],
      [
        "securing-understanding-of-expressions-and-equations",
        "Securing understanding of expressions and equations",
      ],
      [
        "representing-a-generalised-number",
        "Representing a generalised number",
      ],
      ["algebraic-notation", "Algebraic notation"],
      ["algebraic-terminology", "Algebraic terminology"],
      [
        "representing-an-unknown-or-variable",
        "Representing an unknown or variable",
      ],
      ["generalised-algebraic-statements", "Generalised algebraic statements"],
      ["substituting-particular-values", "Substituting particular values"],
      ["like-terms", "Like terms"],
      [
        "simplifying-by-collecting-like-terms",
        "Simplifying by collecting like terms",
      ],
      [
        "multiplying-an-expression-by-a-constant",
        "Multiplying an expression by a constant",
      ],
      [
        "multiplying-an-expression-by-a-term",
        "Multiplying an expression by a term",
      ],
      [
        "multiplying-and-simplifying-with-multiple-expressions",
        "Multiplying and simplifying with multiple expressions",
      ],
      [
        "simplifying-before-multiplying-with-multiple-expressions",
        "Simplifying before multiplying with multiple expressions",
      ],
      [
        "highest-common-factor-with-algebraic-terms",
        "Highest common factor with algebraic terms",
      ],
      ["factorising-expressions", "Factorising expressions"],
      [
        "problem-solving-with-expressions-and-equations",
        "Problem solving with expressions and equations",
      ],
    ],
  },
  {
    slug: "plotting-coordinates",
    title: "Plotting coordinates",
    year: "7",
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.algebra],
    lessons: [
      [
        "checking-understanding-of-plotting-coordinates",
        "Checking understanding of plotting coordinates",
      ],
      [
        "securing-understanding-of-plotting-coordinates",
        "Securing understanding of plotting coordinates",
      ],
      ["plotting-non-integer-coordinates", "Plotting non-integer coordinates"],
      [
        "plotting-coordinates-generated-from-a-rule",
        "Plotting coordinates generated from a rule",
      ],
      [
        "plotting-coordinates-generated-from-a-rule-using-technology",
        "Plotting coordinates generated from a rule using technology",
      ],
      ["plotting-a-relationship", "Plotting a relationship"],
      [
        "problem-solving-with-plotting-coordinates",
        "Problem solving with plotting coordinates",
      ],
    ],
  },
  {
    slug: "perimeter-and-area",
    title: "Perimeter and area",
    year: "7",
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.geometryAndMeasure],
    lessons: [
      [
        "checking-understanding-of-perimeter-and-area",
        "Checking understanding of perimeter and area",
      ],
      [
        "securing-understanding-of-perimeter-and-area",
        "Securing understanding of perimeter and area",
      ],
      [
        "finding-the-perimeter-of-polygons",
        "Finding the perimeter of polygons",
      ],
      [
        "calculating-missing-lengths-with-perimeter-of-polygons",
        "Calculating missing lengths with perimeter of polygons",
      ],
      [
        "perimeter-with-composite-rectilinear-shapes",
        "Perimeter with composite rectilinear shapes",
      ],
      ["area-of-a-triangle", "Area of a triangle"],
      [
        "using-the-formula-for-the-area-of-a-triangle",
        "Using the formula for the area of a triangle",
      ],
      [
        "area-of-composite-rectilinear-shapes",
        "Area of composite rectilinear shapes",
      ],
      [
        "calculating-missing-side-lengths-from-the-area-of-composite-rectilinear-shapes",
        "Calculating missing side lengths from the area of composite rectilinear shapes",
      ],
      ["area-of-a-trapezium", "Area of a trapezium"],
      [
        "calculating-missing-side-lengths-from-the-area-of-a-trapezium",
        "Calculating missing side lengths from the area of a trapezium",
      ],
      [
        "problem-solving-with-perimeter-and-area",
        "Problem solving with perimeter and area",
      ],
    ],
  },
  {
    slug: "comparing-and-ordering-fractions-and-decimals-positive-and-negative",
    title:
      "Comparing and ordering fractions and decimals (positive and negative)",
    year: "7",
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.number],
    lessons: [
      [
        "checking-and-securing-understanding-of-fractions",
        "Checking and securing understanding of fractions",
      ],
      [
        "the-identity-property-of-multiplication-and-division",
        "The identity property of multiplication and division",
      ],
      [
        "checking-and-securing-converting-improper-fractions-to-mixed-numbers",
        "Checking and securing converting improper fractions to mixed numbers",
      ],
      [
        "checking-and-securing-converting-mixed-numbers-to-improper-fractions",
        "Checking and securing converting mixed numbers to improper fractions",
      ],
      [
        "converting-fractions-to-terminating-decimals",
        "Converting fractions to terminating decimals",
      ],
      [
        "converting-fractions-to-recurring-decimals",
        "Converting fractions to recurring decimals",
      ],
      [
        "converting-terminating-decimals-to-fractions",
        "Converting terminating decimals to fractions",
      ],
      ["simplifying-fractions", "Simplifying fractions"],
      [
        "converting-fractions-with-technology",
        "Converting fractions with technology",
      ],
      [
        "limitations-of-technology-in-calculations",
        "Limitations of technology in calculations",
      ],
      ["ordering-negative-integers", "Ordering negative integers"],
      ["ordering-decimals", "Ordering decimals"],
      ["ordering-fractions-by-converting", "Ordering fractions by converting"],
      [
        "ordering-fractions-by-way-of-a-common-denominator",
        "Ordering fractions by way of a common denominator",
      ],
      [
        "ordering-fractions-in-different-ways",
        "Ordering fractions in different ways",
      ],
      [
        "ordering-positive-and-negative-fractions-and-decimals",
        "Ordering positive and negative fractions and decimals",
      ],
      ["between-numbers", "Between numbers"],
      [
        "problem-solving-with-fractions-and-decimals",
        "Problem solving with fractions and decimals",
      ],
    ],
  },
  {
    slug: "arithmetic-procedures-with-fractions",
    title: "Arithmetic procedures with fractions",
    year: "7",
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.number],
    lessons: [
      [
        "checking-understanding-of-addition-and-subtraction-with-fractions",
        "Checking understanding of addition and subtraction with fractions",
      ],
      [
        "securing-understanding-of-addition-and-subtraction-with-fractions",
        "Securing understanding of addition and subtraction with fractions",
      ],
      [
        "checking-understanding-of-multiplication-with-fractions",
        "Checking understanding of multiplication with fractions",
      ],
      [
        "securing-understanding-of-multiplication-with-fractions",
        "Securing understanding of multiplication with fractions",
      ],
      [
        "deepening-understanding-of-multiplication-with-fractions",
        "Deepening understanding of multiplication with fractions",
      ],
      [
        "checking-and-securing-dividing-a-fraction-by-a-whole-number",
        "Checking and securing dividing a fraction by a whole number",
      ],
      [
        "dividing-a-whole-number-by-a-fraction",
        "Dividing a whole number by a fraction",
      ],
      [
        "dividing-a-fraction-by-a-fraction",
        "Dividing a fraction by a fraction",
      ],
      [
        "priority-of-operations-with-positive-and-negative-integers-decimals-and-fractions",
        "Priority of operations with positive and negative integers, decimals and fractions",
      ],
      [
        "problem-solving-with-arithmetic-procedures-involving-fractions",
        "Problem solving with arithmetic procedures involving fractions",
      ],
    ],
  },
  {
    slug: "understanding-multiplicative-relationships-fractions-and-ratio",
    title: "Understanding multiplicative relationships: fractions and ratio",
    year: "7",
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.number, threads.ratioAndProportion],
    lessons: [
      [
        "checking-understanding-of-multiplicative-relationships",
        "Checking understanding of multiplicative relationships",
      ],
      [
        "securing-understanding-of-ratio-as-a-multiplicative-relationship",
        "Securing understanding of ratio as a multiplicative relationship",
      ],
      [
        "multiplicative-relationships-in-context",
        "Multiplicative relationships in context",
      ],
      [
        "expressing-multiplicative-relationships-as-ratios-and-fractions",
        "Expressing multiplicative relationships as ratios and fractions",
      ],
      ["multiplicative-relationships", "Multiplicative relationships"],
      [
        "equivalent-multiplicative-relationships",
        "Equivalent multiplicative relationships",
      ],
      [
        "representing-a-multiplicative-relationship",
        "Representing a multiplicative relationship",
      ],
      ["ratio-language-and-notation", "Ratio language and notation"],
      [
        "checking-and-securing-finding-a-fraction-of-a-given-amount",
        "Checking and securing finding a fraction of a given amount",
      ],
      [
        "deepening-understanding-with-fractions-of-a-given-amount",
        "Deepening understanding with fractions of a given amount",
      ],
      [
        "expressing-one-number-as-a-fraction-of-another",
        "Expressing one number as a fraction of another",
      ],
      [
        "dividing-a-quantity-into-a-given-ratio",
        "Dividing a quantity into a given ratio",
      ],
      ["determining-the-whole", "Determining the whole"],
      ["determining-the-part", "Determining the part"],
      [
        "describing-exchange-rates-with-ratio",
        "Describing exchange rates with ratio",
      ],
      [
        "describing-more-conversions-with-ratio",
        "Describing more conversions with ratio",
      ],
      [
        "problem-solving-with-fractions-and-ratios",
        "Problem solving with fractions and ratios",
      ],
    ],
  },
  {
    slug: "transformations",
    title: "Transformations",
    year: "7",
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.geometryAndMeasure],
    lessons: [
      [
        "checking-understanding-of-basic-transformations",
        "Checking understanding of basic transformations",
      ],
      ["introduction-to-translation", "Introduction to translation"],
      ["describing-a-translation", "Describing a translation"],
      ["translating-objects", "Translating objects"],
      ["introduction-to-rotations", "Introduction to rotations"],
      [
        "describing-a-rotations-direction-and-size",
        "Describing a rotation's direction and size",
      ],
      [
        "understanding-the-centre-of-rotation",
        "Understanding the centre of rotation",
      ],
      ["rotating-objects", "Rotating objects"],
      ["introduction-to-reflections", "Introduction to reflections"],
      ["describing-a-reflection", "Describing a reflection"],
      ["reflecting-objects", "Reflecting objects"],
      ["introduction-to-enlargements", "Introduction to enlargements"],
      ["describing-an-enlargement", "Describing an enlargement"],
      ["enlarging-objects", "Enlarging objects"],
      ["transformed-objects", "Transformed objects"],
      [
        "investigating-transformations-with-desmos",
        "Investigating transformations with Desmos",
      ],
      [
        "investigating-transformations-with-geogebra",
        "Investigating transformations with GeoGebra",
      ],
      [
        "problem-solving-with-transformations",
        "Problem solving with transformations",
      ],
    ],
  },
  {
    slug: "estimation-and-rounding",
    title: "Estimation and rounding",
    year: "8",
    order: 1,
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.number],
    lessons: [
      [
        "checking-understanding-of-rounding",
        "Checking understanding of rounding",
      ],
      [
        "securing-understanding-of-rounding",
        "Securing understanding of rounding",
      ],
      ["rounding-to-three-decimal-places", "Rounding to three decimal places"],
      [
        "rounding-to-any-number-of-decimal-places",
        "Rounding to any number of decimal places",
      ],
      [
        "rounding-integers-to-one-significant-figure",
        "Rounding integers to one significant figure",
      ],
      [
        "rounding-integers-to-significant-figures",
        "Rounding integers to significant figures",
      ],
      [
        "rounding-decimals-to-significant-figures",
        "Rounding decimals to significant figures",
      ],
      ["degrees-of-accuracy", "Degrees of accuracy"],
      [
        "estimating-numerical-calculations",
        "Estimating numerical calculations",
      ],
      ["checking-by-estimating", "Checking by estimating"],
      ["truncating", "Truncating"],
      [
        "overestimating-vs-underestimating",
        "Overestimating vs underestimating",
      ],
      ["rounding-errors", "Rounding errors"],
      [
        "inequality-notation-to-express-error",
        "Inequality notation to express error",
      ],
      [
        "using-inequality-notation-for-errors-in-calculations",
        "Using inequality notation for errors in calculations",
      ],
      [
        "problem-solving-with-estimation-and-rounding",
        "Problem solving with estimation and rounding",
      ],
    ],
  },
  {
    slug: "sequences",
    title: "Sequences",
    year: "8",
    order: 2,
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.algebra],
    lessons: [
      [
        "checking-understanding-of-sequences",
        "Checking understanding of sequences",
      ],
      [
        "securing-understanding-of-sequences",
        "Securing understanding of sequences",
      ],
      ["formalising-a-sequence", "Formalising a sequence"],
      [
        "generating-a-sequence-using-a-term-to-term-rule",
        "Generating a sequence using a term-to-term rule",
      ],
      [
        "generating-a-sequence-using-a-position-to-term-rule",
        "Generating a sequence using a position-to-term rule",
      ],
      ["arithmetic-sequences", "Arithmetic sequences"],
      [
        "expressing-an-arithmetic-sequence",
        "Expressing an arithmetic sequence",
      ],
      ["calculating-any-term", "Calculating any term"],
      ["finding-the-nth-term", "Finding the nth  term"],
      [
        "representing-sequences-graphically",
        "Representing sequences graphically",
      ],
      ["justifying-terms-of-a-sequence", "Justifying terms of a sequence"],
      ["problem-solving-with-sequences", "Problem solving with sequences"],
    ],
  },
  {
    slug: "graphical-representations-of-linear-equations",
    title: "Graphical representations of linear equations",
    year: "8",
    order: 3,
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.algebra],
    lessons: [
      [
        "checking-and-securing-understanding-of-plotting-coordinates",
        "Checking and securing understanding of plotting coordinates",
      ],
      [
        "checking-and-securing-understanding-of-plotting-coordinates-generated-from-a-rule",
        "Checking and securing understanding of plotting coordinates generated from a rule",
      ],
      [
        "checking-and-securing-understanding-of-plotting-coordinates-with-technology",
        "Checking and securing understanding of plotting coordinates with technology",
      ],
      [
        "checking-and-securing-plotting-a-relationship",
        "Checking and securing plotting a relationship",
      ],
      ["features-of-linear-relationships", "Features of linear relationships"],
      [
        "defining-features-of-linear-relationships",
        "Defining features of linear relationships",
      ],
      [
        "positive-rate-of-change-from-a-graph",
        "Positive rate of change from a graph",
      ],
      [
        "negative-rate-of-change-from-a-graph",
        "Negative rate of change from a graph",
      ],
      [
        "rate-of-change-from-a-coordinate-pair",
        "Rate of change from a coordinate pair",
      ],
      ["the-intercept-point", "The intercept point"],
      ["the-equation-of-a-straight-line", "The equation of a straight line"],
      [
        "finding-the-equation-of-the-line-y-equals-mx-plus-c",
        "Finding the equation of the line y = mx + c",
      ],
      [
        "finding-the-equation-of-the-line-ay-plus-bx-plus-c-equals-0",
        "Finding the equation of the line ay + bx + c = 0",
      ],
      [
        "using-dynamic-software-to-explore-linear-relationships",
        "Using dynamic software to explore linear relationships",
      ],
      [
        "problem-solving-with-graphing-linear-relationships",
        "Problem solving with graphing linear relationships",
      ],
    ],
  },
  {
    slug: "solving-linear-equations",
    title: "Solving linear equations",
    year: "8",
    order: 4,
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.algebra],
    lessons: [
      [
        "checking-understanding-of-algebraic-notation",
        "Checking understanding of algebraic notation",
      ],
      [
        "securing-understanding-of-equality",
        "Securing understanding of equality",
      ],
      ["different-types-of-equations", "Different types of equations"],
      ["equality-in-an-equation", "Equality in an equation"],
      ["solution-to-an-equation", "Solution to an equation"],
      ["many-equations-one-solution", "Many equations, one solution"],
      [
        "solving-simple-linear-equations-with-an-additive-step",
        "Solving simple linear equations with an additive step",
      ],
      [
        "solving-simple-linear-equations-with-a-multiplicative-step",
        "Solving simple linear equations with a multiplicative step",
      ],
      [
        "preparing-to-solve-two-step-linear-equations",
        "Preparing to solve two step linear equations",
      ],
      [
        "solving-two-step-linear-equations",
        "Solving two step linear equations",
      ],
      [
        "rearranging-to-solve-linear-equations",
        "Rearranging to solve linear equations",
      ],
      ["solving-complex-linear-equations", "Solving complex linear equations"],
      ["brackets-in-equations", "Brackets in equations"],
      [
        "solving-linear-equations-where-brackets-are-used",
        "Solving linear equations where brackets are used",
      ],
      [
        "solving-complex-linear-equations-involving-brackets",
        "Solving complex linear equations involving brackets",
      ],
      [
        "solving-linear-equations-graphically-using-technology",
        "Solving linear equations graphically using technology",
      ],
      [
        "problem-solving-with-linear-equations",
        "Problem solving with linear equations",
      ],
    ],
  },
  {
    slug: "understanding-multiplicative-relationships-percentages-and-proportionality",
    title:
      "Understanding multiplicative relationships: percentages and proportionality",
    year: "8",
    order: 5,
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.number, threads.ratioAndProportion],
    lessons: [
      [
        "checking-understanding-of-percentages",
        "Checking understanding of percentages",
      ],
      [
        "securing-understanding-of-percentages",
        "Securing understanding of percentages",
      ],
      [
        "multiplicative-relationships-presented-graphically",
        "Multiplicative relationships presented graphically",
      ],
      [
        "scaling-diagrams-for-multiplicative-relationships",
        "Scaling diagrams for multiplicative relationships",
      ],
      [
        "expressing-one-number-as-a-percentage-of-another",
        "Expressing one number as a percentage of another",
      ],
      [
        "finding-a-percentage-with-a-multiplier",
        "Finding a percentage with a multiplier",
      ],
      ["increase-by-a-percentage", "Increase by a percentage"],
      ["decrease-by-a-percentage", "Decrease by a percentage"],
      [
        "finding-the-original-amount-after-an-increase",
        "Finding the original amount after an increase",
      ],
      [
        "finding-the-original-amount-after-a-decrease",
        "Finding the original amount after a decrease",
      ],
      ["finding-the-percentage-change", "Finding the percentage change"],
      [
        "multiplicative-relationships-and-direct-proportion",
        "Multiplicative relationships and direct proportion",
      ],
      ["graphing-direct-proportion", "Graphing direct proportion"],
      ["direct-proportion-in-context", "Direct proportion in context"],
      ["inverse-proportion-in-context", "Inverse proportion in context"],
      [
        "problem-solving-with-percentages-and-proportionality",
        "Problem solving with percentages and proportionality",
      ],
    ],
  },
  {
    slug: "graphical-representations-of-data",
    title: "Graphical representations of data",
    year: "8",
    order: 6,
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.statistics],
    lessons: [
      [
        "checking-understanding-of-pictograms-and-bar-charts",
        "Checking understanding of pictograms and bar charts",
      ],
      ["securing-constructing-pictograms", "Securing constructing pictograms"],
      [
        "securing-constructing-bar-charts-by-hand",
        "Securing constructing bar charts by hand",
      ],
      [
        "constructing-bar-charts-by-utilising-technology",
        "Constructing bar charts by utilising technology",
      ],
      ["constructing-pie-charts", "Constructing pie charts"],
      [
        "constructing-pie-charts-by-utilising-technology",
        "Constructing pie charts by utilising technology",
      ],
      ["interpreting-pie-charts", "Interpreting pie charts"],
      ["constructing-scatter-graphs", "Constructing scatter graphs"],
      [
        "constructing-scatter-graphs-by-utilising-technology",
        "Constructing scatter graphs by utilising technology",
      ],
      ["interpreting-scatter-graphs", "Interpreting scatter graphs"],
      [
        "problem-solving-with-graphical-representations-of-data",
        "Problem solving with graphical representations of data",
      ],
    ],
  },
  {
    slug: "numerical-summaries-of-data",
    title: "Numerical summaries of data",
    year: "8",
    order: 7,
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.statistics],
    lessons: [
      [
        "checking-understanding-of-the-mean",
        "Checking understanding of the mean",
      ],
      ["calculating-the-mean", "Calculating the mean"],
      ["understanding-the-median", "Understanding the median"],
      ["calculating-the-median", "Calculating the median"],
      ["understanding-the-mode", "Understanding the mode"],
      ["calculating-the-mode", "Calculating the mode"],
      [
        "understanding-and-calculating-the-range",
        "Understanding and calculating the range",
      ],
      ["summarising-data", "Summarising data"],
      ["changing-a-data-point", "Changing a data point"],
      ["evaluating-the-range", "Evaluating the range"],
      [
        "comparing-statistical-representations",
        "Comparing statistical representations",
      ],
      ["comparing-summaries-of-data", "Comparing summaries of data"],
      [
        "analysing-different-statistical-representations",
        "Analysing different statistical representations",
      ],
      ["correlation", "Correlation"],
      [
        "statistical-problems-data-collection",
        "Statistical problems - data collection",
      ],
      [
        "statistical-problems-statistical-summaries",
        "Statistical problems - statistical summaries",
      ],
      [
        "statistical-problems-data-presentations",
        "Statistical problems - data presentations",
      ],
      [
        "statistical-problems-drawing-conclusions",
        "Statistical problems - drawing conclusions",
      ],
      [
        "problem-solving-with-numerical-summaries-of-data",
        "Problem solving with numerical summaries of data",
      ],
    ],
  },
  {
    slug: "perimeter-area-and-volume",
    title: "Perimeter, area and volume",
    year: "8",
    order: 8,
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.geometryAndMeasure, threads.number],
    lessons: [
      [
        "checking-understanding-of-perimeter",
        "Checking understanding of perimeter",
      ],
      ["checking-understanding-of-area", "Checking understanding of area"],
      [
        "multiplicative-relationships-in-circles",
        "Multiplicative relationships in circles",
      ],
      ["circumference-of-a-circle", "Circumference of a circle"],
      ["area-of-a-circle", "Area of a circle"],
      [
        "using-the-formula-for-the-area-of-a-circle",
        "Using the formula for the area of a circle",
      ],
      ["area-of-composite-shapes", "Area of composite shapes"],
      ["perimeter-of-composite-shapes", "Perimeter of composite shapes"],
      [
        "finding-a-length-in-composite-shapes",
        "Finding a length in composite shapes",
      ],
      ["surface-area-of-cuboids", "Surface area of cuboids"],
      ["properties-of-prisms", "Properties of prisms"],
      ["surface-area-of-prisms", "Surface area of prisms"],
      ["surface-area-of-cylinders", "Surface area of cylinders"],
      ["volume-of-prisms", "Volume of prisms"],
      ["volume-of-cylinders", "Volume of cylinders"],
      [
        "problem-solving-with-perimeter-area-and-volume",
        "Problem solving with perimeter, area and volume",
      ],
    ],
  },
  {
    slug: "geometrical-properties-polygons",
    title: "Geometrical properties: polygons",
    year: "8",
    order: 9,
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.geometryAndMeasure],
    lessons: [
      [
        "checking-understanding-of-angles-from-ks2",
        "Checking understanding of angles from KS2",
      ],
      [
        "securing-understanding-of-angles-from-ks2",
        "Securing understanding of angles from KS2",
      ],
      [
        "formalising-understanding-of-triangles-from-ks2",
        "Formalising understanding of triangles from KS2",
      ],
      ["formal-angle-notation", "Formal angle notation"],
      ["corresponding-angles", "Corresponding angles"],
      ["alternate-angles", "Alternate angles"],
      ["co-interior-angles", "Co-interior angles"],
      [
        "angles-on-parallel-lines-traversed-by-a-straight-line",
        "Angles on parallel lines traversed by a straight line",
      ],
      [
        "the-sum-of-the-interior-angles-of-any-triangle",
        "The sum of the interior angles of any triangle",
      ],
      [
        "using-the-sum-of-the-interior-angles-of-a-triangle",
        "Using the sum of the interior angles of a triangle",
      ],
      ["interior-angles-of-a-polygon", "Interior angles of a polygon"],
      [
        "deriving-the-sum-of-interior-angles-in-multiple-ways",
        "Deriving the sum of interior angles in multiple ways",
      ],
      ["exterior-angles-of-polygons", "Exterior angles of polygons"],
      [
        "interior-and-exterior-angles-of-regular-polygons",
        "Interior and exterior angles of regular polygons",
      ],
      ["missing-angles", "Missing angles"],
      ["problem-solving-with-polygons", "Problem solving with polygons"],
    ],
  },
  {
    slug: "constructions",
    title: "Constructions",
    year: "8",
    order: 10,
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.geometryAndMeasure],
    lessons: [
      ["checking-compass-skills", "Checking compass skills"],
      [
        "securing-the-skill-of-using-a-pair-of-compasses",
        "Securing the skill of using a pair of compasses",
      ],
      [
        "understanding-constructing-a-circle",
        "Understanding constructing a circle",
      ],
      ["constructing-triangles", "Constructing triangles"],
      ["constructing-rhombi", "Constructing rhombi"],
      ["diagonals-of-a-rhombus", "Diagonals of a rhombus"],
      ["bisecting-an-angle", "Bisecting an angle"],
      [
        "perpendicular-bisector-of-a-line-segment",
        "Perpendicular bisector of a line segment",
      ],
      [
        "perpendicular-to-a-given-line-through-a-given-point",
        "Perpendicular to a given line through a given point",
      ],
      [
        "problem-solving-with-constructions",
        "Problem solving with constructions",
      ],
    ],
  },
  {
    slug: "geometrical-properties-similarity-and-pythagoras-theorem",
    title: "Geometrical properties: similarity and Pythagoras' theorem",
    year: "9",
    order: 1,
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    planned_number_of_lessons: 17,
    threads: [threads.geometryAndMeasure],
    lessons: [
      [
        "checking-understanding-of-similarity",
        "Checking understanding of similarity",
      ],
      [
        "checking-understanding-of-congruence",
        "Checking understanding of congruence",
      ],
      ["similarity-in-shapes", "Similarity in shapes"],
      ["congruence-in-shapes", "Congruence in shapes"],
      ["congruent-similar-or-neither", "Congruent, similar or neither"],
      ["rotational-symmetry", "Rotational symmetry"],
      ["congruent-triangles-sss", "Congruent triangles (SSS)"],
      ["congruent-triangles-sas", "Congruent triangles (SAS)"],
      ["congruent-triangles-asa-and-aas", "Congruent triangles (ASA and AAS)"],
      ["congruent-triangles-rhs", "Congruent triangles (RHS)"],
      [
        "applying-the-criteria-for-congruence",
        "Applying the criteria for congruence",
      ],
      ["demonstrating-pythagoras-theorem", "Demonstrating Pythagoras' theorem"],
      [
        "further-demonstrating-of-pythagoras-theorem",
        "Further demonstrating of Pythagoras' theorem",
      ],
      ["length-of-the-hypotenuse", "Length of the hypotenuse"],
      ["length-of-a-shorter-side", "Length of a shorter side"],
      ["determining-which-side", "Determining which side"],
      ["pythagoras-theorem-in-context", "Pythagoras' theorem in context"],
      [
        "problem-solving-with-similarity-and-pythagoras-theorem",
        "Problem solving with similarity and Pythagoras' theorem",
      ],
    ],
  },
  {
    slug: "probability-possible-outcomes",
    title: "Probability: possible outcomes",
    year: "9",
    order: 2,
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.probability],
    lessons: [
      ["equally-likely-outcomes", "Equally likely outcomes"],
      ["non-equally-likely-outcomes", "Non-equally likely outcomes"],
      ["the-scale-of-likelihoods", "The scale of likelihoods"],
      [
        "experiments-to-determine-how-likely-an-outcome-is",
        "Experiments to determine how likely an outcome is",
      ],
      [
        "using-lists-to-display-outcomes-for-two-events",
        "Using lists to display outcomes for two events",
      ],
      [
        "using-two-way-tables-to-display-outcomes-for-two-events",
        "Using two-way tables to display outcomes for two events",
      ],
      [
        "using-an-outcome-tree-to-display-outcomes-for-two-events",
        "Using an outcome tree to display outcomes for two events",
      ],
      [
        "using-a-venn-diagram-to-display-outcomes-for-two-events",
        "Using a Venn diagram to display outcomes for two events",
      ],
      [
        "comparing-representations-of-outcomes-for-two-events",
        "Comparing representations of outcomes for two events",
      ],
      [
        "using-lists-to-display-outcomes-for-more-than-two-events",
        "Using lists to display outcomes for more than two events",
      ],
      [
        "using-an-outcome-tree-to-display-outcomes-for-more-than-two-events",
        "Using an outcome tree to display outcomes for more than two events",
      ],
      [
        "using-a-venn-diagram-to-display-outcomes-for-more-than-two-events",
        "Using a Venn diagram to display outcomes for more than two events",
      ],
      [
        "comparing-representations-of-outcomes-for-more-than-two-events",
        "Comparing representations of outcomes for more than two events",
      ],
      [
        "problem-solving-with-possible-outcomes",
        "Problem solving with possible outcomes",
      ],
    ],
  },
  {
    slug: "probability-theoretical-probabilities",
    title: "Probability: theoretical probabilities",
    year: "9",
    order: 3,
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.probability],
    lessons: [
      [
        "checking-listing-possible-outcomes",
        "Checking listing possible outcomes",
      ],
      ["the-probability-scale", "The probability scale"],
      [
        "calculating-theoretical-probabilities-from-lists-one-event",
        "Calculating theoretical probabilities from lists (one event)",
      ],
      [
        "calculating-theoretical-probabilities-from-a-table-one-event",
        "Calculating theoretical probabilities from a table (one event)",
      ],
      [
        "calculating-theoretical-probabilities-from-probability-tree-diagrams-one-event",
        "Calculating theoretical probabilities from probability tree diagrams (one event)",
      ],
      [
        "calculating-theoretical-probabilities-from-venn-diagrams-one-event",
        "Calculating theoretical probabilities from Venn diagrams (one event)",
      ],
      [
        "comparing-multiple-representations-to-calculate-theoretical-probabilities",
        "Comparing multiple representations to calculate theoretical probabilities",
      ],
      ["summing-probabilities", "Summing probabilities"],
      [
        "calculating-theoretical-probabilities-from-two-way-tables-two-events",
        "Calculating theoretical probabilities from two-way tables (two events)",
      ],
      [
        "calculating-theoretical-probabilities-from-venn-diagrams-two-events",
        "Calculating theoretical probabilities from Venn diagrams (two events)",
      ],
      [
        "calculating-theoretical-probabilities-from-probability-trees-two-events",
        "Calculating theoretical probabilities from probability trees (two events)",
      ],
      [
        "comparing-multiple-representations-to-calculate-theoretical-probabilities-for-combined-events",
        "Comparing multiple representations to calculate theoretical probabilities for combined events",
      ],
      [
        "problem-solving-with-theoretical-probability",
        "Problem solving with theoretical probability",
      ],
    ],
  },
  {
    slug: "non-linear-relationships",
    title: "Non-linear relationships",
    year: "9",
    order: 4,
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.algebra],
    lessons: [
      [
        "checking-understanding-of-arithmetic-sequences",
        "Checking understanding of arithmetic sequences",
      ],
      [
        "securing-understanding-of-arithmetic-sequences",
        "Securing understanding of arithmetic sequences",
      ],
      ["features-of-geometric-sequences", "Features of geometric sequences"],
      ["recognising-geometric-sequences", "Recognising geometric sequences"],
      [
        "representing-geometric-sequences-graphically",
        "Representing geometric sequences graphically",
      ],
      [
        "features-of-special-number-sequences",
        "Features of special number sequences",
      ],
      [
        "recognising-special-number-sequences",
        "Recognising special number sequences",
      ],
      [
        "graphing-special-number-sequences-using-technology",
        "Graphing special number sequences using technology",
      ],
      ["extrapolating-a-sequence", "Extrapolating a sequence"],
      [
        "problem-solving-with-non-linear-relationships",
        "Problem solving with non-linear relationships",
      ],
    ],
  },
  {
    slug: "expressions-and-formulae",
    title: "Expressions and formulae",
    year: "9",
    order: 5,
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.algebra],
    lessons: [
      [
        "checking-and-securing-understanding-of-the-distributive-law-with-algebraic-terms",
        "Checking and securing understanding of the distributive law with algebraic terms",
      ],
      [
        "checking-and-securing-solving-linear-equations",
        "Checking and securing solving linear equations",
      ],
      ["the-product-of-two-binomials", "The product of two binomials"],
      ["difference-of-two-squares", "Difference of two squares"],
      ["more-complex-binomial-products", "More complex binomial products"],
      ["additive-relationships", "Additive relationships"],
      [
        "multiplicative-relationships-between-terms",
        "Multiplicative relationships between terms",
      ],
      [
        "changing-the-subject-with-simple-formula",
        "Changing the subject with simple formula",
      ],
      [
        "changing-the-subject-with-more-complex-formula",
        "Changing the subject with more complex formula",
      ],
      [
        "changing-the-subject-to-suit-the-context",
        "Changing the subject to suit the context",
      ],
      [
        "evaluating-expressions-with-and-without-changing-the-subject",
        "Evaluating expressions with and without changing the subject",
      ],
      [
        "problem-solving-with-expressions-and-formulae",
        "Problem solving with expressions and formulae",
      ],
    ],
  },
  {
    slug: "trigonometry",
    title: "Trigonometry",
    year: "9",
    order: 6,
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.geometryAndMeasure, threads.ratioAndProportion],
    lessons: [
      [
        "checking-and-securing-understanding-of-similar-triangles",
        "Checking and securing understanding of similar triangles",
      ],
      [
        "checking-and-securing-understanding-of-pythagoras-theorem",
        "Checking and securing understanding of Pythagoras' theorem",
      ],
      ["the-unit-circle", "The unit circle"],
      [
        "scaling-the-right-angled-triangle-from-the-unit-circle",
        "Scaling the right-angled triangle from the unit circle",
      ],
      ["sine-and-cosine-ratios", "Sine and cosine ratios"],
      ["tangent-ratio", "Tangent ratio"],
      ["using-the-sine-ratio", "Using the sine ratio"],
      ["using-the-cosine-ratio", "Using the cosine ratio"],
      ["using-the-tangent-ratio", "Using the tangent ratio"],
      [
        "choosing-the-right-trigonometric-ratio",
        "Choosing the right trigonometric ratio",
      ],
      [
        "choosing-an-appropriate-method-for-finding-lengths-of-a-triangle",
        "Choosing an appropriate method for finding lengths of a triangle",
      ],
      [
        "problem-solving-with-trigonometry",
        "Problem solving with trigonometry",
      ],
    ],
  },
  {
    slug: "standard-form",
    title: "Standard form",
    year: "9",
    order: 7,
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.number],
    lessons: [
      [
        "checking-and-securing-understanding-of-multiples-of-10",
        "Checking and securing understanding of multiples of 10",
      ],
      [
        "checking-and-further-securing-understanding-of-the-commutative-law",
        "Checking and further securing understanding of the commutative law",
      ],
      [
        "multiples-of-10-involving-negative-exponents",
        "Multiples of 10 involving negative exponents",
      ],
      [
        "writing-large-numbers-in-standard-form",
        "Writing large numbers in standard form",
      ],
      [
        "writing-small-numbers-in-standard-form",
        "Writing small numbers in standard form",
      ],
      [
        "ordering-numbers-in-standard-form",
        "Ordering numbers in standard form",
      ],
      [
        "problem-solving-with-standard-form",
        "Problem solving with standard form",
      ],
    ],
  },
  {
    slug: "graphical-representations",
    title: "Graphical representations",
    year: "9",
    order: 8,
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.algebra],
    lessons: [
      [
        "checking-and-securing-understanding-of-non-linear-sequences",
        "Checking and securing understanding of non-linear sequences",
      ],
      [
        "extending-thinking-about-sequences",
        "Extending thinking about sequences",
      ],
      [
        "exploring-the-shapes-of-graphs-using-technology",
        "Exploring the shapes of graphs using technology",
      ],
      ["equations-and-their-graphs", "Equations and their graphs"],
      [
        "efficiently-drawing-linear-graphs",
        "Efficiently drawing linear graphs",
      ],
      ["reading-from-graphs", "Reading from graphs"],
      ["modelling-with-graphs", "Modelling with graphs"],
      [
        "graphically-solving-two-linear-graphs-that-intersect",
        "Graphically solving two linear graphs that intersect",
      ],
      [
        "problem-solving-with-graphical-representations",
        "Problem solving with graphical representations",
      ],
    ],
  },
  {
    slug: "maths-and-the-environment",
    title: "Maths and the environment",
    year: "9",
    order: 10,
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.probability],
    lessons: [
      ["solar-power", "Solar power"],
      ["making-a-journey", "Making a journey"],
      ["considering-a-route", "Considering a route"],
      ["understanding-weather-data", "Understanding weather data"],
      ["predicting-the-weather", "Predicting the weather"],
      ["studying-climate-change", "Studying climate change"],
      ["studying-local-climate-change", "Studying local climate change"],
      ["making-cities-greener", "Making cities greener"],
      ["designing-a-green-space", "Designing a green space"],
    ],
  },
  {
    slug: "maths-in-the-workplace",
    title: "Maths in the workplace",
    year: "9",
    order: 11,
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.probability],
    lessons: [
      ["agricultural-worker-animals", "Agricultural worker (animals)"],
      ["agricultural-worker-crops", "Agricultural worker (crops)"],
      ["astrophysicist", "Astrophysicist"],
      ["catering", "Catering"],
      ["construction", "Construction"],
      ["emergency-response-worker", "Emergency response worker"],
      ["engineer", "Engineer"],
      ["event-management", "Event management"],
      ["graphic-designer", "Graphic designer"],
      ["interior-designer", "Interior designer"],
      ["media-films-and-games", "Media - films and games"],
      ["medical-professional", "Medical professional"],
      ["operational-researcher", "Operational researcher"],
      ["personal-assistant", "Personal assistant"],
      ["programmer", "Programmer"],
      ["running-a-small-business", "Running a small business"],
      ["sales-and-marketing", "Sales and marketing"],
      ["sports-coaching", "Sports coaching"],
    ],
  },
  {
    slug: "thinking-critically-with-maths",
    title: "Thinking critically with maths",
    year: "9",
    order: 12,
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [threads.probability],
    lessons: [
      ["misleading-data", "Misleading data"],
      ["understanding-advertising", "Understanding advertising"],
      ["elections", "Elections"],
      ["voting-systems", "Voting systems"],
      ["checking-a-claim", "Checking a claim"],
    ],
  },
  {
    slug: "calculator-functionality",
    title: "Calculator functionality",
    year: "9",
    order: 13,
    keystage_slug: "ks3",
    tier: null,
    tier_slug: null,
    threads: [],
    lessons: [
      [
        "using-the-fx-83-85gt-cw-for-number",
        "Using the fx-83/85GT CW for number",
      ],
      [
        "using-the-fx-83-85gt-cw-for-statistics",
        "Using the fx-83/85GT CW for statistics",
      ],
      [
        "using-the-fx-991cw-for-number-and-algebra",
        "Using the fx-991CW for number and algebra",
      ],
      [
        "using-the-fx-991cw-for-statistics",
        "Using the fx-991CW for statistics",
      ],
      [
        "using-the-fx-cg50-for-number-and-algebra",
        "Using the fx-CG50 for number and algebra",
      ],
      ["using-the-fx-cg50-for-statistics", "Using the fx-CG50 for statistics"],
    ],
  },
  {
    slug: "algebraic-manipulation",
    title: "Algebraic manipulation",
    year: "10",
    order: 1,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    planned_number_of_lessons: 20,
    threads: [threads.algebra],
    lessons: [
      ["further-algebraic-terminology", "Further algebraic terminology"],
      [
        "checking-and-securing-understanding-of-factorising",
        "Checking and securing understanding of factorising",
      ],
      [
        "checking-and-securing-understanding-of-forming-linear-equations",
        "Checking and securing understanding of forming linear equations",
      ],
      [
        "checking-and-securing-understanding-of-solving-and-interpreting-linear-equations",
        "Checking and securing understanding of solving and interpreting linear equations",
      ],
      [
        "checking-and-securing-understanding-of-changing-the-subject",
        "Checking and securing understanding of changing the subject",
      ],
      [
        "checking-and-securing-understanding-of-the-product-of-two-binomials",
        "Checking and securing understanding of the product of two binomials",
      ],
      ["the-product-of-three-binomials", "The product of three binomials"],
      [
        "factorising-a-quadratic-expression",
        "Factorising a quadratic expression",
      ],
      [
        "factorising-using-the-difference-of-two-squares",
        "Factorising using the difference of two squares",
      ],
      [
        "factorising-quadratics-of-the-form-ax-2-plus-bx-plus-c",
        "Factorising quadratics of the form ax^2 + bx + c",
      ],
      [
        "solving-quadratic-equations-by-factorising",
        "Solving quadratic equations by factorising",
      ],
      [
        "solving-quadratic-equations-by-factorising-where-rearrangement-is-required",
        "Solving quadratic equations by factorising where rearrangement is required",
      ],
      [
        "solving-quadratic-equations-by-completing-the-square",
        "Solving quadratic equations by completing the square",
      ],
      [
        "solving-complex-quadratic-equations-by-completing-the-square",
        "Solving complex quadratic equations by completing the square",
      ],
      [
        "solving-quadratic-equations-by-using-the-formula",
        "Solving quadratic equations by using the formula",
      ],
      [
        "advanced-problem-solving-with-algebraic-manipulation",
        "Advanced problem solving with algebraic manipulation",
      ],
    ],
  },
  {
    slug: "algebraic-manipulation",
    title: "Algebraic manipulation",
    year: "10",
    order: 1,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    planned_number_of_lessons: 20,
    threads: [threads.algebra],
    lessons: [
      [
        "checking-and-securing-understanding-of-simplifying",
        "Checking and securing understanding of simplifying",
      ],
      [
        "checking-and-securing-understanding-of-substitution",
        "Checking and securing understanding of substitution",
      ],
      ["further-algebraic-terminology", "Further algebraic terminology"],
      [
        "checking-and-securing-understanding-of-expanding-a-single-bracket",
        "Checking and securing understanding of expanding a single bracket",
      ],
      [
        "checking-and-securing-understanding-of-factorising",
        "Checking and securing understanding of factorising",
      ],
      [
        "checking-and-securing-understanding-of-forming-linear-equations",
        "Checking and securing understanding of forming linear equations",
      ],
      [
        "checking-and-securing-understanding-of-solving-and-interpreting-linear-equations",
        "Checking and securing understanding of solving and interpreting linear equations",
      ],
      [
        "checking-and-securing-understanding-of-changing-the-subject",
        "Checking and securing understanding of changing the subject",
      ],
      [
        "checking-and-securing-understanding-of-the-product-of-two-binomials",
        "Checking and securing understanding of the product of two binomials",
      ],
      [
        "factorising-a-quadratic-expression",
        "Factorising a quadratic expression",
      ],
      [
        "factorising-using-the-difference-of-two-squares",
        "Factorising using the difference of two squares",
      ],
      [
        "solving-quadratic-equations-by-factorising",
        "Solving quadratic equations by factorising",
      ],
      [
        "problem-solving-with-algebraic-manipulation",
        "Problem solving with algebraic manipulation",
      ],
    ],
  },
  {
    slug: "simultaneous-equations-2-variables",
    title: "Simultaneous equations: 2 variables",
    year: "10",
    order: 2,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    planned_number_of_lessons: 14,
    threads: [threads.algebra],
    lessons: [
      [
        "checking-and-securing-understanding-of-interpreting-graphs",
        "Checking and securing understanding of interpreting graphs",
      ],
      ["forming-simultaneous-equations", "Forming simultaneous equations"],
      ["combining-equations", "Combining equations"],
      [
        "solving-simultaneous-equations-by-elimination-from-a-context",
        "Solving simultaneous equations by elimination from a context",
      ],
      [
        "solving-algebraic-simultaneous-equations-by-elimination",
        "Solving algebraic simultaneous equations by elimination",
      ],
      [
        "solving-more-complex-simultaneous-equations-by-elimination",
        "Solving more complex simultaneous equations by elimination",
      ],
      [
        "solving-simultaneous-linear-equations-by-substitution",
        "Solving simultaneous linear equations by substitution",
      ],
      [
        "solving-simultaneous-linear-equations-graphically",
        "Solving simultaneous linear equations graphically",
      ],
      [
        "solving-simultaneous-equations-via-any-method",
        "Solving simultaneous equations via any method",
      ],
      [
        "problem-solving-with-simultaneous-equations",
        "Problem solving with simultaneous equations",
      ],
    ],
  },
  {
    slug: "simultaneous-equations-2-variables",
    title: "Simultaneous equations: 2 variables",
    year: "10",
    order: 2,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    planned_number_of_lessons: 14,
    threads: [threads.algebra],
    lessons: [
      [
        "checking-and-securing-understanding-of-interpreting-graphs",
        "Checking and securing understanding of interpreting graphs",
      ],
      ["forming-simultaneous-equations", "Forming simultaneous equations"],
      ["combining-equations", "Combining equations"],
      [
        "solving-simultaneous-equations-by-elimination-from-a-context",
        "Solving simultaneous equations by elimination from a context",
      ],
      [
        "solving-algebraic-simultaneous-equations-by-elimination",
        "Solving algebraic simultaneous equations by elimination",
      ],
      [
        "solving-more-complex-simultaneous-equations-by-elimination",
        "Solving more complex simultaneous equations by elimination",
      ],
      [
        "solving-simultaneous-linear-equations-by-substitution",
        "Solving simultaneous linear equations by substitution",
      ],
      [
        "solving-simultaneous-linear-equations-graphically",
        "Solving simultaneous linear equations graphically",
      ],
      [
        "solving-a-quadratic-and-linear-pair-of-simultaneous-equations-using-elimination",
        "Solving a quadratic and linear pair of simultaneous equations using elimination",
      ],
      [
        "solving-a-quadratic-and-linear-pair-of-simultaneous-equations-using-substitution",
        "Solving a quadratic and linear pair of simultaneous equations using substitution",
      ],
      [
        "solving-a-quadratic-and-linear-pair-of-simultaneous-equations-graphically",
        "Solving a quadratic and linear pair of simultaneous equations graphically",
      ],
      [
        "solving-simultaneous-equations-via-any-method",
        "Solving simultaneous equations via any method",
      ],
      [
        "problem-solving-with-linear-and-quadratic-simultaneous-equations",
        "Problem solving with linear and quadratic simultaneous equations",
      ],
    ],
  },
  {
    slug: "percentages",
    title: "Percentages",
    year: "10",
    order: 3,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    planned_number_of_lessons: 13,
    threads: [threads.ratioAndProportion],
    lessons: [
      [
        "checking-and-securing-understanding-of-percentage-increase",
        "Checking and securing understanding of percentage increase",
      ],
      [
        "checking-and-securing-understanding-of-percentage-decrease",
        "Checking and securing understanding of percentage decrease",
      ],
      ["percentage-profit-and-loss", "Percentage profit and loss"],
      ["simple-and-compound-interest", "Simple and compound interest"],
      ["simple-interest-calculations", "Simple interest calculations"],
      [
        "simple-interest-calculations-with-technology",
        "Simple interest calculations with technology",
      ],
      ["compound-interest-calculations", "Compound interest calculations"],
      [
        "compound-interest-calculations-with-technology",
        "Compound interest calculations with technology",
      ],
      [
        "calculating-compound-interest-rates",
        "Calculating compound interest rates",
      ],
      ["changing-compound-interest-rates", "Changing compound interest rates"],
      [
        "advanced-problem-solving-with-percentages",
        "Advanced problem solving with percentages",
      ],
    ],
  },
  {
    slug: "percentages",
    title: "Percentages",
    year: "10",
    order: 3,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    planned_number_of_lessons: 13,
    threads: [threads.ratioAndProportion],
    lessons: [
      [
        "checking-and-securing-understanding-of-finding-a-percentage",
        "Checking and securing understanding of finding a percentage",
      ],
      [
        "checking-and-securing-understanding-of-percentage-increase",
        "Checking and securing understanding of percentage increase",
      ],
      [
        "checking-and-securing-understanding-of-percentage-decrease",
        "Checking and securing understanding of percentage decrease",
      ],
      ["percentage-profit-and-loss", "Percentage profit and loss"],
      ["simple-and-compound-interest", "Simple and compound interest"],
      ["simple-interest-calculations", "Simple interest calculations"],
      [
        "simple-interest-calculations-with-technology",
        "Simple interest calculations with technology",
      ],
      ["compound-interest-calculations", "Compound interest calculations"],
      [
        "compound-interest-calculations-with-technology",
        "Compound interest calculations with technology",
      ],
      ["problem-solving-with-percentages", "Problem solving with percentages"],
    ],
  },
  {
    slug: "arithmetic-procedures-index-laws",
    title: "Arithmetic procedures: index laws",
    year: "10",
    order: 4,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    planned_number_of_lessons: 13,
    threads: [threads.number],
    lessons: [
      [
        "converting-any-recurring-decimal-to-a-fraction",
        "Converting any recurring decimal to a fraction",
      ],
      [
        "checking-and-securing-understanding-of-prime-factorisation",
        "Checking and securing understanding of prime factorisation",
      ],
      [
        "checking-and-securing-understanding-of-lcm-and-hcf",
        "Checking and securing understanding of LCM and HCF",
      ],
      [
        "checking-and-securing-understanding-of-roots-and-integer-indices",
        "Checking and securing understanding of roots and integer indices",
      ],
      [
        "the-laws-of-indices-multiplication",
        "The laws of indices - multiplication",
      ],
      ["the-laws-of-indices-division", "The laws of indices - division"],
      [
        "the-laws-of-indices-raising-a-power-to-a-power",
        "The laws of indices - raising a power to a power",
      ],
      [
        "the-laws-of-indices-negative-and-zero-exponents",
        "The laws of indices - negative and zero exponents",
      ],
      [
        "the-laws-of-indices-fractional-exponents",
        "The laws of indices - fractional exponents",
      ],
      [
        "advanced-problem-solving-with-the-laws-of-indices",
        "Advanced problem solving with the laws of indices",
      ],
    ],
  },
  {
    slug: "arithmetic-procedures-index-laws",
    title: "Arithmetic procedures: index laws",
    year: "10",
    order: 4,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    planned_number_of_lessons: 13,
    threads: [threads.number],
    lessons: [
      [
        "checking-and-securing-understanding-of-converting-between-fractions-and-decimals",
        "Checking and securing understanding of converting between fractions and decimals",
      ],
      [
        "checking-and-securing-understanding-of-calculating-with-fractions-and-decimals",
        "Checking and securing understanding of calculating with fractions and decimals",
      ],
      [
        "checking-and-securing-understanding-of-prime-factorisation",
        "Checking and securing understanding of prime factorisation",
      ],
      [
        "checking-and-securing-understanding-of-lcm-and-hcf",
        "Checking and securing understanding of LCM and HCF",
      ],
      [
        "checking-and-securing-understanding-of-roots-and-integer-indices",
        "Checking and securing understanding of roots and integer indices",
      ],
      [
        "checking-and-securing-understanding-of-calculations-involving-negative-numbers",
        "Checking and securing understanding of calculations involving negative numbers",
      ],
      [
        "the-laws-of-indices-multiplication",
        "The laws of indices - multiplication",
      ],
      ["the-laws-of-indices-division", "The laws of indices - division"],
      [
        "the-laws-of-indices-raising-a-power-to-a-power",
        "The laws of indices - raising a power to a power",
      ],
      [
        "the-laws-of-indices-negative-and-zero-exponents",
        "The laws of indices - negative and zero exponents",
      ],
      [
        "problem-solving-with-the-laws-of-indices",
        "Problem solving with the laws of indices",
      ],
    ],
  },
  {
    slug: "standard-form-calculations",
    title: "Standard form calculations",
    year: "10",
    order: 5,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    threads: [threads.number],
    lessons: [
      [
        "checking-and-securing-understanding-of-writing-large-numbers-in-standard-form",
        "Checking and securing understanding of writing large numbers in standard form",
      ],
      [
        "checking-and-securing-understanding-of-writing-small-numbers-in-standard-form",
        "Checking and securing understanding of writing small numbers in standard form",
      ],
      ["adding-numbers-in-standard-form", "Adding numbers in standard form"],
      [
        "subtracting-numbers-in-standard-form",
        "Subtracting numbers in standard form",
      ],
      [
        "multiplying-numbers-in-standard-form",
        "Multiplying numbers in standard form",
      ],
      [
        "dividing-numbers-in-standard-form",
        "Dividing numbers in standard form",
      ],
      [
        "problem-solving-with-standard-form-calculations",
        "Problem solving with standard form calculations",
      ],
    ],
  },
  {
    slug: "standard-form-calculations",
    title: "Standard form calculations",
    year: "10",
    order: 5,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    threads: [threads.number],
    lessons: [
      [
        "checking-and-securing-understanding-of-writing-large-numbers-in-standard-form",
        "Checking and securing understanding of writing large numbers in standard form",
      ],
      [
        "checking-and-securing-understanding-of-writing-small-numbers-in-standard-form",
        "Checking and securing understanding of writing small numbers in standard form",
      ],
      ["adding-numbers-in-standard-form", "Adding numbers in standard form"],
      [
        "subtracting-numbers-in-standard-form",
        "Subtracting numbers in standard form",
      ],
      [
        "multiplying-numbers-in-standard-form",
        "Multiplying numbers in standard form",
      ],
      [
        "dividing-numbers-in-standard-form",
        "Dividing numbers in standard form",
      ],
      [
        "problem-solving-with-standard-form-calculations",
        "Problem solving with standard form calculations",
      ],
    ],
  },
  {
    slug: "surds",
    title: "Surds",
    year: "10",
    order: 6,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    planned_number_of_lessons: 12,
    threads: [threads.number],
    lessons: [["accuracy-of-final-answers", "Accuracy of final answers"]],
  },
  {
    slug: "surds",
    title: "Surds",
    year: "10",
    order: 6,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    threads: [threads.number],
    lessons: [
      ["accuracy-of-final-answers", "Accuracy of final answers"],
      [
        "identifying-square-factors-to-support-simplifying-surds",
        "Identifying square factors to support simplifying surds",
      ],
      ["simplifying-surds", "Simplifying surds"],
      ["addition-with-surds", "Addition with surds"],
      ["multiplication-of-surds", "Multiplication of surds"],
      [
        "applying-the-underlying-structure-of-multiplication-and-division-of-surds",
        "Applying the underlying structure of multiplication and division of surds",
      ],
      ["the-distributive-law-with-surds", "The distributive law with surds"],
      [
        "the-distributive-law-with-two-or-more-binomials",
        "The distributive law with two or more binomials",
      ],
      [
        "rationalising-a-single-term-denominator",
        "Rationalising a single term denominator",
      ],
      [
        "rationalising-a-two-term-denominator",
        "Rationalising a two term denominator",
      ],
      ["solving-equations-with-surds", "Solving equations with surds"],
      ["problem-solving-with-surds", "Problem solving with surds"],
    ],
  },
  {
    slug: "sampling",
    title: "Sampling",
    year: "10",
    order: 7,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    planned_number_of_lessons: 11,
    threads: [threads.statistics],
    lessons: [
      [
        "checking-understanding-of-statistical-problems",
        "Checking understanding of statistical problems",
      ],
      ["the-statistical-enquiry-cycle", "The Statistical Enquiry Cycle"],
      ["types-of-data", "Types of data"],
      ["sampling-methods", "Sampling methods"],
      ["sampling-limitations", "Sampling limitations"],
      ["data-collection", "Data collection"],
      ["biased-questioning", "Biased questioning"],
      ["problem-solving-with-sampling", "Problem solving with sampling"],
    ],
  },
  {
    slug: "sampling",
    title: "Sampling",
    year: "10",
    order: 7,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    planned_number_of_lessons: 11,
    threads: [threads.statistics],
    lessons: [
      [
        "checking-understanding-of-statistical-problems",
        "Checking understanding of statistical problems",
      ],
      ["the-statistical-enquiry-cycle", "The Statistical Enquiry Cycle"],
      ["types-of-data", "Types of data"],
      ["sampling-methods", "Sampling methods"],
      ["stratified-sampling", "Stratified sampling"],
      [
        "capture-recapture-sampling-method",
        "Capture/recapture sampling method",
      ],
      ["sampling-limitations", "Sampling limitations"],
      ["data-collection", "Data collection"],
      ["biased-questioning", "Biased questioning"],
      [
        "advanced-problem-solving-with-sampling",
        "Advanced problem solving with sampling",
      ],
    ],
  },
  {
    slug: "graphical-representations-of-data-scatter-graphs-and-time-series",
    title: "Graphical representations of data: scatter graphs and time series",
    year: "10",
    order: 8,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    threads: [threads.statistics],
    lessons: [
      [
        "checking-understanding-of-scatter-graphs",
        "Checking understanding of scatter graphs",
      ],
      [
        "checking-understanding-of-correlation",
        "Checking understanding of correlation",
      ],
      ["estimating-from-scatter-graphs", "Estimating from scatter graphs"],
      [
        "interpolation-versus-extrapolation",
        "Interpolation versus extrapolation",
      ],
      ["outliers-in-scatter-graphs", "Outliers in scatter graphs"],
      ["constructing-time-series-graphs", "Constructing time series graphs"],
      ["interpreting-time-series-graphs", "Interpreting time series graphs"],
      [
        "problem-solving-with-scatter-graphs-and-time-series",
        "Problem solving with scatter graphs and time series",
      ],
    ],
  },
  {
    slug: "graphical-representations-of-data-scatter-graphs-and-time-series",
    title: "Graphical representations of data: scatter graphs and time series",
    year: "10",
    order: 8,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    threads: [threads.statistics],
    lessons: [
      [
        "checking-understanding-of-scatter-graphs",
        "Checking understanding of scatter graphs",
      ],
      [
        "checking-understanding-of-correlation",
        "Checking understanding of correlation",
      ],
      ["estimating-from-scatter-graphs", "Estimating from scatter graphs"],
      [
        "interpolation-versus-extrapolation",
        "Interpolation versus extrapolation",
      ],
      ["outliers-in-scatter-graphs", "Outliers in scatter graphs"],
      ["constructing-time-series-graphs", "Constructing time series graphs"],
      ["interpreting-time-series-graphs", "Interpreting time series graphs"],
      [
        "problem-solving-with-scatter-graphs-and-time-series",
        "Problem solving with scatter graphs and time series",
      ],
    ],
  },
  {
    slug: "comparisons-of-numerical-summaries-of-data",
    title: "Comparisons of numerical summaries of data",
    year: "10",
    order: 9,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    planned_number_of_lessons: 15,
    threads: [threads.statistics],
    lessons: [
      [
        "checking-understanding-of-summary-statistics-from-a-list",
        "Checking understanding of summary statistics from a list",
      ],
      [
        "checking-understanding-of-summary-statistics-from-a-frequency-table",
        "Checking understanding of summary statistics from a frequency table",
      ],
      [
        "calculating-summary-statistics-from-a-grouped-frequency-table",
        "Calculating summary statistics from a grouped frequency table",
      ],
      [
        "calculating-the-mean-from-a-grouped-frequency-table",
        "Calculating the mean from a grouped frequency table",
      ],
      ["weighted-means", "Weighted means"],
      [
        "constructing-stem-and-leaf-diagrams",
        "Constructing stem and leaf diagrams",
      ],
      [
        "calculating-summary-statistics-from-stem-and-leaf-diagrams",
        "Calculating summary statistics from stem and leaf diagrams",
      ],
      [
        "checking-understanding-of-measures-of-central-tendency",
        "Checking understanding of measures of central tendency",
      ],
      ["comparing-data-sets-in-context", "Comparing data sets in context"],
      [
        "statistical-summaries-using-technology",
        "Statistical summaries using technology",
      ],
      [
        "comparing-various-representations-of-data-sets",
        "Comparing various representations of data sets",
      ],
      [
        "problem-solving-with-comparisons-of-numerical-data",
        "Problem solving with comparisons of numerical data",
      ],
    ],
  },
  {
    slug: "comparisons-of-numerical-summaries-of-data",
    title: "Comparisons of numerical summaries of data",
    year: "10",
    order: 9,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    planned_number_of_lessons: 15,
    threads: [threads.statistics],
    lessons: [
      [
        "checking-understanding-of-summary-statistics-from-a-list",
        "Checking understanding of summary statistics from a list",
      ],
      [
        "checking-understanding-of-summary-statistics-from-a-frequency-table",
        "Checking understanding of summary statistics from a frequency table",
      ],
      [
        "calculating-summary-statistics-from-a-grouped-frequency-table",
        "Calculating summary statistics from a grouped frequency table",
      ],
      [
        "calculating-the-mean-from-a-grouped-frequency-table",
        "Calculating the mean from a grouped frequency table",
      ],
      [
        "constructing-stem-and-leaf-diagrams",
        "Constructing stem and leaf diagrams",
      ],
      [
        "calculating-summary-statistics-from-stem-and-leaf-diagrams",
        "Calculating summary statistics from stem and leaf diagrams",
      ],
      [
        "checking-understanding-of-measures-of-central-tendency",
        "Checking understanding of measures of central tendency",
      ],
      ["comparing-data-sets-in-context", "Comparing data sets in context"],
      [
        "checking-understanding-of-bar-charts-and-pictograms",
        "Checking understanding of bar charts and pictograms",
      ],
      [
        "checking-understanding-composite-and-bar-line-charts",
        "Checking understanding composite and bar-line charts",
      ],
      [
        "statistical-summaries-using-technology",
        "Statistical summaries using technology",
      ],
      [
        "checking-understanding-of-pie-charts",
        "Checking understanding of pie charts",
      ],
      [
        "comparing-various-representations-of-data-sets",
        "Comparing various representations of data sets",
      ],
      [
        "problem-solving-with-comparisons-of-numerical-data",
        "Problem solving with comparisons of numerical data",
      ],
    ],
  },
  {
    slug: "rounding-estimation-and-bounds",
    title: "Rounding, estimation and bounds",
    year: "10",
    order: 10,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    planned_number_of_lessons: 8,
    threads: [threads.number],
    lessons: [
      [
        "checking-and-securing-understanding-of-rounding-and-truncating",
        "Checking and securing understanding of rounding and truncating",
      ],
      [
        "checking-and-securing-understanding-of-estimating-through-rounding",
        "Checking and securing understanding of estimating through rounding",
      ],
      [
        "problem-solving-with-rounding-estimation-and-bounds",
        "Problem solving with rounding, estimation and bounds",
      ],
    ],
  },
  {
    slug: "rounding-estimation-and-bounds",
    title: "Rounding, estimation and bounds",
    year: "10",
    order: 10,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    planned_number_of_lessons: 8,
    threads: [threads.number],
    lessons: [
      ["upper-and-lower-bounds", "Upper and lower bounds"],
      [
        "upper-and-lower-bounds-in-additive-calculations",
        "Upper and lower bounds in additive calculations",
      ],
      [
        "upper-and-lower-bounds-in-multiplicative-calculations",
        "Upper and lower bounds in multiplicative calculations",
      ],
      [
        "using-upper-and-lower-bounds-practically",
        "Using upper and lower bounds practically",
      ],
      [
        "advanced-problem-solving-with-rounding-estimation-and-bounds",
        "Advanced problem solving with rounding, estimation and bounds",
      ],
    ],
  },
  {
    slug: "ratio",
    title: "Ratio",
    year: "10",
    order: 11,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    planned_number_of_lessons: 11,
    threads: [threads.ratioAndProportion],
    lessons: [
      [
        "checking-and-securing-understanding-of-simplifying-and-unitising-ratios",
        "Checking and securing understanding of simplifying and unitising ratios",
      ],
      [
        "checking-and-securing-understanding-of-equivalent-ratios",
        "Checking and securing understanding of equivalent ratios",
      ],
      [
        "checking-and-securing-understanding-of-sharing-in-a-ratio",
        "Checking and securing understanding of sharing in a ratio",
      ],
      [
        "checking-and-securing-understanding-of-converting-between-ratios-percentages-and-fractions",
        "Checking and securing understanding of converting between ratios, percentages and fractions",
      ],
      [
        "checking-and-securing-understanding-of-real-world-ratios",
        "Checking and securing understanding of real world ratios",
      ],
      ["combining-ratios", "Combining ratios"],
      ["changing-ratios", "Changing ratios"],
      ["writing-equations-from-ratios", "Writing equations from ratios"],
      ["algebraic-ratios", "Algebraic ratios"],
      [
        "problem-solving-with-algebraic-ratios",
        "Problem solving with algebraic ratios",
      ],
    ],
  },
  {
    slug: "ratio",
    title: "Ratio",
    year: "10",
    order: 11,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    planned_number_of_lessons: 11,
    threads: [threads.ratioAndProportion],
    lessons: [
      [
        "checking-and-securing-understanding-of-simplifying-and-unitising-ratios",
        "Checking and securing understanding of simplifying and unitising ratios",
      ],
      [
        "checking-and-securing-understanding-of-equivalent-ratios",
        "Checking and securing understanding of equivalent ratios",
      ],
      [
        "checking-and-securing-understanding-of-sharing-in-a-ratio",
        "Checking and securing understanding of sharing in a ratio",
      ],
      [
        "checking-and-securing-understanding-of-converting-between-ratios-percentages-and-fractions",
        "Checking and securing understanding of converting between ratios, percentages and fractions",
      ],
      [
        "checking-and-securing-understanding-of-real-world-ratios",
        "Checking and securing understanding of real world ratios",
      ],
      ["combining-ratios", "Combining ratios"],
      ["changing-ratios", "Changing ratios"],
      ["problem-solving-with-ratios", "Problem solving with ratios"],
    ],
  },
  {
    slug: "linear-graphs",
    title: "Linear graphs",
    year: "10",
    order: 12,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    planned_number_of_lessons: 13,
    threads: [threads.algebra, threads.ratioAndProportion],
    lessons: [
      [
        "checking-and-securing-understanding-of-drawing-vertical-and-horizontal-graphs",
        "Checking and securing understanding of drawing vertical and horizontal graphs",
      ],
      [
        "checking-and-securing-understanding-of-finding-the-equation-of-the-line-from-the-graph",
        "Checking and securing understanding of finding the equation of the line from the graph",
      ],
      [
        "checking-and-securing-understanding-of-finding-the-equation-of-the-line-from-coordinates",
        "Checking and securing understanding of finding the equation of the line from coordinates",
      ],
      ["parallel-linear-graphs", "Parallel linear graphs"],
      ["perpendicular-linear-graphs", "Perpendicular linear graphs"],
      [
        "identifying-perpendicular-linear-graphs",
        "Identifying perpendicular linear graphs",
      ],
      [
        "parallel-and-perpendicular-lines-on-coordinate-axes",
        "Parallel and perpendicular lines on coordinate axes",
      ],
      [
        "ratios-in-line-segments-on-coordinate-axes",
        "Ratios in line segments on coordinate axes",
      ],
      [
        "checking-and-understanding-graphs-showing-direct-proportion",
        "Checking and understanding graphs showing direct proportion",
      ],
      [
        "graphs-showing-inverse-proportion",
        "Graphs showing inverse proportion",
      ],
      [
        "advanced-problem-solving-with-linear-graphs",
        "Advanced problem solving with linear graphs",
      ],
    ],
  },
  {
    slug: "linear-graphs",
    title: "Linear graphs",
    year: "10",
    order: 12,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    planned_number_of_lessons: 13,
    threads: [threads.algebra, threads.ratioAndProportion],
    lessons: [
      [
        "checking-and-securing-understanding-of-drawing-linear-graphs",
        "Checking and securing understanding of drawing linear graphs",
      ],
      [
        "checking-and-securing-understanding-of-drawing-vertical-and-horizontal-graphs",
        "Checking and securing understanding of drawing vertical and horizontal graphs",
      ],
      [
        "checking-and-securing-understanding-of-finding-the-equation-of-the-line-from-the-graph",
        "Checking and securing understanding of finding the equation of the line from the graph",
      ],
      [
        "checking-and-securing-understanding-of-finding-the-equation-of-the-line-from-coordinates",
        "Checking and securing understanding of finding the equation of the line from coordinates",
      ],
      ["parallel-linear-graphs", "Parallel linear graphs"],
      [
        "checking-and-understanding-graphs-showing-direct-proportion",
        "Checking and understanding graphs showing direct proportion",
      ],
      [
        "graphs-showing-inverse-proportion",
        "Graphs showing inverse proportion",
      ],
      [
        "problem-solving-with-linear-graphs",
        "Problem solving with linear graphs",
      ],
    ],
  },
  {
    slug: "non-linear-graphs",
    title: "Non-linear graphs",
    year: "10",
    order: 13,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    planned_number_of_lessons: 11,
    threads: [threads.algebra],
    lessons: [
      [
        "checking-and-securing-understanding-of-drawing-quadratic-graphs",
        "Checking and securing understanding of drawing quadratic graphs",
      ],
      [
        "key-features-of-a-quadratic-graph",
        "Key features of a quadratic graph",
      ],
      ["drawing-cubic-graphs", "Drawing cubic graphs"],
      ["drawing-reciprocal-graphs", "Drawing reciprocal graphs"],
      [
        "problem-solving-with-non-linear-graphs",
        "Problem solving with non-linear graphs",
      ],
    ],
  },
  {
    slug: "non-linear-graphs",
    title: "Non-linear graphs",
    year: "10",
    order: 13,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    planned_number_of_lessons: 11,
    threads: [threads.algebra],
    lessons: [
      [
        "checking-and-securing-understanding-of-drawing-quadratic-graphs",
        "Checking and securing understanding of drawing quadratic graphs",
      ],
      [
        "key-features-of-a-quadratic-graph",
        "Key features of a quadratic graph",
      ],
      ["drawing-cubic-graphs", "Drawing cubic graphs"],
      ["key-features-of-a-cubic-graph", "Key features of a cubic graph"],
      ["drawing-reciprocal-graphs", "Drawing reciprocal graphs"],
      [
        "key-features-of-a-reciprocal-graph",
        "Key features of a reciprocal graph",
      ],
      ["drawing-exponential-graphs", "Drawing exponential graphs"],
      [
        "key-features-of-an-exponential-graph",
        "Key features of an exponential graph",
      ],
      [
        "drawing-the-graph-for-the-equation-of-a-circle",
        "Drawing the graph for the equation of a circle",
      ],
      [
        "advanced-problem-solving-with-non-linear-graphs",
        "Advanced problem solving with non-linear graphs",
      ],
    ],
  },
  {
    slug: "2d-and-3d-shape-compound-shapes",
    title: "2D and 3D shape: compound shapes",
    year: "10",
    order: 14,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    planned_number_of_lessons: 16,
    threads: [threads.geometryAndMeasure],
    lessons: [
      [
        "checking-and-securing-understanding-of-converting-between-metric-and-imperial-measures",
        "Checking and securing understanding of converting between metric and imperial measures",
      ],
      [
        "checking-and-securing-understanding-of-scales-and-conversion",
        "Checking and securing understanding of scales and conversion",
      ],
      [
        "checking-and-securing-understanding-of-perimeter-for-standard-shapes",
        "Checking and securing understanding of perimeter for standard shapes",
      ],
      [
        "checking-and-securing-understanding-of-perimeter-for-compound-shapes",
        "Checking and securing understanding of perimeter for compound shapes",
      ],
      [
        "checking-and-securing-understanding-of-area-for-standard-shapes",
        "Checking and securing understanding of area for standard shapes",
      ],
      [
        "checking-and-securing-understanding-of-area-for-compound-shapes",
        "Checking and securing understanding of area for compound shapes",
      ],
      [
        "perimeter-and-area-in-a-contextual-setting",
        "Perimeter and area in a contextual setting",
      ],
      [
        "checking-and-securing-understanding-of-circles",
        "Checking and securing understanding of circles",
      ],
      ["calculating-arc-length", "Calculating arc length"],
      ["area-of-a-sector", "Area of a sector"],
      ["area-of-compound-shapes", "Area of compound shapes"],
      ["problem-solving-with-2d-shapes", "Problem solving with 2D shapes"],
    ],
  },
  {
    slug: "2d-and-3d-shape-compound-shapes",
    title: "2D and 3D shape: compound shapes",
    year: "10",
    order: 14,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    planned_number_of_lessons: 16,
    threads: [threads.geometryAndMeasure],
    lessons: [
      [
        "checking-and-securing-understanding-of-converting-between-metric-and-imperial-measures",
        "Checking and securing understanding of converting between metric and imperial measures",
      ],
      [
        "checking-and-securing-understanding-of-scales-and-conversion",
        "Checking and securing understanding of scales and conversion",
      ],
      [
        "checking-and-securing-understanding-of-perimeter-for-compound-shapes",
        "Checking and securing understanding of perimeter for compound shapes",
      ],
      [
        "checking-and-securing-understanding-of-area-for-compound-shapes",
        "Checking and securing understanding of area for compound shapes",
      ],
      [
        "perimeter-and-area-in-a-contextual-setting",
        "Perimeter and area in a contextual setting",
      ],
      ["calculating-arc-length", "Calculating arc length"],
      ["area-of-a-sector", "Area of a sector"],
      ["area-of-compound-shapes", "Area of compound shapes"],
      ["shapes-within-shapes", "Shapes within shapes"],
      ["equations-from-complex-shapes", "Equations from complex shapes"],
      ["shapes-on-coordinate-grids", "Shapes on coordinate grids"],
      [
        "problem-solving-with-complex-2d-shapes",
        "Problem solving with complex 2D shapes",
      ],
    ],
  },
  {
    slug: "angles",
    title: "Angles",
    year: "10",
    order: 15,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    planned_number_of_lessons: 10,
    threads: [threads.geometryAndMeasure],
    lessons: [
      [
        "checking-and-securing-understanding-of-advanced-angle-facts",
        "Checking and securing understanding of advanced angle facts",
      ],
      [
        "checking-and-securing-understanding-on-chains-of-reasoning-with-angle-facts",
        "Checking and securing understanding on chains of reasoning with angle facts",
      ],
      [
        "checking-and-securing-understanding-of-polygons",
        "Checking and securing understanding of polygons",
      ],
      [
        "checking-and-securing-understanding-of-interior-angles",
        "Checking and securing understanding of interior angles",
      ],
      ["forming-equations-with-angles", "Forming equations with angles"],
      ["problem-solving-with-angles", "Problem solving with angles"],
    ],
  },
  {
    slug: "angles",
    title: "Angles",
    year: "10",
    order: 15,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    threads: [threads.geometryAndMeasure],
    lessons: [
      [
        "checking-and-securing-understanding-of-angle-notation-and-drawing-measuring-angles",
        "Checking and securing understanding of angle notation and drawing/measuring angles",
      ],
      [
        "checking-and-securing-understanding-of-basic-angle-facts",
        "Checking and securing understanding of basic angle facts",
      ],
      [
        "checking-and-securing-understanding-of-advanced-angle-facts",
        "Checking and securing understanding of advanced angle facts",
      ],
      [
        "checking-and-securing-understanding-on-chains-of-reasoning-with-angle-facts",
        "Checking and securing understanding on chains of reasoning with angle facts",
      ],
      [
        "checking-and-securing-understanding-of-properties-of-shapes",
        "Checking and securing understanding of properties of shapes",
      ],
      [
        "checking-and-securing-understanding-of-polygons",
        "Checking and securing understanding of polygons",
      ],
      [
        "checking-and-securing-understanding-of-interior-angles",
        "Checking and securing understanding of interior angles",
      ],
      [
        "checking-and-securing-understanding-of-exterior-angles",
        "Checking and securing understanding of exterior angles",
      ],
      ["forming-equations-with-angles", "Forming equations with angles"],
      ["problem-solving-with-angles", "Problem solving with angles"],
    ],
  },
  {
    slug: "further-transformations",
    title: "Further transformations",
    year: "10",
    order: 16,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    planned_number_of_lessons: 12,
    threads: [threads.geometryAndMeasure],
    lessons: [
      [
        "checking-and-securing-understanding-of-congruence-and-similarity",
        "Checking and securing understanding of congruence and similarity",
      ],
      [
        "checking-and-securing-understanding-of-rotation",
        "Checking and securing understanding of rotation",
      ],
      [
        "checking-and-securing-understanding-of-translation",
        "Checking and securing understanding of translation",
      ],
      [
        "checking-and-securing-understanding-of-reflection",
        "Checking and securing understanding of reflection",
      ],
      [
        "checking-and-securing-understanding-of-enlargement-with-positive-integer-scale-factors",
        "Checking and securing understanding of enlargement with positive integer scale factors",
      ],
      [
        "checking-and-securing-understanding-of-enlargement-with-positive-fractional-scale-factors",
        "Checking and securing understanding of enlargement with positive fractional scale factors",
      ],
      [
        "enlargement-using-a-negative-scale-factor",
        "Enlargement using a negative scale factor",
      ],
      [
        "describing-a-negative-enlargement",
        "Describing a negative enlargement",
      ],
      ["multiple-transformations", "Multiple transformations"],
      [
        "identifying-multiple-transformations",
        "Identifying multiple transformations",
      ],
      [
        "advanced-problem-solving-with-further-transformations",
        "Advanced problem solving with further transformations",
      ],
    ],
  },
  {
    slug: "further-transformations",
    title: "Further transformations",
    year: "10",
    order: 16,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    planned_number_of_lessons: 12,
    threads: [threads.geometryAndMeasure],
    lessons: [
      [
        "checking-and-securing-understanding-of-congruence-and-similarity",
        "Checking and securing understanding of congruence and similarity",
      ],
      [
        "checking-and-securing-understanding-of-rotation",
        "Checking and securing understanding of rotation",
      ],
      [
        "checking-and-securing-understanding-of-translation",
        "Checking and securing understanding of translation",
      ],
      [
        "checking-and-securing-understanding-of-reflection",
        "Checking and securing understanding of reflection",
      ],
      [
        "checking-and-securing-understanding-of-enlargement-with-positive-integer-scale-factors",
        "Checking and securing understanding of enlargement with positive integer scale factors",
      ],
      [
        "checking-and-securing-understanding-of-enlargement-with-positive-fractional-scale-factors",
        "Checking and securing understanding of enlargement with positive fractional scale factors",
      ],
      ["multiple-transformations", "Multiple transformations"],
      [
        "identifying-multiple-transformations",
        "Identifying multiple transformations",
      ],
      [
        "problem-solving-with-further-transformations",
        "Problem solving with further transformations",
      ],
    ],
  },
  {
    slug: "similarity",
    title: "Similarity",
    year: "10",
    order: 17,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    planned_number_of_lessons: 12,
    threads: [threads.geometryAndMeasure, threads.ratioAndProportion],
    lessons: [
      [
        "checking-and-securing-understanding-of-direct-proportion-in-context",
        "Checking and securing understanding of direct proportion in context",
      ],
      [
        "the-effect-of-enlargement-on-the-perimeter-of-a-shape",
        "The effect of enlargement on the perimeter of a shape",
      ],
      [
        "checking-and-securing-understanding-of-congruent-triangles-sss",
        "Checking and securing understanding of congruent triangles (SSS)",
      ],
      [
        "checking-and-securing-understanding-of-congruent-triangles-sas",
        "Checking and securing understanding of congruent triangles (SAS)",
      ],
      [
        "checking-and-securing-understanding-of-congruent-triangles-asa",
        "Checking and securing understanding of congruent triangles (ASA)",
      ],
      [
        "checking-and-securing-understanding-of-congruent-triangles-rhs",
        "Checking and securing understanding of congruent triangles (RHS)",
      ],
      ["problem-solving-with-similarity", "Problem solving with similarity"],
    ],
  },
  {
    slug: "similarity",
    title: "Similarity",
    year: "10",
    order: 17,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    planned_number_of_lessons: 12,
    threads: [threads.geometryAndMeasure, threads.ratioAndProportion],
    lessons: [
      [
        "checking-and-securing-understanding-of-direct-proportion-in-context",
        "Checking and securing understanding of direct proportion in context",
      ],
      [
        "the-effect-of-enlargement-on-the-perimeter-of-a-shape",
        "The effect of enlargement on the perimeter of a shape",
      ],
      [
        "the-effect-of-enlargement-on-the-area-of-a-shape",
        "The effect of enlargement on the area of a shape",
      ],
      [
        "using-the-scale-factor-for-enlarging-an-area",
        "Using the scale factor for enlarging an area",
      ],
      [
        "the-effect-of-enlargement-on-the-volume-of-a-3d-shape",
        "The effect of enlargement on the volume of a 3D shape",
      ],
      [
        "using-the-scale-factor-for-enlarging-a-volume",
        "Using the scale factor for enlarging a volume",
      ],
      [
        "checking-and-securing-understanding-of-congruent-triangles-sss",
        "Checking and securing understanding of congruent triangles (SSS)",
      ],
      [
        "checking-and-securing-understanding-of-congruent-triangles-sas",
        "Checking and securing understanding of congruent triangles (SAS)",
      ],
      [
        "checking-and-securing-understanding-of-congruent-triangles-asa",
        "Checking and securing understanding of congruent triangles (ASA)",
      ],
      [
        "checking-and-securing-understanding-of-congruent-triangles-rhs",
        "Checking and securing understanding of congruent triangles (RHS)",
      ],
      [
        "problem-solving-with-advanced-similarity-knowledge",
        "Problem solving with advanced similarity knowledge",
      ],
    ],
  },
  {
    slug: "plans-and-elevations",
    title: "Plans and elevations",
    year: "10",
    order: 18,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    threads: [threads.geometryAndMeasure],
    lessons: [
      [
        "checking-and-securing-understanding-of-accurate-drawings",
        "Checking and securing understanding of accurate drawings",
      ],
      ["representing-3d-shapes-in-2d", "Representing 3D shapes in 2D"],
      [
        "drawing-the-plan-and-elevations-of-a-solid",
        "Drawing the plan and elevations of a solid",
      ],
      [
        "drawing-the-solid-from-the-plan-and-elevations",
        "Drawing the solid from the plan and elevations",
      ],
      [
        "problem-solving-with-plans-and-elevations",
        "Problem solving with plans and elevations",
      ],
    ],
  },
  {
    slug: "circle-theorems",
    title: "Circle theorems",
    year: "10",
    order: 18,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    threads: [threads.algebra, threads.geometryAndMeasure],
    lessons: [
      [
        "checking-and-securing-understanding-of-the-parts-of-a-circle",
        "Checking and securing understanding of the parts of a circle",
      ],
      [
        "the-angle-at-the-centre-of-the-circle-is-twice-the-angle-at-any-point-on-the-circumference",
        "The angle at the centre of the circle is twice the angle at any point on the circumference",
      ],
      [
        "the-angle-in-a-semicircle-is-a-right-angle",
        "The angle in a semicircle is a right angle",
      ],
      [
        "the-perpendicular-from-the-centre-of-a-circle-to-a-chord-bisects-the-chord",
        "The perpendicular from the centre of a circle to a chord bisects the chord",
      ],
      [
        "the-tangent-at-any-point-on-a-circle-is-perpendicular-to-the-radius-at-that-point",
        "The tangent at any point on a circle is perpendicular to the radius at that point",
      ],
      [
        "the-angles-in-the-same-segment-are-equal",
        "The angles in the same segment are equal",
      ],
      ["the-alternate-segment-theorem", "The alternate segment theorem"],
      [
        "the-opposite-angles-of-a-cyclic-quadrilateral-sum-to-180",
        "The opposite angles of a cyclic quadrilateral sum to 180°",
      ],
      [
        "the-tangents-from-an-external-point-are-equal-in-length",
        "The tangents from an external point are equal in length",
      ],
      [
        "identifying-which-circle-theorem-to-use",
        "Identifying which circle theorem to use",
      ],
      [
        "problem-solving-with-circle-theorems",
        "Problem solving with circle theorems",
      ],
    ],
  },
  {
    slug: "right-angled-trigonometry",
    title: "Right-angled trigonometry",
    year: "10",
    order: 19,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    planned_number_of_lessons: 14,
    threads: [threads.geometryAndMeasure],
    lessons: [
      [
        "checking-and-further-securing-understanding-of-pythagoras-theorem",
        "Checking and further securing understanding of Pythagoras' theorem",
      ],
      [
        "using-pythagoras-theorem-to-justify-a-right-angled-triangle",
        "Using Pythagoras' theorem to justify a right-angled triangle",
      ],
      [
        "calculating-the-length-of-a-line-segment",
        "Calculating the length of a line segment",
      ],
      [
        "checking-and-securing-understanding-of-the-unit-circle",
        "Checking and securing understanding of the unit circle",
      ],
      [
        "checking-and-securing-understanding-of-sine-ratio-problems",
        "Checking and securing understanding of sine ratio problems",
      ],
      [
        "checking-and-securing-understanding-of-cosine-problems",
        "Checking and securing understanding of cosine problems",
      ],
      [
        "checking-and-securing-understanding-of-tangent-ratio-problems",
        "Checking and securing understanding of tangent ratio problems",
      ],
      [
        "calculate-trigonometric-ratios-for-30-and-60",
        "Calculate trigonometric ratios for 30° and 60°",
      ],
      [
        "calculate-trigonometric-ratios-for-0-45-and-90",
        "Calculate trigonometric ratios for 0°, 45° and 90°",
      ],
      [
        "applying-trigonometric-ratios-in-context",
        "Applying trigonometric ratios in context",
      ],
      [
        "problem-solving-with-right-angled-trigonometry",
        "Problem solving with right-angled trigonometry",
      ],
    ],
  },
  {
    slug: "plans-and-elevations",
    title: "Plans and elevations",
    year: "10",
    order: 19,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    threads: [threads.geometryAndMeasure],
    lessons: [
      [
        "checking-and-securing-understanding-of-accurate-drawings",
        "Checking and securing understanding of accurate drawings",
      ],
      ["representing-3d-shapes-in-2d", "Representing 3D shapes in 2D"],
      [
        "drawing-the-plan-and-elevations-of-a-solid",
        "Drawing the plan and elevations of a solid",
      ],
      [
        "drawing-the-solid-from-the-plan-and-elevations",
        "Drawing the solid from the plan and elevations",
      ],
      [
        "problem-solving-with-plans-and-elevations",
        "Problem solving with plans and elevations",
      ],
    ],
  },
  {
    slug: "right-angled-trigonometry",
    title: "Right-angled trigonometry",
    year: "10",
    order: 20,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    planned_number_of_lessons: 14,
    threads: [threads.geometryAndMeasure],
    lessons: [
      [
        "checking-and-further-securing-understanding-of-pythagoras-theorem",
        "Checking and further securing understanding of Pythagoras' theorem",
      ],
      [
        "using-pythagoras-theorem-to-justify-a-right-angled-triangle",
        "Using Pythagoras' theorem to justify a right-angled triangle",
      ],
      [
        "calculating-the-length-of-a-line-segment",
        "Calculating the length of a line segment",
      ],
      [
        "checking-and-securing-understanding-of-the-unit-circle",
        "Checking and securing understanding of the unit circle",
      ],
      [
        "checking-and-securing-understanding-of-sine-ratio-problems",
        "Checking and securing understanding of sine ratio problems",
      ],
      [
        "checking-and-securing-understanding-of-cosine-problems",
        "Checking and securing understanding of cosine problems",
      ],
      [
        "checking-and-securing-understanding-of-tangent-ratio-problems",
        "Checking and securing understanding of tangent ratio problems",
      ],
      [
        "calculate-trigonometric-ratios-for-30-and-60",
        "Calculate trigonometric ratios for 30° and 60°",
      ],
      [
        "calculate-trigonometric-ratios-for-0-45-and-90",
        "Calculate trigonometric ratios for 0°, 45° and 90°",
      ],
      [
        "applying-trigonometric-ratios-in-context",
        "Applying trigonometric ratios in context",
      ],
      [
        "applying-pythagoras-theorem-in-3d",
        "Applying Pythagoras' theorem in 3D",
      ],
      [
        "applying-trigonometric-ratios-in-3d",
        "Applying trigonometric ratios in 3D",
      ],
      [
        "advanced-problem-solving-with-right-angled-trigonometry",
        "Advanced problem solving with right-angled trigonometry",
      ],
    ],
  },
  {
    slug: "bearings",
    title: "Bearings",
    year: "10",
    order: 20,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    threads: [threads.geometryAndMeasure],
    lessons: [
      [
        "checking-and-securing-understanding-of-scaled-drawings",
        "Checking and securing understanding of scaled drawings",
      ],
      [
        "checking-and-securing-understanding-of-drawing-accurate-scaled-diagrams",
        "Checking and securing understanding of drawing accurate scaled diagrams",
      ],
      ["following-a-bearing", "Following a bearing"],
      ["finding-a-bearing", "Finding a bearing"],
      ["reverse-bearings", "Reverse bearings"],
      ["problem-solving-with-bearings", "Problem solving with bearings"],
    ],
  },
  {
    slug: "bearings",
    title: "Bearings",
    year: "10",
    order: 21,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    threads: [threads.geometryAndMeasure],
    lessons: [
      [
        "checking-and-securing-understanding-of-scaled-drawings",
        "Checking and securing understanding of scaled drawings",
      ],
      [
        "checking-and-securing-understanding-of-drawing-accurate-scaled-diagrams",
        "Checking and securing understanding of drawing accurate scaled diagrams",
      ],
      ["following-a-bearing", "Following a bearing"],
      ["finding-a-bearing", "Finding a bearing"],
      ["reverse-bearings", "Reverse bearings"],
      ["problem-solving-with-bearings", "Problem solving with bearings"],
    ],
  },
  {
    slug: "algebraic-fractions",
    title: "Algebraic fractions",
    year: "11",
    order: 1,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    planned_number_of_lessons: 8,
    threads: [threads.algebra],
    lessons: [
      [
        "checking-and-securing-understanding-of-solving-with-simple-algebraic-fractions",
        "Checking and securing understanding of solving with simple algebraic fractions",
      ],
      [
        "checking-and-securing-understanding-of-changing-the-subject-with-simple-algebraic-fractions",
        "Checking and securing understanding of changing the subject with simple algebraic fractions",
      ],
    ],
  },
  {
    slug: "algebraic-fractions",
    title: "Algebraic fractions",
    year: "11",
    order: 1,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    threads: [threads.algebra],
    lessons: [
      [
        "checking-and-securing-understanding-of-solving-with-simple-algebraic-fractions",
        "Checking and securing understanding of solving with simple algebraic fractions",
      ],
      ["simplifying-algebraic-fractions", "Simplifying algebraic fractions"],
      [
        "operations-with-algebraic-fractions",
        "Operations with algebraic fractions",
      ],
      [
        "solving-equations-with-algebraic-fractions",
        "Solving equations with algebraic fractions",
      ],
      [
        "checking-and-securing-understanding-of-changing-the-subject-with-simple-algebraic-fractions",
        "Checking and securing understanding of changing the subject with simple algebraic fractions",
      ],
      [
        "changing-the-subject-with-multiple-algebraic-fractions",
        "Changing the subject with multiple algebraic fractions",
      ],
      [
        "changing-the-subject-where-the-variable-appears-in-multiple-terms",
        "Changing the subject where the variable appears in multiple terms",
      ],
      [
        "problem-solving-with-advanced-algebraic-fractions",
        "Problem solving with advanced algebraic fractions",
      ],
    ],
  },
  {
    slug: "non-right-angled-trigonometry",
    title: "Non right-angled trigonometry",
    year: "11",
    order: 2,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    threads: [threads.algebra, threads.geometryAndMeasure],
    lessons: [
      [
        "checking-and-securing-understanding-of-trigonometric-ratios",
        "Checking and securing understanding of trigonometric ratios",
      ],
      [
        "drawing-the-sine-and-cosine-graphs",
        "Drawing the sine and cosine graphs",
      ],
      ["drawing-the-tangent-graph", "Drawing the tangent graph"],
      [
        "interpreting-the-trigonometric-graphs",
        "Interpreting the trigonometric graphs",
      ],
      ["the-area-of-any-triangle", "The area of any triangle"],
      [
        "calculating-the-area-of-any-triangle-when-the-height-is-not-known",
        "Calculating the area of any triangle when the height is not known",
      ],
      ["the-sine-rule", "The sine rule"],
      ["the-cosine-rule", "The cosine rule"],
      ["using-the-sine-and-cosine-rules", "Using the sine and cosine rules"],
      [
        "considering-the-appropriate-trigonometric-rule",
        "Considering the appropriate trigonometric rule",
      ],
      [
        "problem-solving-with-non-right-angled-trigonometry",
        "Problem solving with non right-angled trigonometry",
      ],
    ],
  },
  {
    slug: "2d-and-3d-shape-surface-area-and-volume-pyramids-spheres-and-cones",
    title:
      "2D and 3D shape: surface area and volume (pyramids, spheres and cones)",
    year: "11",
    order: 3,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    planned_number_of_lessons: 19,
    threads: [threads.geometryAndMeasure],
    lessons: [
      [
        "checking-and-securing-understanding-of-nets-of-solids",
        "Checking and securing understanding of nets of solids",
      ],
      [
        "checking-and-securing-understanding-of-volume-of-prisms",
        "Checking and securing understanding of volume of prisms",
      ],
      [
        "checking-and-securing-understanding-of-surface-area-of-cuboids",
        "Checking and securing understanding of surface area of cuboids",
      ],
      [
        "checking-and-securing-understanding-of-surface-area-of-other-prisms",
        "Checking and securing understanding of surface area of other prisms",
      ],
      [
        "checking-and-securing-understanding-of-volume-of-a-cylinder",
        "Checking and securing understanding of volume of a cylinder",
      ],
      [
        "checking-and-securing-understanding-of-surface-area-of-a-cylinder",
        "Checking and securing understanding of surface area of a cylinder",
      ],
      ["the-surface-area-of-a-pyramid", "The surface area of a pyramid"],
      ["the-volume-of-a-pyramid", "The volume of a pyramid"],
      ["the-surface-area-of-a-sphere", "The surface area of a sphere"],
      ["the-volume-of-a-sphere", "The volume of a sphere"],
      ["the-surface-area-of-a-cone", "The surface area of a cone"],
      ["the-volume-of-a-cone", "The volume of a cone"],
      ["surface-area-of-composite-solids", "Surface area of composite solids"],
      ["volume-of-composite-solids", "Volume of composite solids"],
      [
        "problem-solving-with-further-surface-area-and-volume",
        "Problem solving with further surface area and volume",
      ],
    ],
  },
  {
    slug: "2d-and-3d-shape-surface-area-and-volume-pyramids-spheres-and-cones",
    title:
      "2D and 3D shape: surface area and volume (pyramids, spheres and cones)",
    year: "11",
    order: 3,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    planned_number_of_lessons: 19,
    threads: [threads.geometryAndMeasure],
    lessons: [
      [
        "checking-and-securing-understanding-of-nets-of-solids",
        "Checking and securing understanding of nets of solids",
      ],
      [
        "checking-and-securing-understanding-of-volume-of-prisms",
        "Checking and securing understanding of volume of prisms",
      ],
      [
        "checking-and-securing-understanding-of-surface-area-of-cuboids",
        "Checking and securing understanding of surface area of cuboids",
      ],
      [
        "checking-and-securing-understanding-of-surface-area-of-other-prisms",
        "Checking and securing understanding of surface area of other prisms",
      ],
      [
        "checking-and-securing-understanding-of-volume-of-a-cylinder",
        "Checking and securing understanding of volume of a cylinder",
      ],
      [
        "checking-and-securing-understanding-of-surface-area-of-a-cylinder",
        "Checking and securing understanding of surface area of a cylinder",
      ],
      ["the-surface-area-of-a-pyramid", "The surface area of a pyramid"],
      ["the-volume-of-a-pyramid", "The volume of a pyramid"],
      ["the-surface-area-of-a-sphere", "The surface area of a sphere"],
      ["the-volume-of-a-sphere", "The volume of a sphere"],
      ["the-surface-area-of-a-cone", "The surface area of a cone"],
      ["the-volume-of-a-cone", "The volume of a cone"],
      ["surface-area-of-composite-solids", "Surface area of composite solids"],
      ["volume-of-composite-solids", "Volume of composite solids"],
      ["volume-of-a-frustum-of-a-cone", "Volume of a frustum of a cone"],
      [
        "surface-area-of-a-frustum-of-a-cone",
        "Surface area of a frustum of a cone",
      ],
      [
        "forming-equations-involving-complex-shape-calculations",
        "Forming equations involving complex shape calculations",
      ],
      [
        "advanced-problem-solving-with-further-surface-area-and-volume",
        "Advanced problem solving with further surface area and volume",
      ],
    ],
  },
  {
    slug: "conditional-probability",
    title: "Conditional probability",
    year: "11",
    order: 4,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    planned_number_of_lessons: 19,
    threads: [threads.probability],
    lessons: [
      [
        "checking-and-securing-displaying-outcomes",
        "Checking and securing displaying outcomes",
      ],
      [
        "checking-and-securing-exhaustive-events",
        "Checking and securing exhaustive events",
      ],
      ["probabilities-involving-algebra", "Probabilities involving algebra"],
      ["frequency-trees", "Frequency trees"],
      [
        "checking-and-securing-calculating-probabilities-from-tables",
        "Checking and securing calculating probabilities from tables",
      ],
      [
        "checking-and-securing-calculating-probabilities-from-diagrams",
        "Checking and securing calculating probabilities from diagrams",
      ],
      ["experimental-probability", "Experimental probability"],
      [
        "experimental-vs-theoretical-probability",
        "Experimental vs theoretical probability",
      ],
      ["set-notation", "Set notation"],
      [
        "conditional-probability-in-a-two-way-table",
        "Conditional probability in a two-way table",
      ],
      [
        "conditional-probability-in-a-venn-diagram",
        "Conditional probability in a Venn diagram",
      ],
      [
        "conditional-probability-in-a-tree-diagram",
        "Conditional probability in a tree diagram",
      ],
      [
        "problem-solving-with-conditional-probability",
        "Problem solving with conditional probability",
      ],
    ],
  },
  {
    slug: "conditional-probability",
    title: "Conditional probability",
    year: "11",
    order: 4,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    planned_number_of_lessons: 19,
    threads: [threads.probability],
    lessons: [
      [
        "checking-and-securing-displaying-outcomes",
        "Checking and securing displaying outcomes",
      ],
      [
        "checking-and-securing-exhaustive-events",
        "Checking and securing exhaustive events",
      ],
      ["probabilities-involving-algebra", "Probabilities involving algebra"],
      ["frequency-trees", "Frequency trees"],
      [
        "checking-and-securing-calculating-probabilities-from-tables",
        "Checking and securing calculating probabilities from tables",
      ],
      [
        "checking-and-securing-calculating-probabilities-from-diagrams",
        "Checking and securing calculating probabilities from diagrams",
      ],
      ["experimental-probability", "Experimental probability"],
      [
        "experimental-vs-theoretical-probability",
        "Experimental vs theoretical probability",
      ],
      ["set-notation", "Set notation"],
      [
        "conditional-probability-in-a-two-way-table",
        "Conditional probability in a two-way table",
      ],
      [
        "conditional-probability-in-a-venn-diagram",
        "Conditional probability in a Venn diagram",
      ],
      [
        "conditional-probability-in-a-tree-diagram",
        "Conditional probability in a tree diagram",
      ],
      [
        "algebra-in-tree-and-venn-diagrams",
        "Algebra in tree and Venn diagrams",
      ],
      [
        "constructing-three-event-venn-diagrams",
        "Constructing three event Venn diagrams",
      ],
      [
        "probabilities-in-three-event-venn-diagrams",
        "Probabilities in three event Venn diagrams",
      ],
      [
        "comparing-multiple-representations-to-calculate-conditional-probabilities",
        "Comparing multiple representations to calculate conditional probabilities",
      ],
      ["combinations", "Combinations"],
      [
        "advanced-problem-solving-with-conditional-probability",
        "Advanced problem solving with conditional probability",
      ],
    ],
  },
  {
    slug: "compound-measures",
    title: "Compound measures",
    year: "11",
    order: 5,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    planned_number_of_lessons: 11,
    threads: [threads.ratioAndProportion],
    lessons: [
      [
        "checking-and-further-securing-understanding-of-direct-proportion-in-context",
        "Checking and further securing understanding of direct proportion in context",
      ],
      ["compound-measures-for-speed", "Compound measures for speed"],
      ["compound-measures-for-density", "Compound measures for density"],
      ["compound-measures-for-pressure", "Compound measures for pressure"],
      [
        "converting-between-metric-speed-measures",
        "Converting between metric speed measures",
      ],
      [
        "converting-between-metric-and-imperial-speed-measures",
        "Converting between metric and imperial speed measures",
      ],
      ["combining-speeds", "Combining speeds"],
      ["combining-densities", "Combining densities"],
      [
        "problem-solving-with-compound-measures",
        "Problem solving with compound measures",
      ],
    ],
  },
  {
    slug: "compound-measures",
    title: "Compound measures",
    year: "11",
    order: 5,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    planned_number_of_lessons: 11,
    threads: [threads.ratioAndProportion],
    lessons: [
      [
        "checking-and-further-securing-understanding-of-direct-proportion-in-context",
        "Checking and further securing understanding of direct proportion in context",
      ],
      ["compound-measures-for-speed", "Compound measures for speed"],
      ["compound-measures-for-density", "Compound measures for density"],
      ["compound-measures-for-pressure", "Compound measures for pressure"],
      [
        "converting-between-metric-speed-measures",
        "Converting between metric speed measures",
      ],
      [
        "converting-between-metric-and-imperial-speed-measures",
        "Converting between metric and imperial speed measures",
      ],
      [
        "converting-between-other-compound-measures",
        "Converting between other compound measures",
      ],
      ["combining-speeds", "Combining speeds"],
      ["combining-densities", "Combining densities"],
      [
        "advanced-problem-solving-with-compound-measures",
        "Advanced problem solving with compound measures",
      ],
    ],
  },
  {
    slug: "real-life-graphs",
    title: "Real-life graphs",
    year: "11",
    order: 6,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    planned_number_of_lessons: 17,
    threads: [threads.algebra, threads.ratioAndProportion],
    lessons: [
      [
        "checking-and-securing-understanding-of-reading-from-context-based-graphs",
        "Checking and securing understanding of reading from context-based graphs",
      ],
      [
        "checking-and-securing-understanding-of-drawing-distance-time-graphs",
        "Checking and securing understanding of drawing distance-time graphs",
      ],
      ["distance-time-graphs", "Distance-time graphs"],
      ["speed-time-graphs", "Speed-time graphs"],
      ["non-linear-distance-time-graphs", "Non-linear distance-time graphs"],
      [
        "interpreting-and-drawing-real-life-graphs",
        "Interpreting and drawing real-life graphs",
      ],
      [
        "problem-solving-with-real-life-graphs",
        "Problem solving with real-life graphs",
      ],
    ],
  },
  {
    slug: "real-life-graphs",
    title: "Real-life graphs",
    year: "11",
    order: 6,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    planned_number_of_lessons: 17,
    threads: [threads.algebra, threads.ratioAndProportion],
    lessons: [
      [
        "checking-and-securing-understanding-of-reading-from-context-based-graphs",
        "Checking and securing understanding of reading from context-based graphs",
      ],
      [
        "checking-and-securing-understanding-of-drawing-distance-time-graphs",
        "Checking and securing understanding of drawing distance-time graphs",
      ],
      ["distance-time-graphs", "Distance-time graphs"],
      ["speed-time-graphs", "Speed-time graphs"],
      ["non-linear-distance-time-graphs", "Non-linear distance-time graphs"],
      [
        "interpreting-and-drawing-real-life-graphs",
        "Interpreting and drawing real-life graphs",
      ],
      [
        "interpreting-and-drawing-more-real-life-graphs",
        "Interpreting and drawing more real-life graphs",
      ],
      ["calculating-the-rate-of-change", "Calculating the rate of change"],
      [
        "estimating-the-gradient-of-a-curve",
        "Estimating the gradient of a curve",
      ],
      [
        "improving-the-estimate-of-the-gradient-of-a-curve",
        "Improving the estimate of the gradient of a curve",
      ],
      [
        "finding-the-equation-of-a-radius-of-a-circle",
        "Finding the equation of a radius of a circle",
      ],
      [
        "finding-the-equation-of-the-tangent-to-a-circle",
        "Finding the equation of the tangent to a circle",
      ],
      [
        "calculating-journeys-from-linear-speed-time-graphs",
        "Calculating journeys from linear speed-time graphs",
      ],
      [
        "estimating-journeys-from-non-linear-graphs",
        "Estimating journeys from non-linear graphs",
      ],
      [
        "efficiently-estimating-journeys-from-non-linear-graphs",
        "Efficiently estimating journeys from non-linear graphs",
      ],
      [
        "advanced-problem-solving-with-real-life-graphs",
        "Advanced problem solving with real-life graphs",
      ],
    ],
  },
  {
    slug: "direct-and-inverse-proportion",
    title: "Direct and inverse proportion",
    year: "11",
    order: 7,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    planned_number_of_lessons: 9,
    threads: [threads.ratioAndProportion],
    lessons: [
      [
        "checking-and-securing-understanding-of-direct-proportion-graphs",
        "Checking and securing understanding of direct proportion graphs",
      ],
      [
        "checking-and-securing-understanding-of-inverse-proportion-graphs",
        "Checking and securing understanding of inverse proportion graphs",
      ],
    ],
  },
  {
    slug: "direct-and-inverse-proportion",
    title: "Direct and inverse proportion",
    year: "11",
    order: 7,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    threads: [threads.ratioAndProportion],
    lessons: [
      [
        "checking-and-securing-understanding-of-direct-proportion-graphs",
        "Checking and securing understanding of direct proportion graphs",
      ],
      [
        "checking-and-securing-understanding-of-inverse-proportion-graphs",
        "Checking and securing understanding of inverse proportion graphs",
      ],
      ["abstract-direct-proportion", "Abstract direct proportion"],
      [
        "finding-the-constant-of-proportionality-for-direct-proportion",
        "Finding the constant of proportionality for direct proportion",
      ],
      [
        "finding-the-constant-of-proportionality-for-directly-proportional-relationships",
        "Finding the constant of proportionality for directly proportional relationships",
      ],
      ["abstract-inverse-proportion", "Abstract inverse proportion"],
      [
        "finding-the-constant-of-proportionality-for-inverse-proportion",
        "Finding the constant of proportionality for inverse proportion",
      ],
      [
        "proportion-modelled-algebraically",
        "Proportion modelled algebraically",
      ],
      [
        "problem-solving-with-direct-and-inverse-proportion",
        "Problem solving with direct and inverse proportion",
      ],
    ],
  },
  {
    slug: "functions-and-proof",
    title: "Functions and proof",
    year: "11",
    order: 8,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    threads: [threads.algebra],
    lessons: [
      [
        "checking-and-securing-understanding-of-functions",
        "Checking and securing understanding of functions",
      ],
      ["defining-function-notation", "Defining function notation"],
      [
        "finding-the-inverse-of-a-function",
        "Finding the inverse of a function",
      ],
      ["writing-composite-functions", "Writing composite functions"],
      [
        "solving-equations-involving-functions",
        "Solving equations involving functions",
      ],
      [
        "solving-equations-involving-composite-functions",
        "Solving equations involving composite functions",
      ],
      [
        "general-algebraic-forms-for-specific-number-properties",
        "General algebraic forms for specific number properties",
      ],
      [
        "making-conjectures-about-patterns-and-relationships",
        "Making conjectures about patterns and relationships",
      ],
      [
        "proving-or-disproving-a-statement",
        "Proving or disproving a statement",
      ],
      [
        "writing-a-generalised-statement-about-specific-number-properties",
        "Writing a generalised statement about specific number properties",
      ],
      ["writing-a-proof", "Writing a proof"],
      ["logical-arguments", "Logical arguments"],
      [
        "multiple-approaches-to-logical-arguments",
        "Multiple approaches to logical arguments",
      ],
      [
        "problem-solving-with-functions-and-proof",
        "Problem solving with functions and proof",
      ],
    ],
  },
  {
    slug: "further-sequences",
    title: "Further sequences",
    year: "11",
    order: 9,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    planned_number_of_lessons: 13,
    threads: [threads.algebra],
    lessons: [
      [
        "checking-and-securing-understanding-of-special-number-sequences",
        "Checking and securing understanding of special number sequences",
      ],
      [
        "fibonacci-and-alternating-sequences",
        "Fibonacci and alternating sequences",
      ],
      [
        "checking-and-securing-rules-for-generating-arithmetic-sequences",
        "Checking and securing rules for generating arithmetic sequences",
      ],
      [
        "identifying-values-in-an-arithmetic-sequence",
        "Identifying values in an arithmetic sequence",
      ],
      [
        "reasoning-about-values-in-an-arithmetic-sequence",
        "Reasoning about values in an arithmetic sequence",
      ],
      [
        "conditions-in-arithmetic-sequences",
        "Conditions in arithmetic sequences",
      ],
      [
        "arithmetic-sequences-and-their-graphs",
        "Arithmetic sequences and their graphs",
      ],
      ["introducing-quadratic-sequences", "Introducing quadratic sequences"],
      ["quadratic-sequences", "Quadratic sequences"],
      [
        "checking-and-securing-understanding-of-geometric-sequences",
        "Checking and securing understanding of geometric sequences",
      ],
      ["sequence-notation", "Sequence notation"],
      [
        "advanced-problem-solving-with-further-sequences",
        "Advanced problem solving with further sequences",
      ],
    ],
  },
  {
    slug: "further-sequences",
    title: "Further sequences",
    year: "11",
    order: 9,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    planned_number_of_lessons: 13,
    threads: [threads.algebra],
    lessons: [
      [
        "checking-and-securing-understanding-of-special-number-sequences",
        "Checking and securing understanding of special number sequences",
      ],
      [
        "fibonacci-and-alternating-sequences",
        "Fibonacci and alternating sequences",
      ],
      [
        "checking-and-securing-rules-for-generating-arithmetic-sequences",
        "Checking and securing rules for generating arithmetic sequences",
      ],
      [
        "identifying-values-in-an-arithmetic-sequence",
        "Identifying values in an arithmetic sequence",
      ],
      [
        "reasoning-about-values-in-an-arithmetic-sequence",
        "Reasoning about values in an arithmetic sequence",
      ],
      [
        "conditions-in-arithmetic-sequences",
        "Conditions in arithmetic sequences",
      ],
      [
        "arithmetic-sequences-and-their-graphs",
        "Arithmetic sequences and their graphs",
      ],
      [
        "checking-and-securing-understanding-of-geometric-sequences",
        "Checking and securing understanding of geometric sequences",
      ],
      [
        "problem-solving-with-further-sequences",
        "Problem solving with further sequences",
      ],
    ],
  },
  {
    slug: "iteration",
    title: "Iteration",
    year: "11",
    order: 10,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    threads: [threads.algebra],
    lessons: [
      [
        "checking-and-securing-understanding-of-compound-interest-calculations",
        "Checking and securing understanding of compound interest calculations",
      ],
      ["building-on-composite-functions", "Building on composite functions"],
      ["evaluating-iterative-formulas", "Evaluating iterative formulas"],
      [
        "approximating-solutions-to-equations",
        "Approximating solutions to equations",
      ],
      ["signs-of-a-solution", "Signs of a solution"],
      ["problem-solving-with-iteration", "Problem solving with iteration"],
    ],
  },
  {
    slug: "graphical-representations-of-data-cumulative-frequency-and-histograms",
    title:
      "Graphical representations of data: cumulative frequency and histograms",
    year: "11",
    order: 11,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    threads: [threads.statistics],
    lessons: [
      [
        "constructing-a-cumulative-frequency-graph",
        "Constructing a cumulative frequency graph",
      ],
      [
        "interpreting-a-cumulative-frequency-graph",
        "Interpreting a cumulative frequency graph",
      ],
      ["constructing-box-plots", "Constructing box plots"],
      ["comparing-box-plots", "Comparing box plots"],
      ["interquartile-range", "Interquartile range"],
      ["histograms-with-equal-bar-width", "Histograms with equal bar width"],
      [
        "histograms-with-unequal-bar-width",
        "Histograms with unequal bar width",
      ],
      [
        "moving-between-tables-and-histograms",
        "Moving between tables and histograms",
      ],
      [
        "summary-statistics-from-histograms",
        "Summary statistics from histograms",
      ],
      [
        "constructing-histograms-and-box-plots-using-technology",
        "Constructing histograms and box plots using technology",
      ],
      [
        "problem-solving-with-cumulative-frequency-and-histograms",
        "Problem solving with cumulative frequency and histograms",
      ],
    ],
  },
  {
    slug: "inequalities",
    title: "Inequalities",
    year: "11",
    order: 12,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    planned_number_of_lessons: 15,
    threads: [threads.algebra],
    lessons: [
      [
        "checking-and-securing-understanding-of-simultaneous-equations",
        "Checking and securing understanding of simultaneous equations",
      ],
      [
        "non-solutions-to-simultaneous-linear-equations",
        "Non-solutions to simultaneous linear equations",
      ],
      ["inequalities-on-number-lines", "Inequalities on number lines"],
      [
        "solving-simple-linear-inequalities",
        "Solving simple linear inequalities",
      ],
      [
        "solving-more-complicated-linear-inequalities",
        "Solving more complicated linear inequalities",
      ],
      ["linear-inequalities-in-context", "Linear inequalities in context"],
      [
        "problem-solving-with-linear-inequalities",
        "Problem solving with linear inequalities",
      ],
    ],
  },
  {
    slug: "inequalities",
    title: "Inequalities",
    year: "11",
    order: 12,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    planned_number_of_lessons: 15,
    threads: [threads.algebra],
    lessons: [
      [
        "checking-and-securing-understanding-of-simultaneous-equations",
        "Checking and securing understanding of simultaneous equations",
      ],
      [
        "non-solutions-to-simultaneous-linear-equations",
        "Non-solutions to simultaneous linear equations",
      ],
      ["inequalities-on-number-lines", "Inequalities on number lines"],
      [
        "solving-simple-linear-inequalities",
        "Solving simple linear inequalities",
      ],
      [
        "solving-more-complicated-linear-inequalities",
        "Solving more complicated linear inequalities",
      ],
      ["linear-inequalities-in-context", "Linear inequalities in context"],
      ["a-single-solution-set", "A single solution set"],
      ["solution-set-notation", "Solution set notation"],
      [
        "solving-a-linear-inequality-graphically",
        "Solving a linear inequality graphically",
      ],
      [
        "solving-a-set-of-linear-inequalities-graphically",
        "Solving a set of linear inequalities graphically",
      ],
      [
        "relating-graphical-solutions-to-algebraic-solutions-for-inequalities",
        "Relating graphical solutions to algebraic solutions for inequalities",
      ],
      [
        "solving-quadratic-inequalities-in-one-variable-graphically",
        "Solving quadratic inequalities in one variable graphically",
      ],
      [
        "solving-quadratic-inequalities-algebraically",
        "Solving quadratic inequalities algebraically",
      ],
      [
        "advanced-problem-solving-with-linear-inequalities",
        "Advanced problem solving with linear inequalities",
      ],
    ],
  },
  {
    slug: "vectors",
    title: "Vectors",
    year: "11",
    order: 13,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    planned_number_of_lessons: 16,
    threads: [threads.geometryAndMeasure],
    lessons: [
      [
        "checking-and-securing-understanding-of-translations",
        "Checking and securing understanding of translations",
      ],
      ["column-vectors", "Column vectors"],
      ["parallel-vectors", "Parallel vectors"],
      ["addition-with-vectors", "Addition with vectors"],
      ["subtraction-with-vectors", "Subtraction with vectors"],
      ["multiplication-with-vectors", "Multiplication with vectors"],
      [
        "fluency-in-arithmetic-procedures-with-vectors",
        "Fluency in arithmetic procedures with vectors",
      ],
      ["problem-solving-with-vectors", "Problem solving with vectors"],
    ],
  },
  {
    slug: "vectors",
    title: "Vectors",
    year: "11",
    order: 13,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    planned_number_of_lessons: 16,
    threads: [threads.geometryAndMeasure],
    lessons: [
      [
        "checking-and-securing-understanding-of-translations",
        "Checking and securing understanding of translations",
      ],
      ["column-vectors", "Column vectors"],
      ["parallel-vectors", "Parallel vectors"],
      ["addition-with-vectors", "Addition with vectors"],
      ["subtraction-with-vectors", "Subtraction with vectors"],
      ["multiplication-with-vectors", "Multiplication with vectors"],
      [
        "fluency-in-arithmetic-procedures-with-vectors",
        "Fluency in arithmetic procedures with vectors",
      ],
      ["algebraic-vector-notation", "Algebraic vector notation"],
      [
        "parallel-vectors-in-algebraic-vector-notation",
        "Parallel vectors in algebraic vector notation",
      ],
      [
        "the-sum-and-difference-with-algebraic-vector-notation",
        "The sum and difference with algebraic vector notation",
      ],
      [
        "fluency-in-arithmetic-procedures-with-algebraic-vector-notation",
        "Fluency in arithmetic procedures with algebraic vector notation",
      ],
      [
        "calculating-the-magnitude-of-a-vector",
        "Calculating the magnitude of a vector",
      ],
      ["dividing-vectors-into-ratios", "Dividing vectors into ratios"],
      ["geometric-proofs-with-vectors", "Geometric proofs with vectors"],
      [
        "advanced-problem-solving-with-vectors",
        "Advanced problem solving with vectors",
      ],
    ],
  },
  {
    slug: "loci-and-construction",
    title: "Loci and construction",
    year: "11",
    order: 14,
    keystage_slug: "ks4",
    tier: "Foundation",
    tier_slug: "foundation",
    planned_number_of_lessons: 14,
    threads: [threads.geometryAndMeasure],
    lessons: [
      [
        "checking-and-securing-understanding-of-constructing-the-perpendicular-bisector-of-a-line-segment",
        "Checking and securing understanding of constructing the perpendicular bisector of a line segment",
      ],
      [
        "checking-and-securing-understanding-of-constructing-a-perpendicular-to-a-given-line-through-a-point",
        "Checking and securing understanding of constructing a perpendicular to a given line through a point",
      ],
      [
        "checking-and-securing-understanding-of-bisecting-an-angle",
        "Checking and securing understanding of bisecting an angle",
      ],
      [
        "constructing-angles-of-90-and-45",
        "Constructing angles of  90° and 45°",
      ],
      [
        "constructing-a-triangle-given-three-side-lengths-using-compasses",
        "Constructing a triangle given three side lengths using compasses",
      ],
      [
        "constructing-a-triangle-given-two-side-lengths-and-the-angle-between-them-using-a-compass",
        "Constructing a triangle given two side lengths and the angle between them using a compass",
      ],
      [
        "constructing-a-triangle-given-two-angles-and-the-side-length-between-them",
        "Constructing a triangle given two angles and the side length between them",
      ],
      [
        "constructing-a-right-angled-triangle-given-the-length-of-the-hypotenuse-and-one-other-side-length",
        "Constructing a right-angled triangle given the length of the hypotenuse and one other side length",
      ],
      [
        "constructing-a-triangle-given-two-side-lengths-and-an-angle-not-between-them",
        "Constructing a triangle given two side lengths and an angle not between them",
      ],
      ["constructing-loci", "Constructing loci"],
      [
        "applying-constructions-to-loci-problems",
        "Applying constructions to loci problems",
      ],
      ["solving-loci-problems-in-context", "Solving loci problems in context"],
      [
        "problem-solving-with-loci-and-constructions",
        "Problem solving with loci and constructions",
      ],
    ],
  },
  {
    slug: "loci-and-construction",
    title: "Loci and construction",
    year: "11",
    order: 14,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    planned_number_of_lessons: 14,
    threads: [threads.geometryAndMeasure],
    lessons: [
      [
        "checking-and-securing-understanding-of-constructing-the-perpendicular-bisector-of-a-line-segment",
        "Checking and securing understanding of constructing the perpendicular bisector of a line segment",
      ],
      [
        "checking-and-securing-understanding-of-constructing-a-perpendicular-to-a-given-line-through-a-point",
        "Checking and securing understanding of constructing a perpendicular to a given line through a point",
      ],
      [
        "checking-and-securing-understanding-of-bisecting-an-angle",
        "Checking and securing understanding of bisecting an angle",
      ],
      [
        "constructing-angles-of-90-and-45",
        "Constructing angles of  90° and 45°",
      ],
      [
        "constructing-a-triangle-given-three-side-lengths-using-compasses",
        "Constructing a triangle given three side lengths using compasses",
      ],
      [
        "constructing-a-triangle-given-two-side-lengths-and-the-angle-between-them-using-a-compass",
        "Constructing a triangle given two side lengths and the angle between them using a compass",
      ],
      [
        "constructing-a-triangle-given-two-angles-and-the-side-length-between-them",
        "Constructing a triangle given two angles and the side length between them",
      ],
      [
        "constructing-a-right-angled-triangle-given-the-length-of-the-hypotenuse-and-one-other-side-length",
        "Constructing a right-angled triangle given the length of the hypotenuse and one other side length",
      ],
      [
        "constructing-a-triangle-given-two-side-lengths-and-an-angle-not-between-them",
        "Constructing a triangle given two side lengths and an angle not between them",
      ],
      ["constructing-loci", "Constructing loci"],
      [
        "applying-constructions-to-loci-problems",
        "Applying constructions to loci problems",
      ],
      ["solving-loci-problems-in-context", "Solving loci problems in context"],
      [
        "advanced-problem-solving-with-loci-and-constructions",
        "Advanced problem solving with loci and constructions",
      ],
    ],
  },
  {
    slug: "transformations-of-graphs",
    title: "Transformations of graphs",
    year: "11",
    order: 15,
    keystage_slug: "ks4",
    tier: "Higher",
    tier_slug: "higher",
    threads: [threads.algebra],
    lessons: [
      [
        "checking-and-securing-understanding-of-function-notation",
        "Checking and securing understanding of function notation",
      ],
      [
        "checking-and-securing-understanding-of-moving-between-function-notation-and-the-definition",
        "Checking and securing understanding of moving between function notation and the definition",
      ],
      [
        "transforming-graphs-y-equals-f-x-plus-a-fg854",
        "Transforming graphs: y = f(x) + a",
      ],
      [
        "transforming-graphs-y-equals-f-x-plus-a",
        "Transforming graphs: y = f(x + a)",
      ],
      [
        "transforming-graphs-y-equals-f-x-fb856",
        "Transforming graphs: y = −f(x)",
      ],
      ["transforming-graphs-y-equals-f-x", "Transforming graphs: y = f(−x)"],
      ["transforming-graphs-y-equals-af-x", "Transforming graphs: y = af(x)"],
      ["transforming-graphs-y-equals-f-ax", "Transforming graphs: y = f(ax)"],
      [
        "transforming-graphs-combinations-of-transformations",
        "Transforming graphs: combinations of transformations",
      ],
      [
        "problem-solving-with-graph-transformations",
        "Problem solving with graph transformations",
      ],
    ],
  },
];

export const mathsSecondaryProps = createProgrammeProps({
  subjectSlug: "maths",
  subjectTitle: "Maths",
  phaseSlug: "secondary",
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
    actions: {
      related_subject_slugs: ["financial-education"],
    },
  },
  units,
  subjectPhaseSanityData: {
    id: "f155d015-034a-4591-9f4a-351bfaabee4e",
    slug: "maths-secondary",
    bodyCopy:
      "Our maths curriculum helps pupils build understanding and fluency – developing reasoning, problem-solving and confidence through carefully structured lessons and clear models.",
    bullets: [
      "National curriculum aligned",
      "Sequenced, flexible, adaptable",
      "Rooted in mastery approaches",
      "Informed by NCETM guidance",
    ],
  },
  overrides: {
    ks4Options: [],
    fileSizes: [
      {
        downloadId: "curriculumPlan",
        size: 833350,
        tier: "foundation",
        childSubject: null,
      },
      {
        downloadId: "curriculumPlan",
        size: 838557,
        tier: "higher",
        childSubject: null,
      },
      {
        downloadId: "nationalCurriculum",
        size: 38125,
        tier: "foundation",
        childSubject: null,
      },
      {
        downloadId: "nationalCurriculum",
        size: 40152,
        tier: "higher",
        childSubject: null,
      },
    ],
    implementationGuides: {
      curriculumQuality: null,
      whatsIncluded: null,
      assessment: {
        asset: {
          extension: "pdf",
          size: 1201995,
          url: "https://cdn.sanity.io/files/cuvjke51/production/175a05207f44d3f7f2cd5ba62a42c9b28bc859d7.pdf",
        },
      },
      commonQuestions: {
        asset: {
          extension: "pdf",
          size: 799925,
          url: "https://cdn.sanity.io/files/cuvjke51/production/4ecdc286be4c5ad563e68e02f55213a97f32b2a2.pdf",
        },
      },
      equipmentList: null,
    },
    mvRefreshTime: 1797897608578,
  },
});
