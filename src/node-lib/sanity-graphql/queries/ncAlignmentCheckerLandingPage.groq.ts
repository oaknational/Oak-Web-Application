// GROQ equivalent of ncAlignmentCheckerLandingPage.gql
const imageAssetProjection = `{
  _id,
  url
}`;

const hotspotProjection = `{
  x,
  y,
  width,
  height
}`;

const imageProjection = `{
  "asset": asset->${imageAssetProjection},
  hotspot ${hotspotProjection}
}`;

const imageWithAltTextProjection = `{
  altText,
  isPresentational,
  "asset": asset->${imageAssetProjection},
  hotspot ${hotspotProjection}
}`;

const teamMemberProjection = `{
  "id": _id,
  name,
  role,
  slug {
    current
  },
  image ${imageProjection},
  "bioPortableText": bio,
  socials {
    twitterUsername,
    linkedinUrl
  }
}`;

const quoteWithImageProjection = `{
  text,
  role,
  organisation,
  attribution,
  image ${imageWithAltTextProjection}
}`;

const faqProjection = `{
  question,
  "answerRaw": answer
}`;

const seoProjection = `{
  title,
  description,
  canonicalURL
}`;

const subjectPickerProjection = `{
  title,
  tag,
  bannerLabel,
  buttonText
}`;

export const ncAlignmentCheckerLandingPageQuery = `
  *[
    _type == "ncAlignmentCheckerLandingPage" &&
    _id match "*NcAlignmentChecker.landingPage"
  ][0] {
    "id": _id,
    blocks[] {
      _key,
      _type == "ncAlignmentCheckerLandingPageHeader" => {
        "__typename": "NcAlignmentCheckerLandingPageHeader",
        title,
        "bodyRaw": body,
        icon ${imageWithAltTextProjection},
        subjectPicker ${subjectPickerProjection}
      },
      _type == "ncAlignmentCheckerLandingPageTextAndMedia" => {
        "__typename": "NcAlignmentCheckerLandingPageTextAndMedia",
        imagePosition,
        title,
        "bodyRaw": body,
        image ${imageWithAltTextProjection}
      },
      _type == "ncAlignmentCheckerLandingPageSubjectExperts" => {
        "__typename": "NcAlignmentCheckerLandingPageSubjectExperts",
        title,
        "bodyRaw": body,
        "people": people[]->${teamMemberProjection}
      },
      _type == "ncAlignmentCheckerLandingPageQuotes" => {
        "__typename": "NcAlignmentCheckerLandingPageQuotes",
        quotes[] ${quoteWithImageProjection}
      },
      _type == "ncAlignmentCheckerLandingPageFaqs" => {
        "__typename": "NcAlignmentCheckerLandingPageFaqs",
        items[] ${faqProjection}
      },
      _type == "ncAlignmentCheckerLandingPageSubjectPickerCallout" => {
        "__typename": "NcAlignmentCheckerLandingPageSubjectPickerCallout",
        subjectPicker ${subjectPickerProjection}
      }
    },
    seo ${seoProjection}
  }
`;
