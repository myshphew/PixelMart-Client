import type { Metadata } from "next";
import { Suspense } from "react";
import { ForCreators } from "@/components/about/ForCreators";
import { Totals, TotalsSkeleton } from "@/components/about/Totals";
import { HowItWorks } from "@/components/home/HowItWorks";
import { SellerCta } from "@/components/home/SellerCta";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "About",
  description:
    "PixelMart connects independent creators with people who value their work.",
};

export default function AboutPage() {
  return (
    <>
      <Container className="grid items-center gap-10 py-12 sm:py-20 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div>
          <h1 className="max-w-2xl text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-balance sm:text-5xl lg:text-6xl">
            Creativity, made accessible.
          </h1>
          <div className="mt-6 max-w-prose space-y-4 text-lg leading-relaxed text-pretty text-muted">
            <p>
              PixelMart is a marketplace for digital products made by
              independent creators: UI kits, templates, fonts, icons, 3D and
              audio.
            </p>
            <p>
              Our mission is to connect creators with people who value their
              work. Buyers get useful files they can trust. Creators get a fair
              share and a place to be found.
            </p>
          </div>
        </div>
        <Suspense fallback={<TotalsSkeleton />}>
          <Totals />
        </Suspense>
      </Container>
      <HowItWorks />
      <ForCreators />
      <SellerCta />
    </>
  );
}
