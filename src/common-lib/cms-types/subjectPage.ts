import z from "zod";

import { seoSchema, videoSchema, imageSchema } from "./base";
import { portableTextSchema } from "./portableText";
import { blogPostPreviewSchema } from "./blog";

export const subjectPageBlockTypeSchema = z.enum([
  "SubjectPageHeader",
  "SubjectPageIntroducingOurSubjectCurriculum",
  "SubjectPageExploreTheSubjectCurriculum",
  "SubjectPageCaseStudies",
  "SubjectPageFeaturedBlogs",
]);

export type SubjectPageBlockType = z.infer<typeof subjectPageBlockTypeSchema>;

export const subjectPageHeaderSchema = z.object({
  _key: z.string(),
  __typename: z.literal(subjectPageBlockTypeSchema.enum.SubjectPageHeader),
  bodyRaw: portableTextSchema,
  video: videoSchema,
  videoDescription: z.string(),
});

export const subjectPageIntroducingOurSubjectCurriculumSchema = z.object({
  _key: z.string(),
  __typename: z.literal(
    subjectPageBlockTypeSchema.enum.SubjectPageIntroducingOurSubjectCurriculum,
  ),
  bodyRaw: portableTextSchema,
  image: imageSchema,
  logo: imageSchema,
});

export const subjectPageExploreTheSubjectCurriculumSchema = z.object({
  _key: z.string(),
  __typename: z.literal(
    subjectPageBlockTypeSchema.enum.SubjectPageExploreTheSubjectCurriculum,
  ),
  bodyRaw: portableTextSchema,
  enablePrimaryBody: z.boolean(),
  primaryBodyRaw: portableTextSchema.optional().nullable(),
  enableSecondaryBody: z.boolean(),
  secondaryBodyRaw: portableTextSchema.optional().nullable(),
});

export const SubjectPageCaseStudiesSchema = z.object({
  _key: z.string(),
  __typename: z.literal(subjectPageBlockTypeSchema.enum.SubjectPageCaseStudies),
});

export const SubjectPageFeaturedBlogsSchema = z.object({
  _key: z.string(),
  __typename: z.literal(
    subjectPageBlockTypeSchema.enum.SubjectPageFeaturedBlogs,
  ),
  blogPosts: z.array(blogPostPreviewSchema).nullish(),
});

export const subjectPageBlockSchemas = z.discriminatedUnion("__typename", [
  subjectPageHeaderSchema,
  subjectPageIntroducingOurSubjectCurriculumSchema,
  subjectPageExploreTheSubjectCurriculumSchema,
  SubjectPageCaseStudiesSchema,
  SubjectPageFeaturedBlogsSchema,
]);

export type SubjectPageBlock<T extends SubjectPageBlockType> = z.infer<
  typeof subjectPageBlockSchemas
> & {
  __typename: T;
};

export const subjectPageSchema = z.object({
  subjectSlug: z.string(),
  blocks: z.array(subjectPageBlockSchemas),
  seo: seoSchema.optional().nullable(),
});

export type SubjectPage = z.infer<typeof subjectPageSchema>;
