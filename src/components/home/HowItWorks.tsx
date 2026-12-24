import * as motion from "motion/react-client";
import type { ComponentType } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BuyArt } from "./step-art/BuyArt";
import { DownloadArt } from "./step-art/DownloadArt";
import { FindArt } from "./step-art/FindArt";

type Step = {
  title: string;
  description: string;
  Art: ComponentType;
  /** Title bar colour. */
  bar: string;
  /** Where the window sits, and how it leans, from tablet width up. */
  place: string;
};

const steps: Step[] = [
  {
    title: "Find it",
    description:
      "Search, filter by category, or describe what you need to the AI finder.",
    Art: FindArt,
    bar: "bg-coral",
    place: "md:-rotate-3",
  },
  {
    title: "Buy it",
    description:
      "Check the total, then pay online. Your purchases are saved to your account.",
    Art: BuyArt,
    bar: "bg-mint",
    place: "md:-ml-[1.5%] md:mt-14 lg:mt-20",
  },
  {
    title: "Download it",
    description:
      "Get your files right after payment, and come back to them from your dashboard.",
    Art: DownloadArt,
    bar: "bg-sunshine",
    place: "md:-ml-[1.5%] md:mt-5 md:rotate-3 lg:mt-7",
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
          {/* Three windows, each overlapping the one before. The ring is the
              page colour, so it cuts a gap where they meet. They fade in and
              rise from below, one after another. */}
          <ol className="grid gap-5 md:flex md:items-start md:gap-0">
            {steps.map(({ title, description, Art, bar, place }, index) => (
              <motion.li
                key={title}
                initial={{ opacity: 0, y: 120 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 1, delay: index * 0.2, ease: [0.4, 0, 0.2, 1] }}
                className={`relative overflow-hidden rounded-xl bg-surface ring-4 ring-background md:w-[34.333%] md:shrink-0 lg:ring-6 ${place}`}
              >
                <div
                  className={`flex h-11 items-center justify-between px-4 text-ink lg:h-12 lg:px-5 ${bar}`}
                >
                  <h3 className="font-bold tracking-[-0.015em] lg:text-lg">
                    {index + 1}. {title}
                  </h3>
                  <WindowShapes />
                </div>
                <div className="relative aspect-4/3 bg-default">
                  <Art />
                </div>
                <p className="px-4 pt-3.5 pb-4 text-pretty text-muted md:pr-8 md:text-sm lg:pr-12 lg:pb-5 lg:pl-5 lg:text-base">
                  {description}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

/** Window buttons, drawn with the logo's shapes. */
function WindowShapes() {
  return (
    <svg aria-hidden viewBox="0 0 46 12" className="h-3 shrink-0 fill-ink md:mr-3 lg:mr-5">
      <rect width="12" height="12" rx="2" />
      <path d="M17 12V0A12 12 0 0 1 29 12Z" />
      <circle cx="40" cy="6" r="6" />
    </svg>
  );
}
