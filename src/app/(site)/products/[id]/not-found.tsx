import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";

export default function ProductNotFound() {
  return (
    <Container className="py-16 sm:py-24">
      <EmptyState
        title="We couldn’t find that product."
        description="It may have been removed, or the link may be wrong."
        action={<ButtonLink href="/products">Explore products</ButtonLink>}
      />
    </Container>
  );
}
