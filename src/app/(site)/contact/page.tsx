import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Stamp } from "@/components/contact/Stamp";
import { Container } from "@/components/ui/Container";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with PixelMart.",
};

const linkClass =
  "rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

export default function ContactPage() {
  return (
    <Container className="py-10 sm:py-14">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-4xl leading-[1.08] font-extrabold tracking-display text-balance lg:text-5xl">
          Send us a postcard
        </h1>
        <p className="mt-3 mb-6 text-lg text-pretty text-muted sm:mb-8">
          Questions about a purchase, your store or PixelMart? Write to us.
        </p>
        <ContactForm>
          <div className="flex items-start justify-between gap-4">
            <h2 className="text-2xl font-extrabold tracking-title sm:text-3xl">
              To: PixelMart
            </h2>
            <Stamp className="h-16 shrink-0 min-[360px]:h-24 sm:h-28" />
          </div>
          <dl className="mt-2 mb-2 lg:mt-4">
            <AddressLine label="Email">
              <a href={`mailto:${contact.email}`} className={linkClass}>
                {contact.email}
              </a>
            </AddressLine>
            <AddressLine label="Phone">
              <a
                href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}
                className={linkClass}
              >
                {contact.phone}
              </a>
            </AddressLine>
            <AddressLine label="Address">{contact.location}</AddressLine>
          </dl>
          <SocialLinks />
        </ContactForm>
      </div>
    </Container>
  );
}

type AddressLineProps = { label: string; children: ReactNode };

/** One ruled line of the postcard's address. */
function AddressLine({ label, children }: AddressLineProps) {
  return (
    <div className="border-b border-border py-3">
      <dt className="sr-only">{label}</dt>
      <dd className="font-semibold wrap-anywhere">{children}</dd>
    </div>
  );
}
