import { AiFinderSection } from "@/components/home/AiFinderSection";
import { FeaturedCreators } from "@/components/home/FeaturedCreators";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { RecentlyAdded } from "@/components/home/RecentlyAdded";
import { TrendingProducts } from "@/components/home/TrendingProducts";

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
    </>
  );
}
