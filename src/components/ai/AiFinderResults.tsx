import { Button } from "@heroui/react";
import {
  ProductGrid,
  ProductGridSkeleton,
} from "@/components/products/ProductGrid";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { Reveal } from "@/components/ui/Reveal";
import type { Recommendation } from "@/types/recommendation";

type AiFinderResultsProps = {
  need: string;
  status: "idle" | "pending" | "error" | "success";
  recommendations: Recommendation[];
  onRetry: (need: string) => void;
};

export function AiFinderResults(props: AiFinderResultsProps) {
  // The live region stays mounted so screen readers announce each change.
  return (
    <div aria-live="polite">
      {props.status !== "idle" && (
        <div className="mt-8 sm:mt-10">
          <ResultsContent {...props} />
        </div>
      )}
    </div>
  );
}

function ResultsContent({
  need,
  status,
  recommendations,
  onRetry,
}: AiFinderResultsProps) {
  const searchHref = `/products?search=${encodeURIComponent(need)}`;

  if (status === "pending") return <ProductGridSkeleton count={3} />;

  if (status === "error") {
    return (
      <EmptyState
        title="The AI finder didn’t respond."
        description="Try again, or search the marketplace with the same words."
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

  if (recommendations.length === 0) {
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
      <h3 className="mb-5 text-xl font-bold tracking-[-0.015em] wrap-anywhere">
        {recommendations.length === 1
          ? "1 product"
          : `${recommendations.length} products`}{" "}
        for “{need}”
      </h3>
      <Reveal key={need}>
        <ProductGrid
          products={recommendations.map(({ product }) => product)}
          reasons={Object.fromEntries(
            recommendations.map(({ product, reason }) => [product.id, reason]),
          )}
        />
      </Reveal>
    </>
  );
}
