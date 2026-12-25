import type { Metadata } from "next";
import { Suspense } from "react";
import { ForCreators } from "@/components/about/ForCreators";
import { Mission } from "@/components/about/Mission";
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
      <Container className="pt-10 pb-20 sm:pt-16 sm:pb-28">
        <Mission />
        <div className="mt-8 grid items-center gap-8 border-t border-border pt-8 sm:mt-12 sm:pt-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <p className="max-w-prose text-lg leading-relaxed text-pretty text-muted">
            <strong className="font-semibold text-foreground">
              Creativity, made accessible.
            </strong>{" "}
            PixelMart is a marketplace for UI kits, templates, fonts, icons, 3D
            and audio. Buyers get useful files they can trust. Creators get a
            fair share and a place to be found.
          </p>
          <Suspense fallback={<TotalsSkeleton />}>
            <Totals />
          </Suspense>
        </div>
      </Container>
      <HowItWorks />
      <ForCreators />
      <SellerCta />
    </>
  );
}
