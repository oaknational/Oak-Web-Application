import { portableTextFromString } from "@/__tests__/__helpers__/cms";

export const basic = {
  title: "Landing Page Subject Expert Test",
  bodyRaw: portableTextFromString(
    "This is the body content for the landing page subject expert test.",
  ),
  people: [
    {
      id: "expert-1",
      name: "Subject Expert Name",
      bioPortableText: portableTextFromString("Expert bio text"),
      role: "Subject Expert",
      image: null,
      slug: null,
      hotspot: null,
      socials: null,
    },
  ],
};
