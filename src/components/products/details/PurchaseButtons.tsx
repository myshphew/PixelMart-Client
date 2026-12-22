"use client";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { authClient } from "@/lib/auth-client";
import { BuyerButtons } from "./BuyerButtons";

/** Guests go to login and come back. Sellers and admins can't buy. */
export function PurchaseButtons({
  product,
}: {
  product: { id: string; name: string };
}) {
  const { data: session, isPending } = authClient.useSession();

  if (session?.user.role === "buyer") {
    return <BuyerButtons product={product} />;
  }
  if (session) {
    return (
      <p className="rounded-xl bg-default px-4 py-3 text-sm">
        Only buyer accounts can purchase products.
      </p>
    );
  }

  const loginHref = `/login?redirect=${encodeURIComponent(`/products/${product.id}`)}`;

  return (
    // Hidden until we know who this is, but it keeps its space.
    <div className={`grid gap-3 ${isPending ? "invisible" : ""}`}>
      <ButtonLink href={loginHref} size="lg" fullWidth className="h-12 md:h-12">
        Buy now
      </ButtonLink>
      <ButtonLink
        href={loginHref}
        size="lg"
        variant="outline"
        fullWidth
        className="h-12 md:h-12"
      >
        Add to cart
      </ButtonLink>
      <DownloadNote />
    </div>
  );
}

export function DownloadNote() {
  return (
    <p className="text-sm text-pretty text-muted">
      Your download unlocks as soon as the payment is confirmed.
    </p>
  );
}
