import { Skeleton } from "@heroui/react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { CompareTable } from "@/components/compare/CompareTable";
import { ProductPicker } from "@/components/compare/ProductPicker";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MAX_COMPARED, parseCompareIds } from "@/lib/compare";
import { parseProductQuery } from "@/lib/product-query";
import { getProduct } from "@/lib/products";

export const metadata: Metadata = {
  title: "Compare products",
  description: "See prices, ratings and file details side by side.",
};

export default function ComparePage({ searchParams }: PageProps<"/compare">) {
  return (
    <Container className="py-10 sm:py-14">
      <SectionHeading
        as="h1"
        id="compare-heading"
        title="Compare products"
        description={`Put up to ${MAX_COMPARED} products side by side.`}
        action={
          <ButtonLink href="/products" variant="outline">
            Explore products
          </ButtonLink>
        }
      />
      <div className="mt-8 space-y-12 sm:mt-10">
        <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
          <Comparison searchParams={searchParams} />
        </Suspense>
      </div>
    </Container>
  );
}

async function Comparison({
  searchParams,
}: Pick<PageProps<"/compare">, "searchParams">) {
  const params = await searchParams;
  const { search } = parseProductQuery(params);
  const found = await Promise.all(parseCompareIds(params.ids).map(getProduct));
  // Skips products that were removed since the link was made.
  const products = found.filter((product) => product !== undefined);

  return (
    <>
      {products.length > 0 && <CompareTable products={products} />}
      {products.length < MAX_COMPARED && (
        <ProductPicker selected={products} search={search} />
      )}
    </>
  );
}
