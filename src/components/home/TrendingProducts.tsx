import { ProductSection } from "@/components/products/ProductSection";
import { getTrendingProducts } from "@/lib/products";

export function TrendingProducts() {
  return (
    <ProductSection
      id="trending"
      title="Trending products"
      description="What people are buying most on PixelMart."
      link={{ label: "See best sellers", href: "/products?sort=best-selling" }}
      getProducts={getTrendingProducts}
      count={6}
      emptyMessage="Nothing is trending yet."
      layout="showcase"
      className="pb-20 sm:pb-28 lg:pb-36"
    />
  );
}
