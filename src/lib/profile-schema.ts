import { z } from "zod";

/** Express checks the same rules in user.validation.ts. */
export const profileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Enter your name.")
    .max(60, "Use 60 characters or fewer."),
  image: z.union(
    [z.literal(""), z.url({ protocol: /^https$/ }).max(500)],
    "Enter a full link that starts with https://",
  ),
  phone: z
    .string()
    .trim()
    .regex(/^(\+?[\d\s()-]{7,20})?$/, "Enter a valid phone number."),
  bio: z.string().trim().max(300, "Use 300 characters or fewer."),
});

export type ProfileValues = z.infer<typeof profileSchema>;
