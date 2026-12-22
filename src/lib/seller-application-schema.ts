import { z } from "zod";

/** Express checks the same rules in seller-application.validation.ts. */
export const sellerApplicationSchema = z.object({
  storeName: z
    .string()
    .trim()
    .min(2, "Use at least 2 characters.")
    .max(50, "Use 50 characters or fewer."),
  storeDescription: z
    .string()
    .trim()
    .min(20, "Use at least 20 characters.")
    .max(500, "Use 500 characters or fewer."),
  category: z.string().min(1, "Choose a category."),
  portfolioUrl: z.union(
    [z.literal(""), z.url({ protocol: /^https?$/ }).max(300)],
    "Enter a full link that starts with https://",
  ),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{7,20}$/, "Enter a valid phone number."),
  acceptTerms: z.boolean().refine(Boolean, "Accept the terms to apply."),
});

export type SellerApplicationValues = z.infer<typeof sellerApplicationSchema>;
