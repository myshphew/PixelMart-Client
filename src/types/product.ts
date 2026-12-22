export type Category = { name: string; slug: string };

/** What a product card needs. Prices are integer cents. */
export type ProductSummary = {
  id: string;
  name: string;
  thumbnail: string;
  category: Category;
  sellerName: string;
  regularPrice: number;
  /** The discount price if there is one, otherwise the regular price. */
  finalPrice: number;
  ratingAverage: number;
  ratingCount: number;
};

/** One page of results, in the shape GET /products returns. */
export type ProductPage = {
  items: ProductSummary[];
  total: number;
  page: number;
  totalPages: number;
  limit: number;
};
