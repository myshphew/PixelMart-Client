import { cacheLife } from "next/cache";
import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { SocialLinks } from "@/components/ui/SocialLinks";
import type { NavItem } from "@/lib/navigation";
import { contact, footerNav, legalNav } from "@/lib/site";
import { FooterFamily } from "./FooterFamily";

const linkClass =
  "rounded-sm text-muted outline-offset-4 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-focus";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <Container>
        <div className="grid gap-10 pt-12 sm:grid-cols-2 sm:pt-16 lg:grid-cols-[2fr_1fr_1fr] lg:pt-20">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-pretty text-muted">
              A marketplace for digital products made by independent creators.
            </p>
            <div className="mt-5">
              <SocialLinks />
            </div>
          </div>

          <FooterColumn title="Quick links">
            <FooterLinks label="Quick links" items={footerNav} />
          </FooterColumn>

          <FooterColumn title="Get in touch">
            <address className="space-y-2.5 text-muted not-italic">
              <p>
                <a href={`mailto:${contact.email}`} className={linkClass}>
                  {contact.email}
                </a>
              </p>
              <p>{contact.location}</p>
            </address>
          </FooterColumn>
        </div>

        <div className="flex flex-col gap-3 pt-10 pb-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:pt-14 sm:pb-11">
          <p>
            © <CurrentYear /> PixelMart
          </p>
          <FooterLinks label="Legal" items={legalNav} isInline />
        </div>
      </Container>
      <FooterFamily />
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-4 text-lg font-bold">{title}</h2>
      {children}
    </div>
  );
}

type FooterLinksProps = { label: string; items: NavItem[]; isInline?: boolean };

function FooterLinks({ label, items, isInline = false }: FooterLinksProps) {
  return (
    <nav aria-label={label}>
      <ul className={isInline ? "flex flex-wrap gap-x-6 gap-y-2" : "space-y-2.5"}>
        {items.map(({ label, href }) => (
          <li key={href}>
            <Link href={href} className={linkClass}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Cached, because prerendered pages can't read the clock directly. */
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
