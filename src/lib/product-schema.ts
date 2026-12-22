import { z } from "zod";

const text = (min: number, max: number) =>
  z
    .string()
    .trim()
    .min(min, `Use at least ${min} characters.`)
    .max(max, `Use ${max.toLocaleString("en-US")} characters or fewer.`);

/** "Figma, Sketch" -> ["Figma", "Sketch"] */
export const splitWords = (list: string) =>
  list
    .split(",")
    .map((word) => word.trim())
    .filter(Boolean);

/** Typed as text, separated by commas. */
const words = z.string().superRefine((list, context) => {
  const all = splitWords(list);
  if (all.length > 10) {
    context.addIssue({ code: "custom", message: "Use 10 or fewer." });
  } else if (all.some((word) => word.length > 30)) {
    context.addIssue({
      code: "custom",
      message: "Use 30 characters or fewer for each.",
    });
  }
});

const isPrice = (value: string) => /^\d+(\.\d{1,2})?$/.test(value);

/** "12.50" -> 1250 */
export const toCents = (dollars: string) => Math.round(Number(dollars) * 100);

/** 1250 -> "12.50", 1200 -> "12" */
export const toDollars = (cents: number) =>
  (cents / 100).toFixed(cents % 100 === 0 ? 0 : 2);

const price = z
  .string()
  .trim()
  .refine(isPrice, "Enter a price, such as 12 or 12.50.")
  .refine((value) => !isPrice(value) || toCents(value) >= 100, "Use at least $1.")
  .refine(
    (value) => !isPrice(value) || toCents(value) <= 1_000_000,
    "Use $10,000 or less.",
  );

/** Express checks the same rules in product.validation.ts. */
const newProductSchema = z
  .object({
    name: text(3, 100),
    category: z.string().min(1, "Choose a category."),
    shortDescription: text(10, 160),
    description: text(30, 5000),
    tags: words,
    software: words,
    thumbnail: z.string().min(1, "Add a thumbnail."),
    previewImages: z
      .array(z.string())
      .min(1, "Add at least one preview image.")
      .max(6, "Use 6 images or fewer."),
    uploadId: z.string().min(1, "Add the file buyers will download."),
    regularPrice: price,
    discountPrice: z.union([z.literal(""), price]),
  })
  .refine(
    ({ regularPrice, discountPrice }) =>
      !discountPrice || toCents(discountPrice) < toCents(regularPrice),
    {
      path: ["discountPrice"],
      message: "Use a price lower than the regular price.",
    },
  );

export type ProductValues = z.infer<typeof newProductSchema>;

/** A saved product already has a file, so uploading one is optional. */
const savedProductSchema = newProductSchema.safeExtend({ uploadId: z.string() });

export const getProductSchema = (isSaved: boolean) =>
  isSaved ? savedProductSchema : newProductSchema;
