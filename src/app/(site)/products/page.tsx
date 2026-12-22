import type { Metadata } from "next";
import { Suspense } from "react";
import { AiFinderModal } from "@/components/ai/AiFinderModal";
import { FiltersDrawer } from "@/components/products/filters/FiltersDrawer";
import { ProductFilters } from "@/components/products/filters/ProductFilters";
import {
  ProductGrid,
  ProductGridSkeleton,
} from "@/components/products/ProductGrid";
import { SearchBar } from "@/components/products/SearchBar";
import { SortSelect } from "@/components/products/SortSelect";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { Pagination } from "@/components/ui/Pagination";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getCategories } from "@/lib/categories";
import {
  clearFiltersHref,
  countFilters,
  parseProductQuery,
  toSearchParams,
  type ProductQuery,
} from "@/lib/product-query";
import { getProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Explore Products",
  description:
    "Browse UI kits, templates, fonts, icons, 3D and audio from independent creators.",
};

const RESULTS_ID = "results";

export default function ProductsPage({ searchParams }: PageProps<"/products">) {
  return (
    <Container className="py-10 sm:py-14">
      <SectionHeading
        as="h1"
        id="products-heading"
        title="Explore products"
        description="Find the tools behind your next great idea."
        action={<AiFinderModal />}
      />
      <Suspense fallback={<ExplorerSkeleton />}>
        <Explorer searchParams={searchParams} />
      </Suspense>
    </Container>
  );
}

async function Explorer({
  searchParams,
}: Pick<PageProps<"/products">, "searchParams">) {
  const query = parseProductQuery(await searchParams);
  const categories = await getCategories();
  const filters = <ProductFilters query={query} categories={categories} />;

  // The search form adds its own search value and starts at page 1.
  const { search = "", ...rest } = query;
  const keep = Object.fromEntries(toSearchParams({ ...rest, page: 1 }));

  return (
    <>
      <SearchBar defaultValue={search} keep={keep} className="mt-8" />
      <div className="mt-8 lg:grid lg:grid-cols-[14.5rem_1fr] lg:gap-10">
        <aside aria-label="Filters" className="hidden lg:block">
          {filters}
        </aside>
        <div id={RESULTS_ID} className="min-w-0 scroll-mt-24">
          <div className="mb-5 flex items-center justify-between gap-3">
            <FiltersDrawer filterCount={countFilters(query)}>
              {filters}
            </FiltersDrawer>
            <div className="ml-auto">
              <SortSelect query={query} />
            </div>
          </div>
          <Suspense
            key={toSearchParams(query).toString()}
            fallback={<ProductGridSkeleton count={12} layout="sidebar" />}
          >
            <Results query={query} />
          </Suspense>
        </div>
      </div>
    </>
  );
}

async function Results({ query }: { query: ProductQuery }) {
  const { items, total, page, totalPages } = await getProducts(query);

  if (total === 0) {
    const hasFilters = countFilters(query) > 0;
    return (
      <EmptyState
        title="Your next useful find is out there."
        description={
          hasFilters
            ? "Nothing matches these filters. Try removing some."
            : "Nothing matches that search. Try a different word."
        }
        action={
          <ButtonLink href={hasFilters ? clearFiltersHref(query) : "/products"}>
            {hasFilters ? "Clear filters" : "See all products"}
          </ButtonLink>
        }
      />
    );
  }

  return (
    <>
      <p role="status" className="mb-5 text-muted wrap-anywhere">
        <span className="font-semibold text-foreground">{total}</span>{" "}
        {total === 1 ? "product" : "products"}
        {query.search && ` for “${query.search}”`}
      </p>
      <ProductGrid products={items} layout="sidebar" />
      <Pagination
        pathname="/products"
        params={Object.fromEntries(toSearchParams({ ...query, page: 1 }))}
        page={page}
        totalPages={totalPages}
        scrollTargetId={RESULTS_ID}
      />
    </>
  );
}

function ExplorerSkeleton() {
  return (
    <div className="mt-8 lg:pl-[17rem]">
      <ProductGridSkeleton count={12} layout="sidebar" />
    </div>
  );
}
