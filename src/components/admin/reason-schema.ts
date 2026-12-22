import { z } from "zod";

/** Rejecting anything needs a reason the other person will see. */
export const reasonSchema = z.object({
  reason: z
    .string()
    .trim()
    .min(1, "Give a reason, so they know what to change.")
    .max(500, "Use 500 characters or fewer."),
});
