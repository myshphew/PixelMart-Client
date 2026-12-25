"use client";

import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { BlockFamily } from "./BlockFamily";

/** These pages have their own blocks next to the form. */
const pagesWithBlocks = ["/login", "/register"];

function FamilyForPage() {
  const pathname = usePathname();
  return pagesWithBlocks.includes(pathname) ? null : <BlockFamily />;
}

/** The blocks at the bottom of the footer. Suspense lets routes with dynamic params prerender them. */
export function FooterFamily() {
  return (
    <Suspense fallback={<BlockFamily />}>
      <FamilyForPage />
    </Suspense>
  );
}
