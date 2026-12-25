"use client";

import { Label, SearchField } from "@heroui/react";
import { useState } from "react";

type SearchBoxProps = {
  /** What the list is searched by now. */
  value: string | undefined;
  /** Says what to search by, such as "Name or email, then Enter". */
  placeholder: string;
  /** Runs on Enter. Undefined when the search is cleared. */
  onSearch: (value: string | undefined) => void;
};

/** The search above a dashboard table. */
export function SearchBox({ value, placeholder, onSearch }: SearchBoxProps) {
  const [text, setText] = useState(value ?? "");
  const [shown, setShown] = useState(value);
  // A link can change the search. The box then shows the new one.
  if (value !== shown) {
    setShown(value);
    setText(value ?? "");
  }

  return (
    <SearchField
      value={text}
      onChange={setText}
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
