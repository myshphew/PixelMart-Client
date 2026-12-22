import Link from "next/link";
import {
  clearFiltersHref,
  countFilters,
  fileTypes,
  productsHref,
  type ProductQuery,
} from "@/lib/product-query";
import type { Category } from "@/types/product";
import { FilterLinks } from "./FilterLinks";
import { PriceFilter } from "./PriceFilter";

const ratings = [4, 3, 2];

type ProductFiltersProps = { query: ProductQuery; categories: Category[] };

export function ProductFilters({ query, categories }: ProductFiltersProps) {
  return (
    <div className="divide-y divide-border">
      <FilterLinks
        title="Category"
        options={[
          { label: "All categories", value: undefined },
          ...categories.map(({ name, slug }) => ({ label: name, value: slug })),
        ]}
        selected={query.category}
        getHref={(category) => productsHref(query, { category })}
      />
      <PriceFilter
        // Remounts when the URL changes, so the inputs always match it.
        key={`${query.minPrice}-${query.maxPrice}`}
        query={query}
      />
      <FilterLinks
        title="Rating"
        options={[
          { label: "Any rating", value: undefined },
          ...ratings.map((value) => ({
            label: `${value} stars and up`,
            value,
          })),
        ]}
        selected={query.rating}
        getHref={(rating) => productsHref(query, { rating })}
      />
      <FilterLinks
        title="File type"
        isCompact
        options={[
          { label: "Any", value: undefined },
          ...fileTypes.map((value) => ({ label: value.toUpperCase(), value })),
        ]}
        selected={query.fileType}
        getHref={(fileType) => productsHref(query, { fileType })}
      />
      {countFilters(query) > 0 && (
        <div className="pt-5">
          <Link
            href={clearFiltersHref(query)}
            scroll={false}
            className="rounded-sm text-sm font-semibold underline underline-offset-4 outline-offset-4 focus-visible:outline-2 focus-visible:outline-focus"
          >
            Clear filters
          </Link>
        </div>
      )}
    </div>
  );
}
