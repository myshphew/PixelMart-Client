"use client";

import { Button } from "@heroui/react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";

export default function ProductsError({ retry }: { retry: () => void }) {
  return (
    <Container className="py-16 sm:py-24">
      <EmptyState
        title="We couldn’t load the products."
        description="This is usually temporary. Please try again."
        action={
          <div className="flex flex-wrap justify-center gap-3">
            <Button onPress={retry}>Try again</Button>
            <ButtonLink href="/" variant="outline">
              Go home
            </ButtonLink>
          </div>
        }
      />
    </Container>
  );
}
