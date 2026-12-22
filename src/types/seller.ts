/** What a creator card needs. Never includes email or phone. */
export type SellerSummary = {
  id: string;
  name: string;
  photo: string | null;
  productCount: number;
};

/** The top of a seller's public page. */
export type SellerProfile = SellerSummary & {
  bio: string;
  /** Across all reviews of the seller's products. */
  ratingAverage: number;
  ratingCount: number;
};

export type BestSeller = {
  id: string;
  name: string;
  sales: number;
  /** Cents, after commission. */
  net: number;
};

/** GET /stats/seller. Money is integer cents. */
export type SellerStatsData = {
  /** In every status, including archived. */
  products: number;
  approvedProducts: number;
  pendingProducts: number;
  rejectedProducts: number;
  sales: number;
  /** After commission. */
  net: number;
  ratingAverage: number;
  ratingCount: number;
  /** The last 12 months, oldest first. Months look like "2026-12". */
  monthly: { month: string; sales: number; net: number }[];
  bestSellers: BestSeller[];
};
