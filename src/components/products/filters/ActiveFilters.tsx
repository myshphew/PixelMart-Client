import { X } from "lucide-react";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import {
  clearFiltersHref,
  productsHref,
  type ProductQuery,
} from "@/lib/product-query";
import type { Category } from "@/types/product";

type ActiveFiltersProps = { query: ProductQuery; categories: Category[] };

/** The URL holds dollars, and prices are formatted from cents. */
const formatDollars = (dollars: number) => formatPrice(dollars * 100);

function formatRange({ minPrice, maxPrice }: ProductQuery) {
  if (minPrice === undefined) return `Up to ${formatDollars(maxPrice ?? 0)}`;
  if (maxPrice === undefined) return `${formatDollars(minPrice)} and up`;
  return `${formatDollars(minPrice)} to ${formatDollars(maxPrice)}`;
}

/** Each filter that is on, as a link to the same results without it. */
export function ActiveFilters({ query, categories }: ActiveFiltersProps) {
  const { category, minPrice, maxPrice, rating, fileType } = query;
  const filters: { label: string; without: Partial<ProductQuery> }[] = [];

  if (category) {
    const match = categories.find(({ slug }) => slug === category);
    filters.push({
      label: match?.name ?? category,
      without: { category: undefined },
    });
  }
  if (minPrice !== undefined || maxPrice !== undefined) {
    filters.push({
      label: formatRange(query),
      without: { minPrice: undefined, maxPrice: undefined },
    });
  }
  if (rating) {
    filters.push({
      label: `${rating} stars and up`,
      without: { rating: undefined },
    });
  }
  if (fileType) {
    filters.push({
      label: fileType.toUpperCase(),
      without: { fileType: undefined },
    });
  }
  if (filters.length === 0) return null;

  const linkClass =
    "inline-flex min-h-9 items-center gap-1.5 rounded-lg text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

  return (
    <ul aria-label="Active filters" className="flex flex-wrap gap-2">
      {filters.map(({ label, without }) => (
        <li key={label} className="max-w-full">
          <Link
            href={productsHref(query, without)}
            scroll={false}
            className={`${linkClass} max-w-full bg-accent-soft px-3 text-accent-soft-foreground hover:bg-accent-soft-hover`}
          >
            <span className="sr-only">Remove filter:</span>
            <span className="truncate">{label}</span>
            <X aria-hidden className="size-4 shrink-0" />
          </Link>
        </li>
      ))}
      {filters.length > 1 && (
        <li>
          <Link
            href={clearFiltersHref(query)}
            scroll={false}
            className={`${linkClass} px-2 underline underline-offset-4`}
          >
            Clear all
          </Link>
        </li>
      )}
    </ul>
  );
}
