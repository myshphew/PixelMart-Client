import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = { title: "No access" };

export default function UnauthorizedPage() {
  return (
    <Container className="py-20 sm:py-28">
      <SectionHeading
        as="h1"
        id="unauthorized-heading"
        title="You don’t have access to this page"
        description="It belongs to a different type of account."
      />
      <ButtonLink href="/dashboard" size="lg" className="mt-8">
        Go to your dashboard
      </ButtonLink>
    </Container>
  );
}
