import Link from "next/link";
import { cardClass } from "@/components/dashboard/styles";
import { formatPrice } from "@/lib/format";
import type { BestSeller } from "@/types/seller";

export function BestSellers({ products }: { products: BestSeller[] }) {
  return (
    <section
      aria-labelledby="best-sellers"
      className={cardClass}
    >
      <h2 id="best-sellers" className="font-semibold">
        Best sellers
      </h2>
      {products.length === 0 ? (
        <p className="py-10 text-center text-muted">No sales yet</p>
      ) : (
        <ol className="mt-2 divide-y divide-border">
          {products.map(({ id, name, sales, net }) => (
            <li
              key={id}
              className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3 last:pb-0"
            >
              <Link
                href={`/dashboard/seller/products/${id}`}
                className="min-w-0 text-sm font-semibold underline-offset-4 wrap-anywhere hover:underline"
              >
                {name}
              </Link>
              <span className="text-sm text-muted tabular-nums">
                {sales} {sales === 1 ? "sale" : "sales"}, {formatPrice(net)}{" "}
                earned
              </span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
