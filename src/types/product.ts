export type Category = { name: string; slug: string };

/** What a product card needs. Prices are integer cents. */
export type ProductSummary = {
  id: string;
  name: string;
  thumbnail: string;
  category: Category;
  sellerId: string;
  sellerName: string;
  regularPrice: number;
  /** The discount price if there is one, otherwise the regular price. */
  finalPrice: number;
  ratingAverage: number;
  ratingCount: number;
};

/** Everything the product page shows. */
export type ProductDetails = ProductSummary & {
  /** Extra images, shown after the thumbnail. */
  previews: string[];
  shortDescription: string;
  /** Plain text. Blank lines separate paragraphs. */
  description: string;
  tags: string[];
  fileType: string;
  /** Bytes. */
  fileSize: number;
  /** ISO date. */
  updatedAt: string;
};

/** One page of results, in the shape GET /products returns. */
export type ProductPage = {
  items: ProductSummary[];
  total: number;
  page: number;
  totalPages: number;
  limit: number;
};

export type ProductStatus = "pending" | "approved" | "rejected" | "archived";

/** A row of the admin's product table. Prices are integer cents. */
export type AdminProductRow = {
  id: string;
  name: string;
  thumbnail: string;
  previewImages: string[];
  shortDescription: string;
  description: string;
  category: string;
  tags: string[];
  software: string[];
  fileType: string;
  fileSize: number;
  regularPrice: number;
  finalPrice: number;
  sellerName: string;
  status: ProductStatus;
  rejectionReason: string | null;
  totalSales: number;
  submittedAt: string;
};

/** A row of the seller's own products. Prices are integer cents. */
export type SellerProductRow = {
  id: string;
  name: string;
  thumbnail: string;
  category: string;
  regularPrice: number;
  finalPrice: number;
  totalSales: number;
  ratingAverage: number;
  ratingCount: number;
  status: ProductStatus;
  rejectionReason: string | null;
  createdAt: string;
};

/** Everything a seller sees and edits about one of their products. */
export type SellerProduct = Omit<SellerProductRow, "category"> & {
  category: Category;
  shortDescription: string;
  description: string;
  tags: string[];
  software: string[];
  previewImages: string[];
  fileType: string;
  /** Bytes. */
  fileSize: number;
  discountPrice: number | null;
  updatedAt: string;
};

/** What POST and PATCH /products expect. Prices are integer cents. */
export type ProductInput = {
  name: string;
  /** The category's slug. */
  category: string;
  shortDescription: string;
  description: string;
  tags: string[];
  software: string[];
  thumbnail: string;
  previewImages: string[];
  /** Left out when an edited product keeps its file. */
  uploadId?: string;
  regularPrice: number;
  discountPrice: number | null;
};
