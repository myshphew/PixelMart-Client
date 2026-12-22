/** What a product card needs. Prices are integer cents. */
export type ProductSummary = {
  id: string;
  name: string;
  thumbnail: string;
  category: { name: string; slug: string };
  sellerName: string;
  regularPrice: number;
  /** The discount price if there is one, otherwise the regular price. */
  finalPrice: number;
  ratingAverage: number;
  ratingCount: number;
};
