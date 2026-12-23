import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { SearchBar } from "@/components/products/SearchBar";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { NotFoundArt } from "@/components/ui/NotFoundArt";

export const metadata: Metadata = { title: "Page not found" };

/** Shown for every address that doesn't exist. */
export default function NotFound() {
  return (
    <SiteShell>
      <Container className="flex flex-col items-center py-16 text-center sm:py-24">
        <div className="relative aspect-480/180 w-full max-w-sm">
          <NotFoundArt />
        </div>
        <h1 className="mt-10 text-3xl font-bold tracking-[-0.025em] text-balance sm:text-4xl">
          We couldn’t find that page
        </h1>
        <p className="mt-3 text-pretty text-muted">
          The link may be wrong, or the page may have moved. Try a search
          instead.
        </p>
        <SearchBar className="mt-8 w-full max-w-md text-left" />
        <ButtonLink href="/" variant="outline" className="mt-6">
          Go home
        </ButtonLink>
      </Container>
    </SiteShell>
  );
}
