import { z } from "zod";

// Input validation. Unknown slugs rejected by callers against the dataset.
export const slotSchema = z.enum(["morning", "midday", "evening", "with_meal", "empty_stomach", "as_needed"]);

export const protocolItemSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(1)
    .max(100)
    .regex(/^[a-z0-9-]+$/, "slug must be lower-kebab"),
  doseAmount: z.number().finite().nonnegative().max(1_000_000),
  doseUnit: z.string().trim().min(1).max(20),
  form: z.string().trim().max(60).default("unspecified"),
  slot: slotSchema.default("morning"),
  note: z.string().trim().max(500).default(""),
});

export const protocolCreateSchema = z.object({
  name: z.string().trim().min(1).max(120),
  items: z.array(protocolItemSchema).max(200).default([]),
});

export const protocolUpdateSchema = protocolCreateSchema.partial();

export const adherenceSchema = z.object({
  protocolId: z.string().trim().min(1).max(100),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  slot: slotSchema,
  slug: z
    .string()
    .trim()
    .min(1)
    .max(100)
    .regex(/^[a-z0-9-]+$/),
  taken: z.boolean(),
  note: z.string().trim().max(500).default(""),
});

export const outcomeSchema = z.object({
  protocolId: z.string().trim().min(1).max(100),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  feeling: z.string().trim().max(60).default(""),
  note: z.string().trim().max(1000).default(""),
});

export const auditRequestSchema = z.object({
  items: z.array(protocolItemSchema).max(200),
});

export const scheduleRequestSchema = z.object({
  items: z.array(protocolItemSchema).max(200),
});

export const compareQuerySchema = z.object({
  slugs: z.array(z.string().trim().min(1).max(100)).min(1).max(4),
});

export const searchQuerySchema = z.object({
  query: z.string().trim().max(200).optional(),
  categorySlug: z.string().trim().max(100).optional(),
  evidenceGrade: z.enum(["A", "B", "C", "D", "unrated"]).optional(),
  safetyFlag: z.string().trim().max(50).optional(),
  form: z.string().trim().max(60).optional(),
  sort: z.enum(["name", "evidence", "category"]).optional(),
  limit: z.coerce.number().int().min(0).max(200).optional(),
  offset: z.coerce.number().int().min(0).max(100_000).optional(),
});

export type ProtocolItemInput = z.infer<typeof protocolItemSchema>;
export type ProtocolCreateInput = z.infer<typeof protocolCreateSchema>;
