import { AiFinderSection } from "@/components/home/AiFinderSection";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { TrendingProducts } from "@/components/home/TrendingProducts";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <AiFinderSection />
      <TrendingProducts />
      <HowItWorks />
    </>
  );
}
