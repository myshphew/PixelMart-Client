import type { OwnReview } from "./review";

/** GET /products/:id/buyer-state */
export type BuyerState = {
  isInWishlist: boolean;
  isInCart: boolean;
  /** The order they bought it in. */
  orderId: string | null;
  review: OwnReview | null;
};
