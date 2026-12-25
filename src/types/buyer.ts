import type { OrderRow } from "./order";
import type { OwnReview } from "./review";

/** GET /products/:id/buyer-state */
export type BuyerState = {
  isInWishlist: boolean;
  isInCart: boolean;
  /** The order they bought it in. */
  orderId: string | null;
  review: OwnReview | null;
};

export type RecentDownload = {
  orderId: string;
  productId: string;
  name: string;
  thumbnail?: string;
  downloadedAt: string;
};

/** GET /stats/buyer. Totals only count paid orders. */
export type BuyerStatsData = {
  purchases: number;
  /** Cents. */
  spent: number;
  /** Different products they can download. */
  products: number;
  /** The ones they haven't downloaded yet. */
  toDownload: number;
  reviews: number;
  /** In every status, newest first. */
  recentOrders: OrderRow[];
  recentDownloads: RecentDownload[];
};
