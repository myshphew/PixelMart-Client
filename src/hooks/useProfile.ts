"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { Profile } from "@/types/account";

export const profileKey = ["profile"];

/** The signed-in user's own details. */
export const useProfile = () =>
  useQuery({
    queryKey: profileKey,
    queryFn: () => api<Profile>("/users/me"),
  });
