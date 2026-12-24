import { cache } from "react";
import type {
  ProductDetails,
  ProductPage,
  ProductSummary,
} from "@/types/product";
import { toSearchParams, type ProductQuery } from "./product-query";
import { getPublic } from "./public-api";

const emptyPage: ProductPage = {
  items: [],
  total: 0,
  page: 1,
  totalPages: 1,
  limit: 12,
};

export async function getProducts(query: ProductQuery): Promise<ProductPage> {
  const page = await getPublic<ProductPage>(
    `/products?${toSearchParams(query)}`,
  );
  return page ?? emptyPage;
}

export async function getFeaturedProducts(): Promise<ProductSummary[]> {
  return (await getPublic<ProductSummary[]>("/products/featured")) ?? [];
}

/** The products with the most sales. */
export async function getTrendingProducts(): Promise<ProductSummary[]> {
  return (await getPublic<ProductSummary[]>("/products/trending")) ?? [];
}

export async function getNewestProducts(count = 6): Promise<ProductSummary[]> {
  const page = await getPublic<ProductPage>(
    `/products?sort=newest&limit=${count}`,
  );
  return page?.items ?? [];
}

/** A seller's products, newest first. */
export async function getSellerProducts(
  sellerId: string,
  page: number,
): Promise<ProductPage> {
  const products = await getPublic<ProductPage>(
    `/products?seller=${sellerId}&page=${page}`,
  );
  return products ?? emptyPage;
}

/** The most the API returns at once. */
const MAX_LIMIT = 50;

/** What a seller sells, cheapest first, for a summary of the whole shop. */
export async function getSellerCatalogue(
  sellerId: string,
): Promise<ProductSummary[]> {
  const page = await getPublic<ProductPage>(
    `/products?seller=${encodeURIComponent(sellerId)}&sort=price-asc&limit=${MAX_LIMIT}`,
  );
  return page?.items ?? [];
}

/**
 * Undefined when the product doesn't exist or isn't approved. Cached per
 * request, as the page and its metadata both need it.
 */
export const getProduct = cache((id: string) =>
  getPublic<ProductDetails>(`/products/${encodeURIComponent(id)}`),
);

const RELATED_COUNT = 3;

/** Others from the same category. */
export async function getRelatedProducts({
  id,
  category,
}: ProductSummary): Promise<ProductSummary[]> {
  const page = await getPublic<ProductPage>(
    `/products?category=${category.slug}&limit=${RELATED_COUNT + 1}`,
  );
  return (page?.items ?? [])
    .filter((product) => product.id !== id)
    .slice(0, RELATED_COUNT);
}
