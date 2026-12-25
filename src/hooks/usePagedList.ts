"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { api } from "@/lib/api";
import type { Page } from "@/types/account";

/** In the address of a list that starts filtered, to show everything. */
const ALL = "all";

/**
 * Loads one page of a list. The filters and page number are in the address, so
 * links can open a filtered list. Changing a filter returns to page 1. The
 * scope is the start of the query key, so related lists can be refreshed
 * together.
 */
export function usePagedList<T>(
  scope: "admin" | "buyer" | "seller",
  path: string,
  /** The list's filters, each with its value when the address has none. */
  defaults: Record<string, string | undefined> = {},
) {
  const searchParams = useSearchParams();
  const page = Math.max(1, Math.floor(Number(searchParams.get("page"))) || 1);

  const filters: Record<string, string | undefined> = {};
  const params = new URLSearchParams({ page: String(page) });
  for (const [name, initial] of Object.entries(defaults)) {
    const value = searchParams.get(name) || initial;
    if (value && value !== ALL) {
      filters[name] = value;
      params.set(name, value);
    }
  }

  const query = useQuery({
    queryKey: [scope, path, params.toString()],
    queryFn: () => api<Page<T>>(`${path}?${params}`),
    placeholderData: keepPreviousData,
  });

  /** Replaces the address, so Back still leaves the list. */
  function show(name: string, value: string | undefined) {
    const next = new URLSearchParams(searchParams.toString());
    next.delete("page");
    if (value) next.set(name, value);
    else next.delete(name);
    window.history.replaceState(null, "", `?${next}`);
  }

  const setFilter = (name: string, value: string | undefined) =>
    show(name, value ?? (defaults[name] && ALL));
  const setPage = (number: number) =>
    show("page", number > 1 ? String(number) : undefined);

  return { query, filters, setFilter, setPage };
}
