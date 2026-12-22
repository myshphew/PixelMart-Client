import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";

export default function SellerNotFound() {
  return (
    <Container className="py-16 sm:py-24">
      <EmptyState
        title="We couldn’t find that seller."
        description="They may have left PixelMart, or the link may be wrong."
        action={<ButtonLink href="/products">Explore products</ButtonLink>}
      />
    </Container>
  );
}
