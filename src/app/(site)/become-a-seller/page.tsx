import { Skeleton } from "@heroui/react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { SellerApplicationSection } from "@/components/seller-application/SellerApplicationSection";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Become a Seller",
  description: "Open a store on PixelMart and keep 90% of every sale.",
};

const benefits = [
  {
    title: "Your own store",
    text: "A public page with your products, your story and your reviews.",
  },
  {
    title: "Nothing to ship",
    text: "Buyers download your files as soon as their payment is confirmed.",
  },
  {
    title: "See what sells",
    text: "Follow your sales, earnings and reviews from your dashboard.",
  },
];

const questions = [
  {
    question: "What does it cost?",
    answer:
      "Opening a store is free. PixelMart keeps 10% of each sale, and you keep 90%.",
  },
  {
    question: "What can I sell?",
    answer:
      "UI kits, templates, fonts, icons, 3D and audio that you made or have the right to sell.",
  },
  {
    question: "Are products checked?",
    answer:
      "Yes. We review each product before it appears. If one is rejected, you’ll see why and can change it.",
  },
  {
    question: "Do I keep the things I bought?",
    answer: "Yes. Your purchases stay with your account.",
  },
];

export default function BecomeSellerPage() {
  return (
    <Container className="grid gap-12 py-12 sm:py-16 lg:grid-cols-[1.1fr_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-16">
      <div>
        <SectionHeading
          as="h1"
          id="seller-heading"
          title="Sell your work on PixelMart"
          description="Apply once, add your products and keep 90% of every sale."
        />

        <div className="mt-8">
          <div className="flex items-end justify-between gap-4 font-semibold">
            <p>
              <span className="block text-4xl font-bold tracking-[-0.025em]">
                90%
              </span>{" "}
              You keep
            </p>
            <p className="text-end">
              <span className="block text-4xl font-bold tracking-[-0.025em]">
                10%
              </span>{" "}
              PixelMart keeps
            </p>
          </div>
          {/* Ten equal parts, so the split is always to scale. */}
          <div
            aria-hidden
            className="mt-3 grid grid-cols-10 gap-0.5 overflow-hidden rounded-xl"
          >
            {Array.from({ length: 10 }, (_, index) => (
              <div
                key={index}
                className={`aspect-square ${index < 9 ? "bg-accent" : "bg-sunshine"}`}
              />
            ))}
          </div>
        </div>

        <ul className="mt-10 space-y-6">
          {benefits.map(({ title, text }) => (
            <li key={title}>
              <h2 className="text-lg font-semibold">{title}</h2>
              <p className="mt-1 text-pretty text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </div>

      <section
        aria-labelledby="apply-heading"
        className="h-fit rounded-xl border border-border bg-surface p-6 sm:p-8 lg:row-span-2"
      >
        <h2
          id="apply-heading"
          className="mb-5 text-2xl font-bold tracking-[-0.02em]"
        >
          Your application
        </h2>
        <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
          <SellerApplicationSection />
        </Suspense>
      </section>

      <div>
        <h2 className="text-2xl font-bold tracking-[-0.02em]">Questions</h2>
        <dl className="mt-5 divide-y divide-border border-y border-border">
          {questions.map(({ question, answer }) => (
            <div key={question} className="py-4">
              <dt className="font-semibold">{question}</dt>
              <dd className="mt-1 text-pretty text-muted">{answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Container>
  );
}
