"use client";

import { SearchField } from "@heroui/react";

type SearchBoxProps = {
  /** For screen readers, such as "Search users by name or email". */
  label: string;
  placeholder: string;
  /** Runs on Enter. Undefined when the search is cleared. */
  onSearch: (value: string | undefined) => void;
};

/** The search above a dashboard table. */
export function SearchBox({ label, placeholder, onSearch }: SearchBoxProps) {
  return (
    <SearchField
      aria-label={label}
      onSubmit={onSearch}
      onClear={() => onSearch(undefined)}
      className="w-full sm:w-72"
    >
      <SearchField.Group className="h-11 rounded-xl">
        <SearchField.SearchIcon />
        <SearchField.Input placeholder={placeholder} />
        <SearchField.ClearButton />
      </SearchField.Group>
    </SearchField>
  );
}
