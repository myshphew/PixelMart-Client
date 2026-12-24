import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { SellerStatsData } from "@/types/seller";

type FirstSaleStepsProps = Pick<
  SellerStatsData,
  "products" | "approvedProducts"
>;

/** What a new seller does next. Shown until the first sale. */
export function FirstSaleSteps({
  products,
  approvedProducts,
}: FirstSaleStepsProps) {
  const steps = [
    {
      title: "Add a product",
      description: "Upload your files, preview images and a price.",
      isDone: products > 0,
    },
    {
      title: "Get it approved",
      description:
        "An admin reviews every product. If one is rejected, you’ll see why.",
      isDone: approvedProducts > 0,
    },
    {
      title: "Make your first sale",
      description: "Approved products are in the shop. You keep 90% of each sale.",
      isDone: false,
    },
  ];
  const current = steps.findIndex(({ isDone }) => !isDone);

  return (
    <section
      aria-labelledby="first-sale"
      className="rounded-xl border border-border bg-surface p-5"
    >
      <h2
        id="first-sale"
        className="text-xl font-bold tracking-[-0.015em] text-balance"
      >
        Three steps to your first sale
      </h2>
      <ol className="mt-5 grid gap-5 md:grid-cols-3 md:gap-8">
        {steps.map(({ title, description, isDone }, index) => (
          <li
            key={title}
            aria-current={index === current ? "step" : undefined}
            className="flex gap-3"
          >
            <span
              className={`grid size-8 shrink-0 place-items-center rounded-lg font-bold tabular-nums ${
                isDone
                  ? "bg-success text-success-foreground"
                  : index === current
                    ? "bg-foreground text-background"
                    : "bg-default"
              }`}
            >
              {isDone ? (
                <>
                  <Check aria-hidden className="size-4" strokeWidth={3} />
                  <span className="sr-only">Done:</span>
                </>
              ) : (
                index + 1
              )}
            </span>
            <div className="pt-1">
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-pretty text-muted">
                {description}
              </p>
            </div>
          </li>
        ))}
      </ol>
      {products === 0 && (
        <ButtonLink href="/dashboard/seller/products/add" className="mt-6">
          Add a product
        </ButtonLink>
      )}
    </section>
  );
}
