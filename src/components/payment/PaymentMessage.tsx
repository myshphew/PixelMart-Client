import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

type PaymentMessageProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  /** Buttons and links. */
  children: ReactNode;
};

/** What a buyer sees after leaving the payment page without paying. */
export function PaymentMessage({
  icon: Icon,
  title,
  description,
  children,
}: PaymentMessageProps) {
  return (
    <Container className="py-16 sm:py-24">
      <div className="max-w-xl">
        <span className="grid size-14 place-items-center rounded-xl bg-default">
          <Icon aria-hidden className="size-7" />
        </span>
        <h1 className="mt-6 text-3xl font-bold tracking-title text-balance sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-lg text-pretty text-muted">{description}</p>
        <div className="mt-8 flex flex-wrap gap-3">{children}</div>
      </div>
    </Container>
  );
}
