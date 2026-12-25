import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { blocksClass, creators, people } from "@/components/about/characters";
import { LineBlocks } from "@/components/about/LineBlocks";
import { WorkTiles } from "@/components/about/WorkTiles";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SearchBar } from "@/components/products/SearchBar";
import { categoryNav } from "@/lib/navigation";
import { ProductWall, ProductWallSkeleton } from "./ProductWall";

/** The same entrance as the products at the sides. */
const rise =
  "transition-[opacity,translate] duration-700 ease-out motion-reduce:transition-none starting:translate-y-8 starting:opacity-0";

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
      <div className="mx-auto w-full max-w-2xl px-5 py-12 text-center sm:px-8 sm:py-14 lg:max-w-144 lg:px-0 lg:py-8 xl:max-w-152">
        <h1
          id="hero-heading"
          className="text-[clamp(2.125rem,10.2vw,2.75rem)] leading-[1.08] font-extrabold tracking-display whitespace-nowrap lg:text-[clamp(2.75rem,5.4vw,4.75rem)]"
        >
          <span className="block">
            <Word order={0}>Everything</Word>{" "}
            <Word order={1}>
              <WorkTiles />
            </Word>
          </span>{" "}
          <span className="block">
            <Word order={2}>you</Word>{" "}
            <Word order={3}>
              <LineBlocks
                blocks={creators.slice(0, 1)}
                width={190}
                className={blocksClass}
              />
            </Word>{" "}
            <Word order={4}>need</Word> <Word order={5}>to</Word>
          </span>{" "}
          <span className="block">
            <Word order={6}>create</Word> <Word order={7}>more.</Word>{" "}
            <Word order={8}>
              <LineBlocks blocks={people} width={346} className={blocksClass} />
            </Word>
          </span>
        </h1>
        <p
          className={`mx-auto mt-6 max-w-lg text-lg leading-relaxed text-pretty text-muted delay-350 ${rise}`}
        >
          Find UI kits, fonts, templates and more from independent creators,
          ready to download as soon as you buy.
        </p>
        <div className={`delay-430 ${rise}`}>
          <SearchBar className="mt-8 text-left" />
          <nav aria-label="Browse by asset type" className="mt-5">
            <ul className="flex flex-wrap justify-center gap-2">
              {categoryNav.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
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
      </div>
      <Suspense fallback={<ProductWallSkeleton />}>
        <ProductWall />
      </Suspense>
    </section>
  );
}

type WordProps = {
  /** Each word follows the one before it. */
  order: number;
  children: ReactNode;
};

/** A word, or a drawing, that comes in and lifts under the mouse like the products. */
function Word({ order, children }: WordProps) {
  return (
    <span
      className={`inline-block ${rise}`}
      style={{ transitionDelay: `${order * 70}ms` }}
    >
      <span className="inline-block transition-[translate] duration-200 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
        {children}
      </span>
    </span>
  );
}
