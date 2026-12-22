import type { PolicyPageProps } from "@/pages/legal/[policyPageSlug]";
import { topNavFixture } from "@/node-lib/curriculum-api-2023/fixtures/topNav.fixture";

const block = (style: string, text: string, index: number) => ({
  _key: `policyPageSlug-${index}`,
  _type: "block",
  style,
  markDefs: [],
  children: [
    { _key: `policyPageSlug-${index}-span`, _type: "span", marks: [], text },
  ],
});

/* Text matches the live page at www.thenational.academy/legal/accessibility-statement. */
export const accessibilityStatementFixture: PolicyPageProps = {
  topNav: topNavFixture,
  policy: {
    id: "f38c8cda-d831-46e8-8797-6583a8d22d82",
    title: "Accessibility statement",
    slug: "accessibility-statement",
    lastUpdatedAt: "2026-11-16T11:54:34.000Z",
    seo: {
      title: null,
      description:
        "We're committed to helping as many people as possible to be able to use our website. Find out more here for information on how our website is designed to be accessible to all users.",
      canonicalURL: null,
    },
    bodyPortableText: [
      block("h2", "Introduction", 1),
      block(
        "normal",
        "This accessibility statement applies to the websites at the addresses below, which are owned and operated by Oak National Academy Limited (“Oak”). We refer to these collectively as “the website”:",
        2,
      ),
      block("normal", "www.thenational.academy", 3),
      block("normal", "support.thenational.academy", 4),
      block(
        "normal",
        "We want as many people as possible to be able to use this website. For example, that means you should be able to:",
        5,
      ),
      block("normal", "change colours, contrast levels and fonts;", 6),
      block(
        "normal",
        "zoom in up to 400% without the text spilling off the screen;",
        7,
      ),
      block("normal", "navigate most of the website using just a keyboard;", 8),
      block(
        "normal",
        "navigate most of the website using speech recognition software;",
        9,
      ),
      block(
        "normal",
        "listen to most of the website using a screen reader (including the most recent versions of JAWS, NVDA and VoiceOver).",
        10,
      ),
      block(
        "normal",
        "We have also made the website text as simple as possible to understand.",
        11,
      ),
      block(
        "normal",
        "There are many options for you to customise your web browser and device to help you navigate this (and other) websites more easily. AbilityNet has helpful advice on making your device easier to use if you have a disability.",
        12,
      ),
      block("h2", "How accessible this website is", 13),
      block(
        "normal",
        "We know some parts of this website are not fully accessible:",
        14,
      ),
      block(
        "normal",
        "Missing semantics and labels: Several interactive components (e.g., buttons, links) lack appropriate accessible names, impacting screen reader users.",
        15,
      ),
      block(
        "normal",
        "Inadequate focus management: Focus is not always handled correctly when updating content, dismissing elements or navigating dropdowns and menus. Furthermore, some elements are focused when not visible on screen.",
        16,
      ),
      block(
        "normal",
        "Images: Some informative images (including all quiz images) lack meaningful alt text.",
        17,
      ),
      block(
        "normal",
        "Structural markup: Some pages lack sufficient landmarks to help users understand the structure of the page.",
        18,
      ),
      block(
        "normal",
        "Colour contrast: In the pupil journey, tooltip and hint buttons have insufficient colour contrast against their background.",
        19,
      ),
      block(
        "normal",
        "Form controls: Disabled submit buttons on some download pages are not discoverable by screen reader users, and a hidden password field on the sign in page is focusable on mobile layouts.",
        20,
      ),
      block(
        "normal",
        "Keyboard accessibility: The support/feedback modal cannot be reached via keyboard, and interactive elements within it and within embedded Google Slides/Google Docs files are not keyboard operable, limiting access for non-mouse users.",
        21,
      ),
      block(
        "normal",
        "Screen reader compatibility: Embedded Google Slides/Google Docs files on lesson pages, and embedded/downloadable ‘Teach with Oak’ and ‘Implementation toolkit’ documents, are not compatible with screen readers.",
        22,
      ),
      block(
        "normal",
        "Captions and transcripts: our foreign language lessons videos (French, German, Spanish) do not have captions or transcripts. Subject lead videos on curriculum explainer pages also do not have captions and/or transcripts.",
        23,
      ),
      block("h2", "Feedback and contact information", 24),
      block(
        "normal",
        "We welcome your feedback and your understanding, particularly if you are experiencing a frustrating problem with accessing parts of our website, including our lessons. We are keen to offer a service that supports as wide a set of needs as possible.",
        25,
      ),
      block(
        "normal",
        "If you need information on this website in a different format, like accessible PDF, large print, easy read, audio recording or braille:",
        26,
      ),
      block("normal", "Email help@thenational.academy; or", 27),
      block(
        "normal",
        "Use our ‘Feedback’ widget and provide us with your details.",
        28,
      ),
      block(
        "normal",
        "Report an issue by completing the short form found on our contact-us page, https://www.thenational.academy/contact-us",
        29,
      ),
      block(
        "normal",
        "Please also contact us if you find any problems which are not listed on this page or think we are not meeting accessibility requirements.",
        30,
      ),
      block("normal", "Enforcement procedure", 31),
      block(
        "normal",
        "We will endeavour to respond to your feedback, including any complaints, you provide to us, using the contact information above, within 15 working days of receipt. It may not be possible to fully respond to you, at that stage, if further investigations are required. If this is the case, we will let you know and tell you what we are doing to deal with the issue(s) you have raised and when you can expect a full reply.",
        32,
      ),
      block(
        "normal",
        "When we respond to you, we will inform you how we investigated the issues raised by you. We will always acknowledge where we can improve; equally, if we do not agree with you, we will let you know why.",
        33,
      ),
      block(
        "normal",
        "The Equality and Human Rights Commission (EHRC) is responsible for enforcing the accessibility regulations. If you’re not happy with how we respond to your complaint, contact the Equality Advisory and Support Service (EASS).",
        34,
      ),
      block(
        "h2",
        "Technical information about this website's accessibility",
        35,
      ),
      block(
        "normal",
        "Oak is committed to making this website accessible, in accordance with the Public Sector Bodies (Websites and Mobile Applications) (No. 2) Accessibility Regulations 2018.",
        36,
      ),
      block("h3", "Compliance status", 37),
      block(
        "normal",
        "This website is partially compliant with the Web Content Accessibility Guidelines version 2.2 AA standard, due to the non-compliances listed below.",
        38,
      ),
      block("h3", "Non-accessible content", 39),
      block(
        "normal",
        "The content listed below is non-accessible for the following reasons:",
        40,
      ),
      block("h4", "Non-compliance with the accessibility regulations", 41),
      block(
        "normal",
        "We are aware of the following areas of non-compliance and have planned development work to address these.",
        42,
      ),
      block(
        "normal",
        "The following issues fail WCAG criterion 1.1.1 Non-text Content (AA):",
        43,
      ),
      block(
        "normal",
        "Informative images in quizzes have no text alternative;",
        44,
      ),
      block(
        "normal",
        "Some icons (e.g., ‘opens in new window’) lack descriptive labels.",
        45,
      ),
      block(
        "normal",
        "The following issues fail WCAG criterion 1.3.1 Info and Relationships (A):",
        46,
      ),
      block(
        "normal",
        "Headings are incorrectly structured (e.g., sibling headings without hierarchy, non-heading text marked as headings);",
        47,
      ),
      block(
        "normal",
        "Accordion headings and other key headings are not marked up semantically;",
        48,
      ),
      block(
        "normal",
        "On some pages, landmark structure is inconsistent or missing;",
        49,
      ),
      block(
        "normal",
        "Links that open in a new tab are not programmatically communicated;",
        50,
      ),
      block(
        "normal",
        "On the sign in page, a hidden password field is focusable on mobile despite not being visually available;",
        51,
      ),
      block(
        "normal",
        "On pupil quiz pages, short answer fields are not programmatically associated with the question text.",
        52,
      ),
      block(
        "normal",
        "The following issues fail WCAG criterion 2.1.1 Keyboard (A):",
        53,
      ),
      block(
        "normal",
        "On teacher lesson pages, focus does not stay within some open dropdowns and moves to content outside them;",
        54,
      ),
      block(
        "normal",
        "The feedback/support modal is not reachable using keyboard navigation;",
        55,
      ),
      block(
        "normal",
        "Many interactive components in the feedback modal are not keyboard operable.",
        56,
      ),
      block(
        "normal",
        "The following issues fail WCAG criterion 4.1.2 Name Role Value (A):",
        57,
      ),
      block(
        "normal",
        "Interactive components missing roles or accessible names (e.g., feedback modal buttons, links);",
        58,
      ),
      block(
        "normal",
        "A disabled button is not announced to screen reader users;",
        59,
      ),
      block("normal", "Remaining individual issues found:", 60),
      block(
        "normal",
        "Images in quizzes have missing or inappropriate text alternatives. This fails WCAG success criterion: 1.1.1 Non-text Content (AA)",
        61,
      ),
      block(
        "normal",
        "Some pre-recorded videos lack transcripts. This fails WCAG success criteria: 1.2.1 Audio-only and Video-only (Prerecorded) (A)",
        62,
      ),
      block(
        "normal",
        "In parts of the pupil journey, tooltip and hint buttons do not meet minimum colour contrast requirements. This fails WCAG success criterion: 1.4.11 Non-text Contrast (AA)",
        63,
      ),
      block(
        "normal",
        "The user account flyout menu causes a focus trap when open. This fails WCAG success criterion: 2.1.2 No Keyboard Trap (A)",
        64,
      ),
      block(
        "normal",
        "In the pupil lesson journey, some content is announced by screen readers but not automatically scrolled into view. This fails WCAG success criterion: 2.4.11 Focus Not Obscured (Minimum) (AA)",
        65,
      ),
      block(
        "normal",
        "On teacher lesson pages, the dropdown caret in the ‘Create more with AI’ button does not update to convey its current state. This fails WCAG success criterion: 3.2.4 Consistent Identification (AA)",
        66,
      ),
      block(
        "normal",
        "Inaccessible documents – the website includes PDFs that are essential to providing our services and that do not comply with the accessibility standards",
        67,
      ),
      block("h4", "Disproportionate burden", 68),
      block(
        "normal",
        "We have assessed the cost of fixing the issues listed below. We believe that doing so now would be a disproportionate burden within the meaning of the accessibility regulations. We will reassess the continued impact of these issues when the relevant contracts are renewed.",
        69,
      ),
      block(
        "normal",
        "We use Hubspot to host a support knowledge base at https://support.thenational.academy/. Some pages on this subdomain fail some automated accessibility checks.",
        70,
      ),
      block(
        "normal",
        "Some of our embedded/popup content is built and hosted using third party software, such as Google Slides, Gleap and Hubspot, and has some limitations as to how they can be accessed.",
        71,
      ),
      block(
        "normal",
        "The PDF versions of our lesson resources lack the necessary tagging for screen reader users.",
        72,
      ),
      block(
        "normal",
        "The initial versions of our ‘Implementation toolkit’ and ‘Teach with Oak' guides do not currently have an accessible version available for download/viewing.",
        73,
      ),
      block("h2", "What are we doing to improve accessibility", 74),
      block(
        "normal",
        "As highlighted above, we have outstanding areas of non-compliance that we plan to resolve (except for cases of disproportionate burden).",
        75,
      ),
      block(
        "normal",
        "The website currently undergoes daily automated quality assurance testing during our deployment process. We also do regular manual quality checks with GOV.UK’s published list of modern browsers. We regularly commission an independent accessibility audit on a sample of pages to highlight areas requiring improvement.",
        76,
      ),
      block(
        "normal",
        "All of our lessons are tested to ensure that they can be viewed and completed. We perform browser testing for all the latest versions of major desktop and mobile browsers. We test using devices, screen readers and browsers that are recommended to us by accessibility experts, including those set out in the relevant GOV.UK service manuals.",
        77,
      ),
      block("h2", "Preparation of this accessibility statement", 78),
      block(
        "normal",
        "This statement was prepared on 31 July 2026. It was last reviewed on 2 November 2026.",
        79,
      ),
      block(
        "normal",
        "Our website was last tested in March 2026 by UserVision, who performed an expert evaluation of selected pages against all level A and AA success criteria of WCAG 2.2. The URLs were selected to ensure that a representative selection of pages, templates, components and key content were tested.",
        80,
      ),
    ],
  },
};
