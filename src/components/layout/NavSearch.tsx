"use client";

import { SearchField } from "@heroui/react";
import { buttonVariants } from "@heroui/styles";
import { Search } from "lucide-react";
import Form from "next/form";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

/** These pages have a large search field of their own. */
const pagesWithSearch = ["/", "/products"];

function CompactSearch() {
  const pathname = usePathname();
  if (pagesWithSearch.includes(pathname)) return null;

  return (
    <>
      <Form
        action="/products"
        role="search"
        className="mr-2 hidden w-full max-w-72 xl:block"
      >
        <SearchField name="search" aria-label="Search products" fullWidth>
          <SearchField.Group className="h-11 rounded-xl">
            <SearchField.SearchIcon className="ms-3.5" />
            <SearchField.Input placeholder="Search products" className="min-w-0" />
            <SearchField.ClearButton className="size-7" />
          </SearchField.Group>
        </SearchField>
      </Form>
      {/* Without room for the field, this opens the page that has one. */}
      <Link
        href="/products"
        aria-label="Search products"
        className={buttonVariants({
          variant: "ghost",
          isIconOnly: true,
          className: "size-11 md:size-11 xl:hidden",
        })}
      >
        <Search aria-hidden />
      </Link>
    </>
  );
}

/** Suspense lets routes with dynamic params prerender the navbar. */
export function NavSearch() {
  return (
    <Suspense>
      <CompactSearch />
    </Suspense>
  );
}
