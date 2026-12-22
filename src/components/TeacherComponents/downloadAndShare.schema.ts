import { z } from "zod";

import { EDU_ROLES } from "@/browser-lib/hubspot/forms/getHubspotFormPayloads";

export const preselectedResourceBaseType = z.union([
  z.literal("exit quiz"),
  z.literal("starter quiz"),
  z.literal("all"),
]);

export const preselectedDownloadType = z.union([
  preselectedResourceBaseType,
  z.union([
    z.literal("worksheet"),
    z.literal("additional material"),
    z.literal("slide deck"),
    z.literal("lesson guide"),
    z.literal("additional files"),
    z.literal("intro"),
    z.literal("cycle-1"),
    z.literal("cycle-2"),
    z.literal("cycle-3"),
    z.literal("cycle-4"),
  ]),
]);

export const preselectedShareType = z.union([
  preselectedResourceBaseType,
  z.literal("video"),
]);

export const preselectedResourceType = z.union([
  preselectedShareType,
  preselectedDownloadType,
]);

export const resourceFormValuesSchema = z.object({
  school: z
    .string({
      error: () =>
        "Select school, type ‘homeschool’ or tick ‘My school isn’t listed’",
    })
    .min(
      1,
      "Select school, type ‘homeschool’ or tick ‘My school isn’t listed’",
    ),
  schoolName: z.string().optional(),
  eduRole: z.enum(EDU_ROLES).or(z.literal("")).optional(),
  email: z
    .email({
      error: "Please enter a valid email address",
    })
    .optional()
    .or(z.literal("")),
  terms: z.literal(true, {
    error: () => "Accept terms and conditions to continue",
  }),
  resources: z.array(z.string()).min(1, {
    error: () => "Select at least one resource to continue",
  }),
  hideYearGroup: z.union([z.literal("show"), z.literal("hide")]).optional(),
});
