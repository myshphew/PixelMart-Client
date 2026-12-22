import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { ModulePattern } from "@/components/ui/ModulePattern";

type AuthShellProps = {
  title: string;
  description: string;
  /** Link to the other auth page. */
  switchTo: { question: string; label: string; href: string };
  children: ReactNode;
};

/** The frame around the login and register forms. */
export function AuthShell({
  title,
  description,
  switchTo,
  children,
}: AuthShellProps) {
  return (
    <Container className="py-8 sm:py-14">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-xl bg-surface shadow-surface lg:grid-cols-[1.15fr_1fr]">
        <div className="p-6 sm:p-10 lg:p-12">
          <h1 className="text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2 text-pretty text-muted">{description}</p>
          <div className="mt-8">{children}</div>
          <p className="mt-8 text-muted">
            {switchTo.question}{" "}
            <Link
              href={switchTo.href}
              className="rounded-sm font-semibold text-foreground underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              {switchTo.label}
            </Link>
          </p>
        </div>
        <div className="hidden bg-accent lg:block">
          <ModulePattern className="size-full" />
        </div>
      </div>
    </Container>
  );
}
