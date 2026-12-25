"use client";

import { Label, SearchField } from "@heroui/react";

type SearchBoxProps = {
  /** Says what to search by, such as "Name or email, then Enter". */
  placeholder: string;
  /** Runs on Enter. Undefined when the search is cleared. */
  onSearch: (value: string | undefined) => void;
};

/** The search above a dashboard table. */
export function SearchBox({ placeholder, onSearch }: SearchBoxProps) {
  return (
    <SearchField
      onSubmit={onSearch}
      onClear={() => onSearch(undefined)}
      className="w-full sm:w-72"
    >
      <Label className="text-sm font-semibold">Search</Label>
      <SearchField.Group className="h-11 rounded-xl">
        <SearchField.SearchIcon />
        <SearchField.Input placeholder={placeholder} />
        <SearchField.ClearButton className="size-7 rounded-full" />
      </SearchField.Group>
    </SearchField>
  );
}
