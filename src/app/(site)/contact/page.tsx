import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with PixelMart.",
};

const linkClass =
  "rounded-sm underline decoration-border underline-offset-4 transition-colors hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

export default function ContactPage() {
  return (
    <Container className="grid gap-12 py-12 sm:py-16 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
      <div>
        <SectionHeading
          as="h1"
          id="contact-heading"
          title="Get in touch"
          description="Questions about a purchase, your store or PixelMart? Write to us."
        />
        <dl className="mt-8 divide-y divide-border border-y border-border">
          <Detail label="Email">
            <a href={`mailto:${contact.email}`} className={linkClass}>
              {contact.email}
            </a>
          </Detail>
          <Detail label="Phone">
            <a
              href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}
              className={linkClass}
            >
              {contact.phone}
            </a>
          </Detail>
          <Detail label="Address">{contact.location}</Detail>
          <Detail label="Social">
            <SocialLinks />
          </Detail>
        </dl>
      </div>

      <section
        aria-labelledby="message-heading"
        className="h-fit rounded-xl border border-border bg-surface p-6 sm:p-8"
      >
        <h2
          id="message-heading"
          className="mb-5 text-2xl font-bold tracking-[-0.02em]"
        >
          Write a message
        </h2>
        <ContactForm />
      </section>
    </Container>
  );
}

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[6rem_1fr] items-center gap-4 py-4">
      <dt className="text-muted">{label}</dt>
      <dd className="min-w-0 font-semibold wrap-anywhere">{children}</dd>
    </div>
  );
}
