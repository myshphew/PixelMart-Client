import { AiFinderSection } from "@/components/home/AiFinderSection";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Hero } from "@/components/home/Hero";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <AiFinderSection />
    </>
  );
}
