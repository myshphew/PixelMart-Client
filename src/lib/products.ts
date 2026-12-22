import type { ProductPage, ProductSummary } from "@/types/product";
import type { ProductQuery } from "./product-query";
import { sampleProducts, type SampleProduct } from "./sample-products";

/*
 * TODO: these return sample data. Replace each one with its API route once
 * the server has it. Nothing else on the pages needs to change.
 */

const PAGE_SIZE = 12;

const sorters: Record<
  ProductQuery["sort"],
  (a: SampleProduct, b: SampleProduct) => number
> = {
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  "best-selling": (a, b) => b.totalSales - a.totalSales,
  "price-asc": (a, b) => a.finalPrice - b.finalPrice,
  "price-desc": (a, b) => b.finalPrice - a.finalPrice,
};

/** GET /products */
export async function getProducts(query: ProductQuery): Promise<ProductPage> {
  const { search, category, minPrice, maxPrice, rating, fileType } = query;
  const words = search?.toLowerCase().split(/\s+/) ?? [];

  const matches = sampleProducts
    .filter((product) => {
      const text =
        `${product.name} ${product.category.name} ${product.sellerName}`.toLowerCase();
      return (
        words.every((word) => text.includes(word)) &&
        (!category || product.category.slug === category) &&
        (minPrice === undefined || product.finalPrice >= minPrice * 100) &&
        (maxPrice === undefined || product.finalPrice <= maxPrice * 100) &&
        (!rating || product.ratingAverage >= rating) &&
        (!fileType || product.fileType === fileType)
      );
    })
    .sort(sorters[query.sort]);

  const totalPages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
  const page = Math.min(query.page, totalPages);

  return {
    items: matches.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    total: matches.length,
    page,
    totalPages,
    limit: PAGE_SIZE,
  };
}

/** GET /products/featured */
export async function getFeaturedProducts(): Promise<ProductSummary[]> {
  return sampleProducts.slice(0, 6);
}

/** GET /products/trending: approved products with the most sales. */
export async function getTrendingProducts(): Promise<ProductSummary[]> {
  return sampleProducts.toSorted(sorters["best-selling"]).slice(0, 6);
}

/** GET /products?sort=newest&limit=6 */
export async function getNewestProducts(): Promise<ProductSummary[]> {
  return sampleProducts.toSorted(sorters.newest).slice(0, 6);
}
