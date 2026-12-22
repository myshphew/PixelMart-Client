import { z } from "zod";

/** Rejecting or removing needs a reason the other person will see. */
export const reasonSchema = z.object({
  reason: z
    .string()
    .trim()
    .min(1, "Give a reason. They will see it.")
    .max(500, "Use 500 characters or fewer."),
});
