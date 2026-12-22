"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { api } from "@/lib/api";
import type { Page } from "@/types/account";

type Filters = Record<string, string | undefined>;

/** Loads one page of an admin list. Changing a filter returns to page 1. */
export function useAdminPage<T>(path: string, initialFilters: Filters = {}) {
  const [filters, setFilters] = useState(initialFilters);
  const [page, setPage] = useState(1);

  const params = new URLSearchParams({ page: String(page) });
  for (const [name, value] of Object.entries(filters)) {
    if (value) params.set(name, value);
  }

  const query = useQuery({
    queryKey: ["admin", path, params.toString()],
    queryFn: () => api<Page<T>>(`${path}?${params}`),
    placeholderData: keepPreviousData,
  });

  function setFilter(name: string, value: string | undefined) {
    setFilters((current) => ({ ...current, [name]: value }));
    setPage(1);
  }

  return { query, filters, setFilter, setPage };
}
