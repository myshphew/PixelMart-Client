import type { Metadata } from "next";
import { AuthPage } from "@/components/auth/AuthPage";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = { title: "Create account" };

export default function RegisterPage({ searchParams }: PageProps<"/register">) {
  return (
    <AuthPage
      page="register"
      searchParams={searchParams}
      renderForm={({ redirectTo, hasGoogle }) => (
        <RegisterForm redirectTo={redirectTo} hasGoogle={hasGoogle} />
      )}
    />
  );
}
