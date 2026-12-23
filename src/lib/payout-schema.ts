import { z } from "zod";
import { formatPrice } from "./format";
import { toCents } from "./product-schema";

const isAmount = (value: string) => /^\d+(\.\d{1,2})?$/.test(value);

/** Express checks the same rules, with the balance at that moment. */
export const getPayoutSchema = (available: number) =>
  z.object({
    amount: z
      .string()
      .trim()
      .refine(
        (value) => isAmount(value) && toCents(value) > 0,
        "Enter an amount, such as 25 or 25.50.",
      )
      .refine(
        (value) => !isAmount(value) || toCents(value) <= available,
        `Use ${formatPrice(available)} or less.`,
      ),
    reference: z
      .string()
      .trim()
      .min(3, "Use at least 3 characters.")
      .max(100, "Use 100 characters or fewer."),
  });

export type PayoutValues = z.infer<ReturnType<typeof getPayoutSchema>>;
