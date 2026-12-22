import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function SellerCta() {
  return (
    <section aria-labelledby="seller-cta-heading" className="pb-16 sm:pb-24">
      <Container>
        <Reveal>
          <div className="grid overflow-hidden rounded-xl bg-accent text-white md:grid-cols-[1.3fr_1fr]">
            <div className="p-7 sm:p-10 lg:p-16">
              <h2
                id="seller-cta-heading"
                className="max-w-lg text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-balance lg:text-5xl"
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
            <ModulePattern />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/** Loose modules from the logo's grid, bleeding off the panel's edge. */
function ModulePattern() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 480 400"
      preserveAspectRatio="xMidYMid slice"
      className="h-44 w-full md:h-full md:min-h-80"
    >
      <path d="M160 0H320V150H170A10 10 0 0 1 160 140Z" fill="#2f2189" />
      <path d="M330 0H480V150A150 150 0 0 1 330 0Z" className="fill-sunshine" />
      <path d="M10 310V170A10 10 0 0 1 20 160H160V310Z" fill="#fff" />
      <path d="M170 160H320A150 150 0 0 1 170 310Z" className="fill-coral" />
      <rect x="330" y="160" width="150" height="150" rx="10" className="fill-sky" />
      <path d="M170 400V330A10 10 0 0 1 180 320H310A10 10 0 0 1 320 330V400Z" className="fill-mint" />
      <path d="M330 400A150 150 0 0 1 480 320V400Z" fill="#fff" />
    </svg>
  );
}
