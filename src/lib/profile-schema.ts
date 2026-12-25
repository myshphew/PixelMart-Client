import { z } from "zod";

export const MAX_BIO_LENGTH = 500;

/** Express checks the same rules in user.validation.ts. */
export const profileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Enter your name.")
    .max(60, "Use 60 characters or fewer."),
  /** Sellers only. */
  storeName: z
    .string()
    .trim()
    .min(2, "Use at least 2 characters.")
    .max(50, "Use 50 characters or fewer.")
    .optional(),
  image: z.union([
    z.literal(""),
    z
      .url({
        protocol: /^https$/,
        error: "Enter a full link that starts with https://",
      })
      .max(500, "Use a link with 500 characters or fewer."),
  ]),
  phone: z
    .string()
    .trim()
    .regex(/^(\+?[\d\s()-]{7,20})?$/, "Enter a valid phone number."),
  bio: z
    .string()
    .trim()
    .max(MAX_BIO_LENGTH, `Use ${MAX_BIO_LENGTH} characters or fewer.`),
});

export type ProfileValues = z.infer<typeof profileSchema>;
