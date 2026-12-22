import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    title: "Apply",
    text: "Tell us about your store and show us your work. We read every application.",
  },
  {
    title: "Publish",
    text: "Add a product with its files, images and price. We review it before it appears in the shop.",
  },
  {
    title: "Earn",
    text: "Keep 90% of every sale. PixelMart’s 10% pays for running the marketplace.",
  },
];

export function ForCreators() {
  return (
    <section aria-labelledby="creators-heading" className="pb-16 sm:pb-24">
      <Container className="grid items-start gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <SectionHeading
          id="creators-heading"
          title="For creators"
          description="From your first application to your first sale."
        />
        <Reveal>
          <ol className="border-b border-border">
            {steps.map(({ title, text }, index) => (
              <li
                key={title}
                className="grid gap-x-8 gap-y-1.5 border-t border-border py-6 sm:grid-cols-[10rem_1fr]"
              >
                <h3 className="text-xl font-bold tracking-[-0.015em]">
                  {index + 1}. {title}
                </h3>
                <p className="max-w-prose text-pretty text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  );
}
