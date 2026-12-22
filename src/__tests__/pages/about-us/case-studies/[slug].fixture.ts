import { caseStudiesFixture } from "./index.fixture";

import type { AboutUsCaseStudyLibraryPageProps as AboutUsCaseStudyPageProps } from "@/pages/about-us/case-studies/[slug]";
import { topNavFixture } from "@/node-lib/curriculum-api-2023/fixtures/topNav.fixture";
import { mockImageAsset } from "@/__tests__/__helpers__/cms";

const block = (style: string, text: string, index: number) => ({
  _key: `slug-${index}`,
  _type: "block",
  style,
  markDefs: [],
  children: [{ _key: `slug-${index}-span`, _type: "span", marks: [], text }],
});

const caseStudy: AboutUsCaseStudyPageProps["pageData"]["caseStudy"] = {
  title:
    "How Lift Schools are using Oak to build strong foundations for language learning",
  tag: "secondary",
  summaryRaw: [
    block(
      "normal",
      "At Lift Firth Park, a mixed secondary school in Sheffield serving a community with high levels of disadvantage, Oak’s Spanish curriculum is already making a positive difference.",
      1,
    ),
    block(
      "normal",
      "Since introducing the curriculum, teachers have seen greater confidence among pupils when speaking Spanish, as well as a more consistent approach to teaching and learning across the department. For both staff and pupils, Oak is helping to build a stronger foundation for successful language learning.",
      2,
    ),
  ],
  content: [
    {
      heading: "Lift Schools' Modern Foreign Languages (MFL) pilot",
      label: "The pilot",
      anchorSlug: { current: "the-pilot" },
      contentRaw: [
        block(
          "normal",
          "Lift Schools is a multi-academy trust made up of 62 primary, secondary and special schools, educating more than 33,000 pupils across the country - from Middlesbrough in the north to Devon in the west, Essex in the east and Isle of Wight in the south.",
          3,
        ),
        block(
          "normal",
          "Since January 2026, several Lift secondary schools have been piloting Oak's French and Spanish curricula.",
          4,
        ),
        block(
          "normal",
          'The Director of Curriculum at Lift Schools says the trust chose Oak for this pilot because it "draws on the best evidence and research about classroom language learning to select and sequence content for maximum impact. Combined with its coherent unit and lesson resources, the programme offers a really strong foundation for any languages department."',
          5,
        ),
        block("normal", "Early feedback has been positive.", 6),
        block(
          "normal",
          "The Lift Schools CEO says teachers value both the quality and flexibility of the resources:",
          7,
        ),
        block(
          "normal",
          '"We\'re finding that our teachers are enjoying using the resources, and most importantly they are finding it a really useful platform but not a constraint. They still feel they can do something with the resources, play with them and have fun with them in their classrooms, which is really important."',
          8,
        ),
        block("normal", "Watch the CEO’s full feedback here:", 9),
        {
          _key: "slug-10",
          _ref: "02d9d240-4210-4fb6-9934-dce772126801",
          _type: "video",
          contentType: "video",
          title: "Lift Schools CEO case study",
          transcript: [
            {
              _type: "block",
              children: [
                {
                  marks: [],
                  text: "﻿- So, can you tell us a bit more about how you're starting to use Oak at Lift? How's it going so far?",
                  _key: "304d8fc5-8112-42c0-a238-3aba05a04c18",
                  _type: "span",
                },
              ],
              markDefs: [],
              style: "normal",
              _key: "02ef265a-0458-434d-8a55-3890c103f506",
            },
            {
              _type: "block",
              children: [
                {
                  text: "- It's going really well and I think it sort of, it also speaks to our approach. I think we often suffer from acute case of not invented here syndrome in education. And the challenge that we set ourselves before we embark upon creating anything new is actually, should we build this ourselves? Could we buy it from somebody else or could we partner to make something that will be better than, and certainly more time-effective than us going alone? And so, we use quite a wide range of different curriculum resources. They always need to be aligned to those core Lift specifications, so the core knowledge.",
                  _key: "c360df79-9722-489b-8721-977cbd1ebe05",
                  _type: "span",
                  marks: [],
                },
              ],
              markDefs: [],
              style: "normal",
              _key: "07bbea42-da05-4bce-8868-a1c817d59050",
            },
            {
              children: [
                {
                  marks: [],
                  text: "- Yeah.",
                  _key: "78a6c5d7-12a5-4b09-90db-e978062d1a86",
                  _type: "span",
                },
              ],
              markDefs: [],
              style: "normal",
              _key: "00230e60-70f6-4b54-b2bc-5d4685b98cee",
              _type: "block",
            },
            {
              markDefs: [],
              style: "normal",
              _key: "61cef4c3-d908-456b-943d-a32e58d01f27",
              _type: "block",
              children: [
                {
                  _key: "1347f0a9-c091-4b46-9558-a65fa661e037",
                  _type: "span",
                  marks: [],
                  text: "- So, we don't send that out, offer that out to other people to determine. We're like, this is what we think is really important for all of our kids. In terms of Oak, we're using it at the moment for languages and for art. And the mantra that we sort of use when we're sort of piloting something is you need to adopt and improve. Let's think about how we can make something better. And in terms of the use of curriculum resources and materials from Oak, it's actually what can we do in the implementation? The strong curriculum engineering, the clear alignment around the sort of principles of curriculum design, the intentionality in the sequencing and the evidence base that all of the Oak resources are based upon, that gives us a really strong, that's a set of givens really that gives us a strong platform to be able to say actually in the same way that materials that we may design in other aspects of the curriculum, there are certain things that as a teacher, you don't need to tinker around the edges of the sequencing of the content, if you like, but actually that gives you real space to understand, well, how am I gonna take this content and bring it to life for the children that are in front of me today? It's going well. We're finding that our teachers are enjoying using the resources and most importantly, and this sort of, you'll hear this as a theme throughout, they're finding it a really useful platform, but not a constraint in a sense that they still feel as though they can do something and play with the resources and have fun with them in their classrooms, which is really important.",
                },
              ],
            },
            {
              style: "normal",
              _key: "8918ae3e-e0ae-4fa8-a4a7-2b6fdbb0e50c",
              _type: "block",
              children: [
                {
                  marks: [],
                  text: "- No, that's wonderful to hear because obviously, you know, when you make a curriculum that is sort of at a national level, it's quite hard to give it that context and that fun and that ownership, but you've got to be able to leave space for that in a way that allows schools to really take it and make it their own. And it sounds like that is exactly what your teachers have been doing. And I'm really glad to hear that, you know, Oak has taken them, you know, 90% of the way on a journey that is hugely time-consuming. And as you said, we do have a tendency to reinvent the wheel in education. And so, it sounds like it's been really positive in terms of workload, in terms of high quality, and in terms of also leaving space for that autonomy and that professional judgment localization piece that we talked about earlier.",
                  _key: "ebff3819-f124-4ed5-aa3c-2c22a9718917",
                  _type: "span",
                },
              ],
              markDefs: [],
            },
          ],
          video: {
            asset: {
              assetId: "example-asset-id",
              playbackId: "example-playback-id",
              thumbTime: null,
            },
          },
          id: "02d9d240-4210-4fb6-9934-dce772126801",
        },
        block("heading1", "Lift Firth Park", 11),
        block(
          "normal",
          "One school already seeing the benefits is Lift Firth Park, a mixed secondary school in Sheffield serving a community with high levels of disadvantage. Around 54% of pupils are eligible for free school meals, more than double the national average. The school also has high pupil mobility and a significant proportion of pupils with English as an Additional Language (EAL) and Special Educational Needs and Disabilities (SEND).",
          12,
        ),
      ],
    },
    {
      heading: "Inconsistencies in curriculum delivery",
      label: "The challenge",
      anchorSlug: { current: "the-challenge" },
      contentRaw: [
        block(
          "normal",
          "Before adopting Oak's Spanish curriculum for key stage 3, the MFL department faced inconsistencies in curriculum delivery. Differences in teachers' subject knowledge and experience meant classes weren't always covering the same content at the same pace.",
          13,
        ),
        block(
          "normal",
          "Teachers were also spending significant time creating and adapting resources, particularly to support colleagues with less specialist expertise.",
          14,
        ),
        block(
          "normal",
          "At the same time, many pupils lacked confidence speaking Spanish in lessons.",
          15,
        ),
        block(
          "normal",
          "The Director of Learning and MFL at Lift Firth Park has started to notice the impact Oak is having for both teachers and pupils.",
          16,
        ),
      ],
    },
    {
      heading: "Pupil confidence and teaching consistency",
      label: "The impact",
      anchorSlug: { current: "the-impact" },
      contentRaw: [
        block("heading1", "Greater confidence speaking Spanish", 17),
        block(
          "normal",
          "The most immediate change has been in pupils' willingness to speak Spanish.",
          18,
        ),
        block(
          "normal",
          "Where pupils were once reluctant to answer aloud, teachers are now seeing them verbalise vocabulary with confidence, read sentences together and practise spoken Spanish as part of everyday classroom routines.",
          19,
        ),
        block(
          "normal",
          "They attribute much of this change to Oak's explicit teaching of phonics alongside its carefully sequenced curriculum.",
          20,
        ),
        block(
          "normal",
          '"Oak has high expectations of all pupils. Because Oak chunks and interleaves knowledge, it is accessible to all pupils."',
          21,
        ),
        block(
          "normal",
          "Although the pilot is still in its early stages, they hope that greater confidence at key stage 3 will encourage more pupils to continue studying Spanish at GCSE.",
          22,
        ),
        block("heading1", "More consistent teaching across the department", 23),
        block(
          "normal",
          "Oak has also helped create much greater teaching consistency across key stage 3.",
          24,
        ),
        block(
          "normal",
          "Teachers now have a shared curriculum and clear sequence of learning, meaning pupils receive a more consistent experience regardless of who teaches them.",
          25,
        ),
        block(
          "normal",
          "For them, this is evident when reviewing pupils' work.",
          26,
        ),
        block(
          "normal",
          '"Teachers know exactly where they should be, and when I look in books I can see everyone is following a consistent scheme of work."',
          27,
        ),
        block(
          "normal",
          "The shared curriculum has also reduced the need for teachers to create large amounts of new material from scratch, allowing them to focus their time on adapting lessons to meet the needs of their pupils.",
          28,
        ),
        block(
          "normal",
          'They encourage colleagues to see Oak as a foundation rather than a script, telling them"this is a skeleton that we can adapt. Let\'s have some ownership over it as well."',
          29,
        ),
        block("heading1", "Advice for other schools", 30),
        block(
          "normal",
          "They are now supporting another Lift school, Lift Clacton, to introduce Oak's MFL curriculum.",
          31,
        ),
        block(
          "normal",
          "Their advice to schools considering Oak is to fully commit to the implementation while giving teachers confidence to adapt resources for their own context.",
          32,
        ),
        block(
          "normal",
          '"Go for it. It is a big change, but you need to be all in and try it. Make it clear that you can adapt it to suit your pupils. It will take time, but there is lots of support to help you. Allow it time so you can see progress."',
          33,
        ),
      ],
    },
  ],
  showGetInTouchPanel: true,
  getInTouchPanel: {
    personName: "School Contact",
    personImage: {
      ...mockImageAsset("liftgetintouchpanelpersonimage"),
      altText: null,
      isPresentational: true,
    },
    jobRole: "Director of Learning for MFL",
    institutionName: "Lift Firth Park",
  },
  video: null,
  slug: {
    current:
      "how-lift-schools-are-using-oak-to-build-strong-foundations-for-language-learning",
  },
  image: {
    ...mockImageAsset("liftimage"),
    altText: null,
    isPresentational: true,
  },
  textRaw: null,
  publishedAt: "2026-10-07",
};

export const caseStudyPageFixture: AboutUsCaseStudyPageProps = {
  topNav: topNavFixture,
  pageData: {
    caseStudy,
    otherCaseStudies: caseStudiesFixture.filter(
      ({ slug }) => slug.current !== caseStudy.slug.current,
    ),
  },
};
