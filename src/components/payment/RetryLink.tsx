import { Suspense } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { readParam } from "@/lib/search-params";

type RetryLinkProps = {
  searchParams: Parameters<typeof readParam>[0];
  /** The button's text when they were paying for the cart. */
  cartLabel: string;
  /** And when they were buying one product, given in ?product=. */
  productLabel: string;
};

/** Back to what the buyer was paying for. */
export function RetryLink(props: RetryLinkProps) {
  return (
    <Suspense
      fallback={
        <ButtonLink href="/cart" size="lg">
          {props.cartLabel}
        </ButtonLink>
      }
    >
      <Retry {...props} />
    </Suspense>
  );
}

async function Retry({ searchParams, cartLabel, productLabel }: RetryLinkProps) {
  const productId = await readParam(searchParams, "product");
  return (
    <ButtonLink
      href={
        productId
          ? `/checkout?product=${encodeURIComponent(productId)}`
          : "/cart"
      }
      size="lg"
    >
      {productId ? productLabel : cartLabel}
    </ButtonLink>
  );
}
