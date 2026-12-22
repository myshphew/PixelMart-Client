"use client";

import { buttonVariants } from "@heroui/styles";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { productsHref, type ProductQuery } from "@/lib/product-query";

type PaginationProps = {
  query: ProductQuery;
  page: number;
  totalPages: number;
  /** ID of the element to scroll to when the page changes. */
  scrollTargetId: string;
};

/** First, last and the pages around the current one. null marks a gap. */
function getVisiblePages(page: number, totalPages: number) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (n) => n === 1 || n === totalPages || Math.abs(n - page) <= 1,
  );
  return pages.flatMap((n, i) =>
    i > 0 && n - pages[i - 1] > 1 ? [null, n] : [n],
  );
}

export function Pagination({
  query,
  page,
  totalPages,
  scrollTargetId,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const renderLink = (target: number, label: string, content: ReactNode) => (
    <Link
      href={productsHref(query, { page: target })}
      scroll={false}
      onClick={() => document.getElementById(scrollTargetId)?.scrollIntoView()}
      aria-label={label}
      aria-current={target === page ? "page" : undefined}
      className={buttonVariants({
        variant: target === page ? "primary" : "ghost",
        isIconOnly: true,
        className: "size-10 md:size-10",
      })}
    >
      {content}
    </Link>
  );

  return (
    <nav aria-label="Pages" className="mt-12">
      <ul className="flex flex-wrap items-center justify-center gap-1">
        {page > 1 && (
          <li>{renderLink(page - 1, "Previous page", <ChevronLeft />)}</li>
        )}
        {getVisiblePages(page, totalPages).map((n, index) => (
          <li key={n ?? `gap-${index}`}>
            {n === null ? (
              <span aria-hidden className="px-2 text-muted">
                …
              </span>
            ) : (
              renderLink(n, `Page ${n}`, n)
            )}
          </li>
        ))}
        {page < totalPages && (
          <li>{renderLink(page + 1, "Next page", <ChevronRight />)}</li>
        )}
      </ul>
    </nav>
  );
}
