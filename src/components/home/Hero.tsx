import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SearchBar } from "@/components/products/SearchBar";
import { ProductWall, ProductWallSkeleton } from "./ProductWall";

/** Slugs must match the categories created by the server's seed script. */
const assetTypes = [
  { label: "UI kits", slug: "ui-kits" },
  { label: "Fonts", slug: "fonts" },
  { label: "Icons", slug: "icons" },
  { label: "Templates", slug: "templates" },
  { label: "3D", slug: "3d" },
  { label: "Audio", slug: "audio" },
];

/**
 * The text sits in the open middle of a wall of products, like the single
 * pixel inside the logo.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex flex-col justify-center overflow-clip lg:min-h-[clamp(37.5rem,calc(100svh-11rem),52rem)]"
    >
      <div className="mx-auto w-full max-w-2xl px-5 py-12 text-center sm:px-8 sm:py-14 lg:max-w-152 lg:px-0 lg:py-8 xl:max-w-160">
        <h1
          id="hero-heading"
          className="text-[clamp(2.75rem,5.4vw,4.75rem)] leading-[1.02] font-extrabold tracking-[-0.035em] text-balance"
        >
          Everything you need to create more.
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-pretty text-muted">
          Find UI kits, fonts, templates and more from independent creators,
          ready to download as soon as you buy.
        </p>
        <SearchBar className="mt-8 text-left" />
        <nav aria-label="Browse by asset type" className="mt-5">
          <ul className="flex flex-wrap justify-center gap-2">
            {assetTypes.map(({ label, slug }) => (
              <li key={slug}>
                <Link
                  href={`/products?category=${slug}`}
                  className="flex h-10 items-center rounded-full border border-border bg-surface px-4 text-sm font-semibold transition-colors hover:border-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ButtonLink
          href="/products"
          variant="ghost"
          className="mt-4 h-11 px-5 md:h-11"
        >
          Explore products
          <ArrowRight aria-hidden />
        </ButtonLink>
      </div>
      <Suspense fallback={<ProductWallSkeleton />}>
        <ProductWall />
      </Suspense>
    </section>
  );
}
