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
