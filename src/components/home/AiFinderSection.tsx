import { AiFinder } from "@/components/ai/AiFinder";
import { Container } from "@/components/ui/Container";

export function AiFinderSection() {
  return (
    <section aria-labelledby="ai-finder-heading" className="pb-16 sm:pb-24">
      <Container>
        <AiFinder />
      </Container>
    </section>
  );
}
