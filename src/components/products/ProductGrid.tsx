import type { ReactNode } from "react";
import type { ProductSummary } from "@/types/product";
import { ProductCard } from "./ProductCard";
import { ProductCardSkeleton } from "./ProductCardSkeleton";

function Grid({ children }: { children: ReactNode }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {children}
    </ul>
  );
}

type ProductGridProps = {
  products: ProductSummary[];
  /** Why each product was recommended, by product ID. */
  reasons?: Record<string, string>;
};

export function ProductGrid({ products, reasons }: ProductGridProps) {
  return (
    <Grid>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} reason={reasons?.[product.id]} />
        </li>
      ))}
    </Grid>
  );
}

export function ProductGridSkeleton({ count }: { count: number }) {
  return (
    <div role="status">
      <span className="sr-only">Loading products</span>
      <div aria-hidden>
        <Grid>
          {Array.from({ length: count }, (_, index) => (
            <li key={index}>
              <ProductCardSkeleton />
            </li>
          ))}
        </Grid>
      </div>
    </div>
  );
}
