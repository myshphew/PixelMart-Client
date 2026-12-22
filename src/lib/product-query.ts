/** Reads and writes the /products URL, which holds all of the page's state. */

export const sortOptions = [
  { value: "newest", label: "Newest" },
  { value: "best-selling", label: "Best selling" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
] as const;

export type ProductSort = (typeof sortOptions)[number]["value"];

export const fileTypes = [
  "zip",
  "pdf",
  "psd",
  "ai",
  "fig",
  "ttf",
  "otf",
  "mp3",
  "mp4",
] as const;

export type FileType = (typeof fileTypes)[number];

export type ProductQuery = {
  search?: string;
  category?: string;
  /** Whole dollars, as in the URL. */
  minPrice?: number;
  maxPrice?: number;
  /** Minimum average rating. */
  rating?: number;
  fileType?: FileType;
  sort: ProductSort;
  page: number;
};

type SearchParams = Record<string, string | string[] | undefined>;

const MAX_SEARCH_LENGTH = 100;

function readNumber(value: string | undefined) {
  if (!value?.trim()) return undefined;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : undefined;
}

/** Anyone can type anything in a URL, so invalid values are dropped. */
export function parseProductQuery(params: SearchParams): ProductQuery {
  const read = (key: string) => {
    const value = params[key];
    return Array.isArray(value) ? value[0] : value;
  };

  let minPrice = readNumber(read("minPrice"));
  let maxPrice = readNumber(read("maxPrice"));
  if (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice) {
    [minPrice, maxPrice] = [maxPrice, minPrice];
  }

  const rating = readNumber(read("rating"));
  const page = readNumber(read("page"));

  return {
    search: read("search")?.trim().slice(0, MAX_SEARCH_LENGTH) || undefined,
    category: read("category") || undefined,
    minPrice,
    maxPrice,
    rating: rating && rating <= 5 ? rating : undefined,
    fileType: fileTypes.find((type) => type === read("fileType")),
    sort:
      sortOptions.find(({ value }) => value === read("sort"))?.value ??
      "newest",
    page: page ? Math.max(1, Math.floor(page)) : 1,
  };
}

/** The query as URL parameters, without defaults and empty values. */
export function toSearchParams(query: ProductQuery) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    const isDefault =
      (key === "sort" && value === "newest") || (key === "page" && value === 1);
    if (value !== undefined && !isDefault) params.set(key, String(value));
  }
  return params;
}

/** Link to the same results with some changes. Goes back to page 1 unless a page is given. */
export function productsHref(
  query: ProductQuery,
  changes: Partial<ProductQuery>,
) {
  const params = toSearchParams({ ...query, page: 1, ...changes }).toString();
  return params ? `/products?${params}` : "/products";
}

/** Removes the filters but keeps the search and sort order. */
export function clearFiltersHref({ search, sort }: ProductQuery) {
  return productsHref({ search, sort, page: 1 }, {});
}

export function countFilters(query: ProductQuery) {
  const hasPrice =
    query.minPrice !== undefined || query.maxPrice !== undefined;
  return [query.category, query.rating, query.fileType, hasPrice].filter(
    Boolean,
  ).length;
}
