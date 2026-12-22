"use client";

import { Button } from "@heroui/react";
import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { authClient } from "@/lib/auth-client";

type GoogleButtonProps = {
  redirectTo: string;
  onError: (error: { code?: string; status?: number }) => void;
};

export function GoogleButton({ redirectTo, onError }: GoogleButtonProps) {
  const [isPending, setIsPending] = useState(false);

  async function handlePress() {
    setIsPending(true);
    // On success the browser leaves for Google, so the button stays pending.
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: redirectTo,
      errorCallbackURL: `/login?redirect=${encodeURIComponent(redirectTo)}`,
    });
    if (error) {
      setIsPending(false);
      onError(error);
    }
  }

  return (
    <Button
      variant="outline"
      size="lg"
      fullWidth
      isPending={isPending}
      onPress={handlePress}
      className="h-12 md:h-12"
    >
      <FcGoogle aria-hidden className="size-5" />
      Continue with Google
    </Button>
  );
}
