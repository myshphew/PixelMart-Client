"use client";

import { toast } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { clearApiToken } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

export function useLogout(onDone?: () => void) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function logout() {
    setIsLoggingOut(true);
    const { error } = await authClient.signOut();
    setIsLoggingOut(false);
    if (error) {
      toast.danger("We couldn’t log you out. Please try again.");
      return;
    }
    // The next person on this device must not see this user's data.
    clearApiToken();
    queryClient.clear();
    onDone?.();
    router.push("/");
    router.refresh();
  }

  return { logout, isLoggingOut };
}
