import { z } from "zod";

/** Shared by the forms and the server, so both apply the same rules. */

export const passwordRules = [
  {
    label: "6 or more characters",
    test: (password: string) => password.length >= 6,
  },
  {
    label: "One uppercase letter",
    test: (password: string) => /[A-Z]/.test(password),
  },
  {
    label: "One lowercase letter",
    test: (password: string) => /[a-z]/.test(password),
  },
];

const email = z
  .string()
  .trim()
  .min(1, "Enter your email.")
  .pipe(z.email("Enter a valid email, like name@example.com."));

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password."),
});

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Enter your name.")
    .max(60, "Use 60 characters or fewer."),
  email,
  // Not in the form, but someone can still send one straight to the sign-up route.
  image: z
    .union([
      z.literal(""),
      z.url({
        protocol: /^https$/,
        error: "Enter a full link that starts with https://",
      }),
    ])
    .optional(),
  password: z
    .string()
    .max(128, "Use 128 characters or fewer.")
    .refine(
      (password) => passwordRules.every(({ test }) => test(password)),
      "Your password needs to meet all three rules.",
    ),
});

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
