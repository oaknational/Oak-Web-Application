import type { GetInvolvedPageProps } from "@/pages/about-us/get-involved";
import { topNavFixture } from "@/node-lib/curriculum-api-2023/fixtures/topNav.fixture";
import {
  portableTextFromString,
  mockImageAsset,
} from "@/__tests__/__helpers__/cms";

const block = (style: string, text: string, index: number) => ({
  _key: `get-involved-${index}`,
  _type: "block",
  style,
  markDefs: [],
  children: [
    { _key: `get-involved-${index}-span`, _type: "span", marks: [], text },
  ],
});

export const getInvolvedPageFixture: GetInvolvedPageProps = {
  topNav: topNavFixture,
  pageData: {
    header: {
      introText:
        "We need your help to understand what's needed in the classroom. Want to get involved? We can't wait to hear from you.",
    },
    collaborate: {
      researchPanelTextRaw: portableTextFromString(
        "Shape the future of Oak by taking part in interviews or surveys, and receive retail vouchers as a thank you for your contributions.",
      ),
      feedbackTextRaw: portableTextFromString(
        "Share your story and we'll send you a gift voucher as a thanks for your time. Whether you've planned more efficiently, strengthened your subject knowledge or refreshed your curriculum design, your experience can inspire other teachers.",
      ),
    },
    workWithUs: {
      textRaw: [
        block(
          "normal",
          "We're a fast-paced and innovative team, working to support and inspire teachers to deliver great teaching, so every pupil benefits.",
          1,
        ),
        block(
          "normal",
          "All our roles are remote-first. If you want to be part of something unique that's making a difference to millions of pupils' lives, we'd love to hear from you.",
          2,
        ),
      ],
      image: {
        ...mockImageAsset("workwithus"),
        altText: null,
        isPresentational: true,
      },
    },
    seo: null,
  },
};
