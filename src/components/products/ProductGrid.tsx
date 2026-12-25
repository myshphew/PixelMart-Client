import type { ReactNode } from "react";
import type { ProductSummary } from "@/types/product";
import { ProductCard } from "./ProductCard";
import { ProductCardSkeleton } from "./ProductCardSkeleton";

const layouts = {
  full: "sm:grid-cols-2 lg:grid-cols-3",
  /** Leaves room for a sidebar from the lg breakpoint. */
  sidebar: "sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4",
  /** Two large columns, beside a wide panel. */
  half: "sm:grid-cols-2",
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
    <ul
      className={`grid grid-cols-1 gap-x-6 gap-y-12 lg:gap-x-8 lg:gap-y-14 ${layouts[layout]}`}
    >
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

/** The first product large, with the others as a list beside it. */
function Showcase({ lead, rows }: { lead: ReactNode; rows: ReactNode[] }) {
  return (
    <ul className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <li>{lead}</li>
      <li>
        <ul className="flex h-full flex-col justify-between gap-6 lg:gap-5 xl:gap-6">
          {rows.map((row, index) => (
            <li key={index}>{row}</li>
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
          lead={<ProductCardSkeleton layout="lead" />}
          rows={Array.from({ length: count - 1 }, (_, index) => (
            <ProductCardSkeleton key={index} layout="row" />
          ))}
        />
      </div>
    </div>
  );
}
