"use client";

import { Button, SearchField } from "@heroui/react";
import Form from "next/form";

/** Submitting opens /products?search=<keyword>. */
export function HeroSearch() {
  return (
    <Form action="/products" role="search" className="relative mt-8 max-w-xl">
      <SearchField name="search" aria-label="Search products" fullWidth>
        <SearchField.Group className="h-15 rounded-2xl pr-28">
          <SearchField.SearchIcon className="ms-5 size-5" />
          <SearchField.Input
            placeholder="Try “dashboard”"
            className="min-w-0 ps-3 text-base sm:text-base"
          />
          <SearchField.ClearButton />
        </SearchField.Group>
      </SearchField>
      {/* Outside SearchField, which would treat it as its clear button. */}
      <Button
        type="submit"
        className="absolute top-2 right-2 h-11 px-5 md:h-11"
      >
        Search
      </Button>
    </Form>
  );
}
