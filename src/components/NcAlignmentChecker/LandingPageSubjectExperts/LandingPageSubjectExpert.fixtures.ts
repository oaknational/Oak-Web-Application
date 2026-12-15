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
      image: {
        asset: {
          _id: "image-expert-1",
          url: "https://www.thenational.academy/images/oak-national-academy-logo-512.png",
        },
      },
      slug: null,
      hotspot: null,
      socials: null,
    },
    {
      id: "expert-2",
      name: "Another Subject Expert",
      bioPortableText: portableTextFromString("Another expert bio text"),
      role: "Subject Expert",
      image: {
        asset: {
          _id: "image-expert-2",
          url: "https://www.thenational.academy/images/oak-national-academy-logo-512.png",
        },
      },
      slug: null,
      hotspot: null,
      socials: null,
    },
    {
      id: "expert-3",
      name: "Third Subject Expert",
      bioPortableText: portableTextFromString("Third expert bio text"),
      role: "Subject Expert",
      image: {
        asset: {
          _id: "image-expert-3",
          url: "https://www.thenational.academy/images/oak-national-academy-logo-512.png",
        },
      },
      slug: null,
      hotspot: null,
      socials: null,
    },
    {
      id: "expert-4",
      name: "Fourth Subject Expert",
      bioPortableText: portableTextFromString("Fourth expert bio text"),
      role: "Subject Expert",
      image: {
        asset: {
          _id: "image-expert-4",
          url: "https://www.thenational.academy/images/oak-national-academy-logo-512.png",
        },
      },
      slug: null,
      hotspot: null,
      socials: null,
    },
  ],
};
