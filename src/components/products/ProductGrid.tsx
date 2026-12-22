import type { ReactNode } from "react";
import type { ProductSummary } from "@/types/product";
import { ProductCard } from "./ProductCard";
import { ProductCardSkeleton } from "./ProductCardSkeleton";

const layouts = {
  full: "sm:grid-cols-2 lg:grid-cols-3 lg:gap-6",
  /** Leaves room for a sidebar from the lg breakpoint. */
  sidebar: "sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4",
};

type GridLayout = keyof typeof layouts;

function Grid({
  layout = "full",
  children,
}: {
  layout?: GridLayout;
  children: ReactNode;
}) {
  return (
    <ul className={`grid gap-5 ${layouts[layout]}`}>
      {children}
    </ul>
  );
}

type ProductGridProps = {
  products: ProductSummary[];
  /** Why each product was recommended, by product ID. */
  reasons?: Record<string, string>;
  layout?: GridLayout;
};

export function ProductGrid({ products, reasons, layout }: ProductGridProps) {
  return (
    <Grid layout={layout}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} reason={reasons?.[product.id]} />
        </li>
      ))}
    </Grid>
  );
}

export function ProductGridSkeleton({
  count,
  layout,
}: {
  count: number;
  layout?: GridLayout;
}) {
  return (
    <div role="status">
      <span className="sr-only">Loading products</span>
      <div aria-hidden>
        <Grid layout={layout}>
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
