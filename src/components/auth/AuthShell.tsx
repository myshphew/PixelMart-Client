import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { AuthBlocks } from "./AuthBlocks";

type AuthShellProps = {
  title: string;
  description: string;
  /** What the blocks say. */
  greeting: string;
  /** Link to the other auth page. */
  switchTo: { question: string; label: string; href: string };
  children: ReactNode;
};

/** The frame around the login and register forms. */
export function AuthShell({
  title,
  description,
  greeting,
  switchTo,
  children,
}: AuthShellProps) {
  return (
    <Container className="py-8">
      <div
        data-auth-card
        className="mx-auto grid max-w-5xl grid-cols-1 nest-6 overflow-hidden bg-surface shadow-surface sm:nest-10 lg:grid-cols-[1.15fr_1fr]"
      >
        <div className="p-6 sm:p-10">
          <h1 className="text-3xl font-bold tracking-title sm:text-4xl">
            {title}
          </h1>
          <p className="mt-1.5 text-pretty text-muted">{description}</p>
          <div className="mt-6">{children}</div>
          <p className="mt-6 text-muted">
            {switchTo.question}{" "}
            <Link
              href={switchTo.href}
              className="rounded-sm font-semibold text-foreground underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              {switchTo.label}
            </Link>
          </p>
        </div>
        {/* Above the form on phones and tablets, beside it on computers. */}
        <div className="flex flex-col justify-end overflow-hidden bg-accent max-lg:order-first">
          <AuthBlocks greeting={greeting} />
        </div>
      </div>
    </Container>
  );
}
