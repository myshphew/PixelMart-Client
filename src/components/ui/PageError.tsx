"use client";

import { Button } from "@heroui/react";
import { ButtonLink } from "./ButtonLink";
import { EmptyState } from "./EmptyState";

type PageErrorProps = {
  retry: () => void;
  /** Somewhere that probably still works. */
  home: { href: string; label: string };
};

/** For error.tsx files. Never shows what went wrong technically. */
export function PageError({ retry, home }: PageErrorProps) {
  return (
    <div role="alert">
      <EmptyState
        title="We couldn’t load this page."
        description="This is usually temporary. Please try again."
        action={
          <div className="flex flex-wrap justify-center gap-3">
            <Button onPress={retry}>Try again</Button>
            <ButtonLink href={home.href} variant="outline">
              {home.label}
            </ButtonLink>
          </div>
        }
      />
    </div>
  );
}
