import { Skeleton } from "@heroui/react";
import { ChartColumn, Download, Store } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { SaleSplit } from "@/components/seller-application/SaleSplit";
import { SellerApplicationSection } from "@/components/seller-application/SellerApplicationSection";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Become a Seller",
  description: "Open a store on PixelMart and keep 90% of every sale.",
};

const benefits = [
  {
    title: "Your own store",
    text: "A public page with your products, your story and your reviews.",
    Icon: Store,
    color: "text-accent",
  },
  {
    title: "Nothing to ship",
    text: "Buyers download your files as soon as their payment is confirmed.",
    Icon: Download,
    color: "text-mint",
  },
  {
    title: "See what sells",
    text: "Follow your sales, earnings and reviews from your dashboard.",
    Icon: ChartColumn,
    color: "text-coral",
  },
];

const steps = [
  {
    title: "Send your application",
    text: "We read every one and show the result on this page.",
    color: "bg-coral",
  },
  {
    title: "Add your products",
    text: "Upload your files, preview images and a price.",
    color: "bg-mint",
  },
  {
    title: "Start selling",
    text: "Each product goes in the shop once we approve it.",
    color: "bg-sunshine",
  },
];

const questions = [
  {
    question: "What does it cost?",
    answer:
      "Opening a store is free. We only take our 10% when something sells.",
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
    <Container className="grid gap-12 py-10 sm:py-14 lg:grid-cols-[1.1fr_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-16">
      <div>
        <div className="nest-7 bg-accent p-7 text-white sm:nest-10 sm:p-10">
          <h1 className="text-4xl leading-[1.08] font-extrabold tracking-display text-balance lg:text-5xl">
            Sell your work on PixelMart
          </h1>
          <p className="mt-4 mb-8 text-lg text-pretty sm:mb-10">
            Apply once, add your products and keep 90% of every sale.
          </p>
          <SaleSplit />
        </div>

        <ul className="mt-10 grid gap-x-6 gap-y-7 sm:grid-cols-3">
          {benefits.map(({ title, text, Icon, color }) => (
            <li key={title}>
              <Icon
                aria-hidden
                className={`size-7 ${color}`}
                strokeWidth={1.75}
              />
              <h2 className="mt-3 text-lg font-semibold">{title}</h2>
              <p className="mt-1 text-pretty text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </div>

      <section
        aria-labelledby="apply-heading"
        className="h-fit nest-6 border border-border bg-surface p-6 sm:nest-8 sm:p-8 lg:row-span-2"
      >
        <h2
          id="apply-heading"
          className="mb-5 text-2xl font-bold tracking-heading"
        >
          Your application
        </h2>
        <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
          <SellerApplicationSection />
        </Suspense>
      </section>

      <div>
        <h2 className="text-2xl font-bold tracking-heading">
          What happens next
        </h2>
        <ol className="mt-5">
          {steps.map(({ title, text, color }, index) => (
            <li key={title} className="group relative flex gap-4 pb-7 last:pb-0">
              {/* Joins this step to the next. */}
              <span
                aria-hidden
                className="absolute top-10 bottom-0 left-5 w-px bg-border group-last:hidden"
              />
              <span
                className={`grid size-10 shrink-0 place-items-center rounded-xl font-bold text-ink ${color}`}
              >
                {index + 1}
              </span>
              <div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-pretty text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>

        <h2 className="mt-12 text-2xl font-bold tracking-heading">Questions</h2>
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
