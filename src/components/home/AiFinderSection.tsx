import { AiFinder } from "@/components/ai/AiFinder";
import { Container } from "@/components/ui/Container";

export function AiFinderSection() {
  return (
    <section aria-labelledby="ai-finder-heading" className="pb-20 sm:pb-28 lg:pb-36">
      <Container>
        <AiFinder hasCharacter />
      </Container>
    </section>
  );
}
