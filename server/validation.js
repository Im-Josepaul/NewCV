import { z } from "zod";

const isSafeUrl = (value) => {
  if (value === null || value === undefined || value === "") return true;
  if (value.startsWith("/") || value.startsWith("#")) return true;
  try {
    const parsed = new URL(value);
    return ["http:", "https:", "mailto:", "tel:"].includes(parsed.protocol);
  } catch {
    return false;
  }
};

const safeUrlSchema = z
  .string()
  .trim()
  .max(2048)
  .refine(isSafeUrl, { message: "URL must use http, https, mailto, tel, or a relative path." });

const nullableSafeUrlSchema = safeUrlSchema.nullable().optional();

const stringArraySchema = z.array(z.string().trim().min(1).max(1000)).max(50);

export const columnSideSchema = z.enum(["left", "right"]);

export const resumeSectionSchema = z.enum([
  "experience",
  "education",
  "leadership",
  "certification",
  "publication",
]);

export const contactMessageSchema = z.object({
  name: z.string().trim().min(1, "Name is required.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(254),
  subject: z.string().trim().min(1, "Subject is required.").max(200),
  message: z.string().trim().min(1, "Message is required.").max(5000),
});

export const contactMessagePatchSchema = z.object({
  isRead: z.boolean(),
});

export const profilePatchSchema = z
  .object({
    name: z.string().trim().min(1).max(120).optional(),
    siteTitle: z.string().trim().min(1).max(160).optional(),
    metaDescription: z.string().trim().max(500).optional(),
    metaKeywords: z.string().trim().max(500).optional(),
    roleHeadline: z.string().trim().min(1).max(200).optional(),
    tagline: z.string().trim().min(1).max(500).optional(),
    bioHtml: z.string().trim().min(1).max(4000).optional(),
    typedItems: stringArraySchema.optional(),
    profileImageUrl: safeUrlSchema.optional(),
    location: z.string().trim().min(1).max(160).optional(),
    resumeSummary: z.string().trim().min(1).max(4000).optional(),
    resumeHighlights: stringArraySchema.optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "Provide at least one field to update.",
  });

export const aboutInfoCreateSchema = z.object({
  columnSide: columnSideSchema,
  label: z.string().trim().min(1).max(80),
  value: z.string().trim().min(1).max(240),
  href: nullableSafeUrlSchema,
  sortOrder: z.number().int().min(0).max(10000).default(0),
  isVisible: z.boolean().default(true),
});

export const aboutInfoPatchSchema = aboutInfoCreateSchema.partial();

export const socialLinkCreateSchema = z.object({
  platform: z.string().trim().min(1).max(60),
  url: safeUrlSchema.refine((v) => v.length > 0, { message: "URL is required." }),
  iconClass: z.string().trim().min(1).max(80),
  showInHeader: z.boolean().default(true),
  showInContact: z.boolean().default(true),
  sortOrder: z.number().int().min(0).max(10000).default(0),
  isVisible: z.boolean().default(true),
});

export const socialLinkPatchSchema = socialLinkCreateSchema.partial();

export const counterCreateSchema = z.object({
  label: z.string().trim().min(1).max(120),
  targetValue: z.number().int().min(0).max(1_000_000),
  iconClass: z.string().trim().min(1).max(80),
  sortOrder: z.number().int().min(0).max(10000).default(0),
  isVisible: z.boolean().default(true),
});

export const counterPatchSchema = counterCreateSchema.partial();

export const skillBarCreateSchema = z.object({
  name: z.string().trim().min(1).max(160),
  percentage: z.number().int().min(0).max(100),
  columnSide: columnSideSchema,
  sortOrder: z.number().int().min(0).max(10000).default(0),
  isVisible: z.boolean().default(true),
});

export const skillBarPatchSchema = skillBarCreateSchema.partial();

export const skillGroupCreateSchema = z.object({
  category: z.string().trim().min(1).max(80),
  itemsText: z.string().trim().min(1).max(500),
  sortOrder: z.number().int().min(0).max(10000).default(0),
  isVisible: z.boolean().default(true),
});

export const skillGroupPatchSchema = skillGroupCreateSchema.partial();

export const techFocusCreateSchema = z.object({
  title: z.string().trim().min(1).max(80),
  iconClass: z.string().trim().min(1).max(80),
  colorHex: z
    .string()
    .trim()
    .regex(/^#[0-9a-fA-F]{3,8}$/, "colorHex must be a valid hex color."),
  sortOrder: z.number().int().min(0).max(10000).default(0),
  isVisible: z.boolean().default(true),
});

export const techFocusPatchSchema = techFocusCreateSchema.partial();

export const resumeEntryCreateSchema = z.object({
  sectionType: resumeSectionSchema,
  title: z.string().trim().min(1).max(240),
  organization: z.string().trim().min(1).max(240),
  period: z.string().trim().max(100).nullable().optional(),
  description: z.string().trim().max(2000).nullable().optional(),
  bullets: stringArraySchema.default([]),
  sortOrder: z.number().int().min(0).max(10000).default(0),
  isVisible: z.boolean().default(true),
});

export const resumeEntryPatchSchema = resumeEntryCreateSchema.partial();

export const projectCreateSchema = z.object({
  title: z.string().trim().min(1).max(200),
  meta: z.string().trim().min(1).max(300),
  iconClass: z.string().trim().min(1).max(80),
  url: nullableSafeUrlSchema,
  openInNewTab: z.boolean().default(true),
  bullets: stringArraySchema.default([]),
  sortOrder: z.number().int().min(0).max(10000).default(0),
  isVisible: z.boolean().default(true),
});

export const projectPatchSchema = projectCreateSchema.partial();

export const reorderSchema = z.object({
  items: z
    .array(
      z.object({
        id: z.number().int().positive(),
        sortOrder: z.number().int().min(0).max(10000),
      })
    )
    .min(1)
    .max(200),
});

export const idParamSchema = z.coerce.number().int().positive();

export function formatZodError(error) {
  return {
    error: "Validation failed.",
    details: error.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    })),
  };
}
