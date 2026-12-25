"use client";

import type { ReactNode } from "react";
import { useHiddenOnScroll } from "@/hooks/useHiddenOnScroll";

/** The height of the navbar, so it only hides once it would cover content. */
const HEIGHT = 72;

/**
 * Slides away when scrolling down and returns when scrolling up. It stays
 * while its search or a menu is open, or the keyboard is on one of its links.
 */
export function StickyHeader({ children }: { children: ReactNode }) {
  const isHidden = useHiddenOnScroll(HEIGHT);

  return (
    <header
      data-hidden={isHidden || undefined}
      className="sticky top-0 z-40 border-b border-border bg-background transition-transform duration-300 ease-out not-[:has(:focus-visible,[data-search=open],[aria-expanded=true])]:data-hidden:-translate-y-full motion-reduce:transition-none"
    >
      {children}
    </header>
  );
}
