"use client";

import { Button, SearchField } from "@heroui/react";
import Form from "next/form";

type SearchBarProps = {
  /** The page that shows the results. */
  action?: string;
  defaultValue?: string;
  /** Other URL parameters to keep when searching. */
  keep?: Record<string, string>;
  className?: string;
};

/** Submitting opens <action>?search=<keyword>. */
export function SearchBar({
  action = "/products",
  defaultValue = "",
  keep = {},
  className = "",
}: SearchBarProps) {
  return (
    <Form
      action={action}
      role="search"
      className={`relative ${className}`}
    >
      {Object.entries(keep).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      <SearchField
        // Remounts when the URL changes, so the back button updates the text.
        key={defaultValue}
        name="search"
        aria-label="Search products"
        defaultValue={defaultValue}
        fullWidth
      >
        <SearchField.Group className="h-15 rounded-2xl pr-28">
          <SearchField.SearchIcon className="ms-5 size-5" />
          <SearchField.Input
            placeholder="Try “dashboard”"
            className="min-w-0 ps-3 text-base sm:text-base"
          />
          <SearchField.ClearButton className="size-7" />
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
