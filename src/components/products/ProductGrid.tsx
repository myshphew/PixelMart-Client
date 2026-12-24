import type { ReactNode } from "react";
import type { ProductSummary } from "@/types/product";
import { ProductCard } from "./ProductCard";
import { ProductCardSkeleton, ProductRowSkeleton } from "./ProductCardSkeleton";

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

/** The first product large, with the others as a compact list beside it. */
function Showcase({ lead, rows }: { lead: ReactNode; rows: ReactNode[] }) {
  return (
    <ul className="grid gap-5 lg:grid-cols-[1.1fr_1fr] lg:gap-6">
      <li>{lead}</li>
      <li>
        <ul className="flex h-full flex-col divide-y divide-border overflow-hidden rounded-xl bg-surface shadow-surface">
          {rows.map((row, index) => (
            <li key={index} className="flex-1">
              {row}
            </li>
          ))}
        </ul>
      </li>
    </ul>
  );
}

export function ProductShowcase({ products }: { products: ProductSummary[] }) {
  // A list of one or two would leave a hole beside the large product.
  if (products.length < 4) return <ProductGrid products={products} />;

  const [first, ...others] = products;
  return (
    <Showcase
      lead={<ProductCard product={first} layout="lead" />}
      rows={others.map((product) => (
        <ProductCard key={product.id} product={product} layout="row" />
      ))}
    />
  );
}

export function ProductShowcaseSkeleton({ count }: { count: number }) {
  return (
    <div role="status">
      <span className="sr-only">Loading products</span>
      <div aria-hidden>
        <Showcase
          lead={<ProductCardSkeleton isLead />}
          rows={Array.from({ length: count - 1 }, (_, index) => (
            <ProductRowSkeleton key={index} />
          ))}
        />
      </div>
    </div>
  );
}
