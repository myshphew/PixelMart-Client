import { Skeleton } from "@heroui/react";
import { redirect } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { isGoogleReady } from "@/lib/auth";
import { DEFAULT_PATH, getSafeRedirect } from "@/lib/safe-redirect";
import { getSession } from "@/lib/session";
import { AuthShell } from "./AuthShell";

const pages = {
  login: {
    shell: {
      title: "Welcome back",
      description: "Log in to buy, download and sell on PixelMart.",
      greeting: "Hi again!",
    },
    skeletonHeight: "h-84",
    switchTo: { question: "New to PixelMart?", label: "Create an account" },
    otherPath: "/register",
  },
  register: {
    shell: {
      title: "Create your account",
      description: "One account to buy, download and sell.",
      greeting: "Welcome!",
    },
    skeletonHeight: "h-121 sm:h-114",
    switchTo: { question: "Already have an account?", label: "Log in" },
    otherPath: "/login",
  },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

type AuthPageProps = {
  page: keyof typeof pages;
  searchParams: SearchParams;
  renderForm: (props: {
    redirectTo: string;
    hasGoogle: boolean;
    errorCode?: string;
  }) => ReactNode;
};

/** Sends signed-in visitors away, and remembers where guests were going. */
export function AuthPage(props: AuthPageProps) {
  const { shell, skeletonHeight, switchTo, otherPath } = pages[props.page];

  return (
    <Suspense
      fallback={
        <AuthShell {...shell} switchTo={{ ...switchTo, href: otherPath }}>
          <Skeleton className={`rounded-xl ${skeletonHeight}`} />
        </AuthShell>
      }
    >
      <AuthContent {...props} />
    </Suspense>
  );
}

async function AuthContent({ page, searchParams, renderForm }: AuthPageProps) {
  const { redirect: target, error } = await searchParams;
  const redirectTo = getSafeRedirect(target);
  if (await getSession()) redirect(redirectTo);

  const { shell, switchTo, otherPath } = pages[page];
  const query =
    redirectTo === DEFAULT_PATH
      ? ""
      : `?redirect=${encodeURIComponent(redirectTo)}`;

  return (
    <AuthShell {...shell} switchTo={{ ...switchTo, href: otherPath + query }}>
      {renderForm({
        redirectTo,
        hasGoogle: isGoogleReady,
        errorCode: typeof error === "string" ? error : undefined,
      })}
    </AuthShell>
  );
}
