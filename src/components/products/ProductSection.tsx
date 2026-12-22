import { ArrowRight } from "lucide-react";
import { Suspense } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ProductSummary } from "@/types/product";
import { ProductGrid, ProductGridSkeleton } from "./ProductGrid";

type ProductSectionProps = {
  /** Used for the heading's ID, so it must be unique on the page. */
  id: string;
  title: string;
  description: string;
  link: { label: string; href: string };
  getProducts: () => Promise<ProductSummary[]>;
  /** How many placeholder cards to show while loading. */
  count: number;
  emptyMessage: string;
  className?: string;
};

/** A titled row of products that loads on its own. */
export function ProductSection({
  id,
  title,
  description,
  link,
  getProducts,
  count,
  emptyMessage,
  className,
}: ProductSectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section aria-labelledby={headingId} className={className}>
      <Container>
        <SectionHeading
          id={headingId}
          title={title}
          description={description}
          action={
            <ButtonLink href={link.href} variant="outline">
              {link.label}
              <ArrowRight aria-hidden />
            </ButtonLink>
          }
        />
        <div className="mt-8 sm:mt-10">
          <Suspense fallback={<ProductGridSkeleton count={count} />}>
            <Products getProducts={getProducts} emptyMessage={emptyMessage} />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}

async function Products({
  getProducts,
  emptyMessage,
}: Pick<ProductSectionProps, "getProducts" | "emptyMessage">) {
  const products = await getProducts().catch(() => null);

  // One part failing shouldn't take down the whole page.
  if (!products) {
    return (
      <EmptyState
        title="We couldn’t load this."
        description="This is usually temporary. Please try again soon."
      />
    );
  }

  if (products.length === 0) {
    return (
      <EmptyState
        title="Your next useful find is out there."
        description={emptyMessage}
        action={<ButtonLink href="/products">Explore products</ButtonLink>}
      />
    );
  }

  return (
    <Reveal>
      <ProductGrid products={products} />
    </Reveal>
  );
}
