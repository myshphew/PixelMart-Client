import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { ModulePattern } from "@/components/ui/ModulePattern";
import { Reveal } from "@/components/ui/Reveal";

export function SellerCta() {
  return (
    <section aria-labelledby="seller-cta-heading" className="pb-20 sm:pb-28 lg:pb-36">
      <Container>
        <Reveal>
          <div className="grid nest-7 overflow-hidden bg-accent text-white sm:nest-10 md:grid-cols-[1.3fr_1fr]">
            <div className="p-7 sm:p-10 lg:p-16">
              <h2
                id="seller-cta-heading"
                className="max-w-lg text-4xl leading-[1.08] font-extrabold tracking-display text-balance lg:text-5xl"
              >
                Your work deserves to be discovered.
              </h2>
              <p className="mt-5 max-w-md text-lg text-pretty">
                Apply to open your store, add your products and keep 90% of
                every sale.
              </p>
              <ButtonLink
                href="/become-a-seller"
                size="lg"
                className="mt-8 h-12 bg-white px-5 text-ink hover:bg-canvas md:h-12"
              >
                Start selling
                <ArrowRight aria-hidden />
              </ButtonLink>
            </div>
            {/* On phones, only the lower two rows show. */}
            <ModulePattern className="aspect-480/245 w-full md:aspect-auto md:h-full md:min-h-80" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
