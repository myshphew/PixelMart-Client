"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Button, toast } from "@heroui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { FormField } from "@/components/ui/FormField";
import { authClient } from "@/lib/auth-client";
import { EMAIL_TAKEN, getAuthErrorMessage } from "@/lib/auth-errors";
import { registerSchema, type RegisterValues } from "@/lib/auth-schemas";
import { FormMessage } from "./FormMessage";
import { GoogleLogin } from "./GoogleLogin";
import { PasswordChecklist } from "./PasswordChecklist";
import { PasswordField } from "./PasswordField";

type RegisterFormProps = { redirectTo: string; hasGoogle: boolean };

export function RegisterForm({ redirectTo, hasGoogle }: RegisterFormProps) {
  const router = useRouter();
  const [message, setMessage] = useState<string>();
  const { control, handleSubmit, setError, formState } =
    useForm<RegisterValues>({
      resolver: zodResolver(registerSchema),
      defaultValues: { name: "", email: "", password: "" },
    });
  const password = useWatch({ control, name: "password" });

  async function onSubmit(values: RegisterValues) {
    setMessage(undefined);
    const { error } = await authClient.signUp.email(values);
    if (error?.code === EMAIL_TAKEN) {
      setError(
        "email",
        { message: getAuthErrorMessage(error) },
        { shouldFocus: true },
      );
      return;
    }
    if (error) {
      setMessage(getAuthErrorMessage(error));
      return;
    }
    toast.success("Your account is ready", {
      description: `Welcome to PixelMart, ${values.name}.`,
    });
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
          name="name"
          label="Name"
          autoComplete="name"
        />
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
          autoComplete="new-password"
        >
          <PasswordChecklist password={password} />
        </PasswordField>
        <Button
          type="submit"
          size="lg"
          fullWidth
          isPending={formState.isSubmitting}
          className="mt-1 h-12 md:h-12"
        >
          {formState.isSubmitting ? "Creating account…" : "Create account"}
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
