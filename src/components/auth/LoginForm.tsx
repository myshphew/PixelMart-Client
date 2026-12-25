"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@heroui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FormField } from "@/components/ui/FormField";
import { authClient } from "@/lib/auth-client";
import { getAuthErrorMessage } from "@/lib/auth-errors";
import { loginSchema, type LoginValues } from "@/lib/auth-schemas";
import { FormMessage } from "./FormMessage";
import { GoogleLogin } from "./GoogleLogin";
import { PasswordField } from "./PasswordField";

type LoginFormProps = {
  redirectTo: string;
  hasGoogle: boolean;
  /** Set when Google sends someone back with a problem. */
  errorCode?: string;
};

export function LoginForm({ redirectTo, hasGoogle, errorCode }: LoginFormProps) {
  const router = useRouter();
  const [message, setMessage] = useState(
    errorCode && getAuthErrorMessage({ code: errorCode }),
  );
  const { control, handleSubmit, formState } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(values: LoginValues) {
    setMessage(undefined);
    const { error } = await authClient.signIn.email(values);
    if (error) {
      setMessage(getAuthErrorMessage(error));
      return;
    }
    router.replace(redirectTo);
    router.refresh();
  }

  return (
    <>
      {/* POST keeps passwords out of the URL if this is sent before React loads. */}
      <form
        method="post"
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4"
      >
        <FormMessage message={message} />
        <FormField
          control={control}
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
        />
        <PasswordField
          control={control}
          name="password"
          autoComplete="current-password"
        />
        <Button
          type="submit"
          size="lg"
          fullWidth
          isPending={formState.isSubmitting}
          className="mt-1 h-12 md:h-12"
        >
          {formState.isSubmitting ? "Logging in…" : "Log in"}
        </Button>
      </form>
      {hasGoogle && (
        <GoogleLogin
          redirectTo={redirectTo}
          onError={(error) => setMessage(getAuthErrorMessage(error))}
        />
      )}
    </>
  );
}
