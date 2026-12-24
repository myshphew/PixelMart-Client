import {
  Download,
  LayoutDashboard,
  ListChecks,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Reason = { title: string; description: string; Icon: LucideIcon; color: string };

const reasons: Reason[] = [
  {
    title: "Secure purchases",
    description:
      "Payments go through a dedicated payment provider. We never see or store your card details.",
    Icon: ShieldCheck,
    color: "text-mint",
  },
  {
    title: "Instant downloads",
    description:
      "Your files unlock as soon as the payment is confirmed. No waiting for an email.",
    Icon: Download,
    color: "text-accent",
  },
  {
    title: "Clear product information",
    description:
      "See the file type, file size, last update and reviews before you decide.",
    Icon: ListChecks,
    color: "text-sky",
  },
  {
    title: "Tools for creators",
    description:
      "Sellers manage products, sales and earnings in one dashboard, and keep 90% of every sale.",
    Icon: LayoutDashboard,
    color: "text-coral",
  },
];

export function WhyPixelMart() {
  return (
    <section aria-labelledby="why-heading" className="pb-20 sm:pb-28 lg:pb-36">
      <Container className="grid items-start gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <SectionHeading
          id="why-heading"
          title="Why choose PixelMart"
          description="Good for the people who buy, and the people who make."
        />
        <Reveal>
          <ul className="grid gap-x-12 sm:grid-cols-2">
            {reasons.map(({ title, description, Icon, color }) => (
              <li key={title} className="border-t border-border py-7">
                <Icon aria-hidden className={`size-7 ${color}`} strokeWidth={1.75} />
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-1.5 text-pretty text-muted">{description}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
