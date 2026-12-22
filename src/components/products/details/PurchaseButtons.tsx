import { ButtonLink } from "@/components/ui/ButtonLink";

/**
 * What a guest sees: both buttons lead to login, then back to the product.
 *
 * TODO: once login exists, buyers get working buttons and a wishlist heart,
 * owners get Download and a review link, and sellers and admins get nothing.
 */
export function PurchaseButtons({ productId }: { productId: string }) {
  const loginHref = `/login?redirect=${encodeURIComponent(`/products/${productId}`)}`;

  return (
    <div className="grid gap-3">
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
    </div>
  );
}
