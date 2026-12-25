import type { Metadata } from "next";
import { Suspense } from "react";
import { AiFinderModal } from "@/components/ai/AiFinderModal";
import { ActiveFilters } from "@/components/products/filters/ActiveFilters";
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
import type { ProductPage } from "@/types/product";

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

  // One request, shared by the count and the grid.
  const results = getProducts(query);
  const resultsKey = toSearchParams(query).toString();

  return (
    <>
      <SearchBar defaultValue={search} keep={keep} className="mt-8 sm:mt-10" />
      <div className="mt-8 lg:grid lg:grid-cols-[14.5rem_1fr] lg:gap-10">
        <aside aria-label="Filters" className="hidden lg:block">
          {filters}
        </aside>
        <div id={RESULTS_ID} className="min-w-0 scroll-mt-24">
          <div className="mb-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
              <FiltersDrawer filterCount={countFilters(query)}>
                {filters}
              </FiltersDrawer>
              {/* Phones have no room for it beside the two buttons. */}
              <p
                role="status"
                className="min-w-0 flex-1 text-muted wrap-anywhere max-sm:order-last max-sm:basis-full"
              >
                <Suspense key={resultsKey} fallback={<>&nbsp;</>}>
                  <ResultCount results={results} search={query.search} />
                </Suspense>
              </p>
              <SortSelect query={query} />
            </div>
            <ActiveFilters query={query} categories={categories} />
          </div>
          <Suspense
            key={resultsKey}
            fallback={<ProductGridSkeleton count={12} layout="sidebar" />}
          >
            <Results query={query} results={results} />
          </Suspense>
        </div>
      </div>
    </>
  );
}

type ResultsProps = { query: ProductQuery; results: Promise<ProductPage> };

async function ResultCount({
  results,
  search,
}: Pick<ResultsProps, "results"> & Pick<ProductQuery, "search">) {
  const { total } = await results;

  return (
    <>
      <span className="font-semibold text-foreground">{total}</span>{" "}
      {total === 1 ? "product" : "products"}
      {search && ` for “${search}”`}
    </>
  );
}

async function Results({ query, results }: ResultsProps) {
  const { items, total, page, totalPages } = await results;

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
    <div className="mt-8 sm:mt-10 lg:pl-[17rem]">
      <ProductGridSkeleton count={12} layout="sidebar" />
    </div>
  );
}
