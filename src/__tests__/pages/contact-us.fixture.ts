import type { ContactPageProps } from "@/pages/contact-us";
import { topNavFixture } from "@/node-lib/curriculum-api-2023/fixtures/topNav.fixture";
import { portableTextFromString } from "@/__tests__/__helpers__/cms";

const block = (style: string, text: string, index: number) => ({
  _key: `contact-${index}`,
  _type: "block",
  style,
  markDefs: [],
  children: [{ _key: `contact-${index}-span`, _type: "span", marks: [], text }],
});

export const contactUsPageFixture: ContactPageProps = {
  topNav: topNavFixture,
  pageData: {
    id: "contact-page",
    title: "Contact us",
    heading: "We're here to help support you",
    summaryPortableText: portableTextFromString(
      "You'll find options to get in touch with us here. We can only keep improving with your help, so whether it's a question, feedback or just an idea, we want to hear it.",
    ),
    bodyPortableText: [
      block("sectionHeading", "Find help", 1),
      block(
        "normal",
        "Search our FAQs and find useful information for teachers, schools, pupils and parents in our help centre.",
        2,
      ),
      block("sectionHeading", "Report a problem", 3),
      block(
        "normal",
        "If you've found a technical problem or error with an Oak lesson please help us out by filling in this short form or submit a report via our feedback tool at the bottom right corner of the screen (look for the question mark).",
        4,
      ),
      block("sectionHeading", "General enquiries", 5),
      block(
        "normal",
        "For general enquiries and help please email help@thenational.academy.",
        6,
      ),
      block("sectionHeading", "Media enquiries", 7),
      block(
        "normal",
        "For media enquiries, please contact media@thenational.academy.",
        8,
      ),
      block("sectionHeading", "Privacy", 9),
      block(
        "normal",
        "At Oak National Academy we're committed to protecting the data of all our users. We always treat your data in accordance with our privacy policy.",
        10,
      ),
      block(
        "normal",
        "You can make a subject access request to us if you wish to amend or delete any data we hold about you. If you have a complaint, concern or subject access request you can email privacy@thenational.academy.",
        11,
      ),
      block(
        "normal",
        "You can customise your cookie preferences across Oak National Academy. These can be changed at any time. Manage cookie settings.",
        12,
      ),
    ],
    seo: null,
  },
};
