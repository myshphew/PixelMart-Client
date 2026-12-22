import { cache } from "react";
import type {
  ProductDetails,
  ProductPage,
  ProductSummary,
} from "@/types/product";
import type { SellerSummary } from "@/types/seller";
import type { ProductQuery } from "./product-query";
import { getSampleDetails } from "./sample-product-details";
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

function paginate(products: SampleProduct[], requestedPage: number): ProductPage {
  const totalPages = Math.max(1, Math.ceil(products.length / PAGE_SIZE));
  const page = Math.min(requestedPage, totalPages);

  return {
    items: products.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    total: products.length,
    page,
    totalPages,
    limit: PAGE_SIZE,
  };
}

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

  return paginate(matches, query.page);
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

/** The products in GET /sellers/:id?page=<page>, newest first. */
export async function getSellerProducts(
  seller: SellerSummary,
  page: number,
): Promise<ProductPage> {
  const products = sampleProducts
    .filter(({ sellerName }) => sellerName === seller.name)
    .sort(sorters.newest);
  return paginate(products, page);
}

/**
 * GET /products/:id. Undefined when the product doesn't exist or isn't
 * approved. Cached per request, as the page and its metadata both need it.
 */
export const getProduct = cache(
  async (id: string): Promise<ProductDetails | undefined> => {
    const product = sampleProducts.find((product) => product.id === id);
    return product && getSampleDetails(product);
  },
);

/** GET /products?category=<slug>, without the product itself. */
export async function getRelatedProducts({
  id,
  category,
}: ProductSummary): Promise<ProductSummary[]> {
  return sampleProducts
    .filter(
      (product) => product.category.slug === category.slug && product.id !== id,
    )
    .slice(0, 3);
}
