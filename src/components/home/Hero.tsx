import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { SearchBar } from "@/components/products/SearchBar";
import { AssetMosaic } from "./AssetMosaic";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="overflow-x-clip">
      <Container className="grid grid-cols-1 items-center gap-14 py-12 sm:py-16 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-10">
        <div className="max-w-2xl">
          <h1
            id="hero-heading"
            className="text-[clamp(2.75rem,6vw,5rem)] leading-[1.02] font-extrabold tracking-[-0.035em] text-balance"
          >
            Everything you need to create more.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-pretty text-muted">
            Find UI kits, fonts, templates and more from independent creators,
            ready to download as soon as you buy.
          </p>
          <SearchBar className="mt-8 max-w-xl" />
          <ButtonLink
            href="/products"
            variant="outline"
            size="lg"
            className="mt-4 h-12 px-5 md:h-12"
          >
            Explore products
            <ArrowRight aria-hidden />
          </ButtonLink>
        </div>

        <AssetMosaic />
      </Container>
    </section>
  );
}
