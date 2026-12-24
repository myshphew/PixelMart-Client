import { ProductSection } from "@/components/products/ProductSection";
import { getNewestProducts } from "@/lib/products";

export function RecentlyAdded() {
  return (
    <ProductSection
      id="recent"
      title="Recently added"
      description="The latest work from PixelMart creators."
      link={{ label: "See what’s new", href: "/products?sort=newest" }}
      getProducts={getNewestProducts}
      count={6}
      emptyMessage="No products have been added yet."
      className="pb-20 sm:pb-28 lg:pb-36"
    />
  );
}
