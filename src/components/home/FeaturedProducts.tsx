import { ProductSection } from "@/components/products/ProductSection";
import { getFeaturedProducts } from "@/lib/products";

export function FeaturedProducts() {
  return (
    <ProductSection
      id="featured"
      title="Featured products"
      description="Find the tools behind your next great idea."
      link={{ label: "View all products", href: "/products" }}
      getProducts={getFeaturedProducts}
      count={6}
      emptyMessage="There are no featured products right now."
      className="pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pb-36"
    />
  );
}
