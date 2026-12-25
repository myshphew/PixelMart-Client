import { Button } from "@heroui/react";
import {
  ProductGrid,
  ProductGridSkeleton,
} from "@/components/products/ProductGrid";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { Reveal } from "@/components/ui/Reveal";
import type { Recommendations } from "@/types/recommendation";

type AiFinderResultsProps = {
  need: string;
  status: "idle" | "pending" | "error" | "success";
  result?: Recommendations;
  errorMessage?: string;
  onRetry: (need: string) => void;
  className?: string;
};

export function AiFinderResults(props: AiFinderResultsProps) {
  // The live region stays mounted so screen readers announce each change.
  return (
    <div aria-live="polite">
      {props.status !== "idle" && (
        <div className={`mt-8 sm:mt-10 ${props.className ?? ""}`}>
          <ResultsContent {...props} />
        </div>
      )}
    </div>
  );
}

function ResultsContent({
  need,
  status,
  result,
  errorMessage,
  onRetry,
}: AiFinderResultsProps) {
  const searchHref = `/products?search=${encodeURIComponent(need)}`;

  if (status === "pending") return <ProductGridSkeleton count={3} />;

  if (status === "error") {
    return (
      <EmptyState
        title="The AI finder didn’t respond."
        description={errorMessage}
        action={
          <div className="flex flex-wrap justify-center gap-3">
            <Button onPress={() => onRetry(need)}>Try again</Button>
            <ButtonLink href={searchHref} variant="outline">
              Search instead
            </ButtonLink>
          </div>
        }
      />
    );
  }

  const { isAi = true, items = [] } = result ?? {};

  if (items.length === 0) {
    return (
      <EmptyState
        title="Nothing fits that description yet."
        description="Try naming the type of product, such as a font or a template."
        action={
          <ButtonLink href="/products" variant="outline">
            Explore products
          </ButtonLink>
        }
      />
    );
  }

  return (
    <>
      <h3 className="mb-5 text-xl font-bold tracking-heading wrap-anywhere">
        {items.length === 1 ? "1 product" : `${items.length} products`} for “
        {need}”
      </h3>
      {!isAi && (
        <p className="-mt-3 mb-5 text-pretty text-muted">
          The AI isn’t available right now, so these match your words.
        </p>
      )}
      <Reveal key={need}>
        <ProductGrid
          products={items.map(({ product }) => product)}
          reasons={Object.fromEntries(
            items.flatMap(({ product, reason }) =>
              reason ? [[product.id, reason]] : [],
            ),
          )}
        />
      </Reveal>
    </>
  );
}
