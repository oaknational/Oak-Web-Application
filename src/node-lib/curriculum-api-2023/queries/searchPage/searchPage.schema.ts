import { programmeFieldsSchema } from "@oaknational/oak-curriculum-schema";
import { z } from "zod";

export const keyStageSchema = z.object({
  slug: z.string(),
  title: z.string(),
  shortCode: z.string(),
  displayOrder: z.number().optional(),
});

export const genericFilteringGroup = z.object({
  title: z.string(),
  slug: z.string(),
  displayOrder: z.number().optional(),
});

export const subjectsSchema = z.object({
  title: z.string(),
  slug: z.string(),
  displayOrder: z.number().optional(),
});

export const contentTypesSchema = z.object({
  slug: z.union([z.literal("unit"), z.literal("lesson")]),
  title: z.union([z.literal("Units"), z.literal("Lessons")]),
});

export const searchPageMVSchema = z.object({
  searchPage: z.array(
    z
      .object({
        contentTypes: z.array(contentTypesSchema),
      })
      .nullable(),
  ),
  programmes: z.array(
    z.object({
      programme_fields: programmeFieldsSchema,
      actions: z
        .object({
          programme_field_overrides: z
            .object({
              subject: z.string().optional(),
            })
            .nullish(),
        })
        .nullish(),
    }),
  ),
});

export const searchPageResponseSchema = z.object({
  keyStages: z.array(keyStageSchema),
  subjects: z.array(genericFilteringGroup),
  contentTypes: z.array(contentTypesSchema),
  examBoards: z.array(genericFilteringGroup),
  yearGroups: z.array(genericFilteringGroup),
});

export default searchPageResponseSchema;
