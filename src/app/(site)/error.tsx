"use client";

import { Container } from "@/components/ui/Container";
import { PageError } from "@/components/ui/PageError";

export default function SiteError({ retry }: { retry: () => void }) {
  return (
    <Container className="py-16 sm:py-24">
      <PageError retry={retry} home={{ href: "/", label: "Go home" }} />
    </Container>
  );
}
