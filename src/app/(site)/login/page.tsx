import type { Metadata } from "next";
import { AuthPage } from "@/components/auth/AuthPage";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <AuthPage
      page="login"
      searchParams={searchParams}
      renderForm={(props) => <LoginForm {...props} />}
    />
  );
}
