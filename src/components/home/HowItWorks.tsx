import type { ComponentType } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BuyArt } from "./step-art/BuyArt";
import { DownloadArt } from "./step-art/DownloadArt";
import { FindArt } from "./step-art/FindArt";

type Step = {
  title: string;
  description: string;
  Art: ComponentType;
  /** Corner shape, taken from the logo's rounded outer edge. */
  shape: string;
};

const steps: Step[] = [
  {
    title: "Find it",
    description:
      "Search, filter by category, or describe what you need to the AI finder.",
    Art: FindArt,
    shape: "rounded-tl-[6rem]",
  },
  {
    title: "Buy it",
    description:
      "Check the total, then pay online. Your purchases are saved to your account.",
    Art: BuyArt,
    shape: "",
  },
  {
    title: "Download it",
    description:
      "Get your files right after payment, and come back to them from your dashboard.",
    Art: DownloadArt,
    shape: "rounded-br-[6rem]",
  },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="how-it-works-heading" className="pb-20 sm:pb-28 lg:pb-36">
      <Container>
        <SectionHeading
          id="how-it-works-heading"
          title="How it works"
          description="From idea to files on your computer in three steps."
        />
        <div className="mt-8 sm:mt-10">
          <Reveal>
            <ol className="grid gap-10 md:grid-cols-3 md:gap-2.5">
              {steps.map(({ title, description, Art, shape }, index) => (
                <li key={title}>
                  <div
                    className={`relative aspect-8/5 overflow-hidden rounded-xl bg-surface ${shape}`}
                  >
                    <Art />
                  </div>
                  <h3 className="mt-5 text-xl font-bold tracking-[-0.015em]">
                    {index + 1}. {title}
                  </h3>
                  <p className="mt-1.5 max-w-sm text-pretty text-muted">
                    {description}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
