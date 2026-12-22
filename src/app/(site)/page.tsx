import { AiFinderSection } from "@/components/home/AiFinderSection";
import { CustomerReviews } from "@/components/home/CustomerReviews";
import { FeaturedCreators } from "@/components/home/FeaturedCreators";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { RecentlyAdded } from "@/components/home/RecentlyAdded";
import { SellerCta } from "@/components/home/SellerCta";
import { TrendingProducts } from "@/components/home/TrendingProducts";
import { WhyPixelMart } from "@/components/home/WhyPixelMart";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <AiFinderSection />
      <TrendingProducts />
      <HowItWorks />
      <RecentlyAdded />
      <FeaturedCreators />
      <WhyPixelMart />
      <CustomerReviews />
      <SellerCta />
    </>
  );
}
