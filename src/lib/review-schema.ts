import { z } from "zod";

/** Express checks the same rules in review.validation.ts. */
export const reviewSchema = z.object({
  rating: z.number().int().min(1, "Choose a rating.").max(5),
  comment: z
    .string()
    .trim()
    .min(10, "Write at least 10 characters.")
    .max(1000, "Use 1,000 characters or fewer."),
});

export type ReviewValues = z.infer<typeof reviewSchema>;
