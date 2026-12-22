import { cacheLife } from "next/cache";
import Link from "next/link";
import type { ReactNode } from "react";
import { FaGithub, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import type { NavItem } from "@/lib/navigation";
import { contact, footerNav, legalNav, socialLinks } from "@/lib/site";

const social = [
  { label: "PixelMart on X", href: socialLinks.x, Icon: FaXTwitter },
  { label: "PixelMart on Instagram", href: socialLinks.instagram, Icon: FaInstagram },
  { label: "PixelMart on GitHub", href: socialLinks.github, Icon: FaGithub },
];

const linkClass =
  "rounded-sm text-muted outline-offset-4 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-focus";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <Container>
        <div className="grid gap-10 py-12 sm:grid-cols-2 sm:py-16 lg:grid-cols-[2fr_1fr_1fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-pretty text-muted">
              A marketplace for digital products made by independent creators.
            </p>
            <ul className="mt-5 -ml-2.5 flex gap-1">
              {social.map(({ label, href, Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={`grid size-10 place-items-center ${linkClass}`}
                  >
                    <Icon aria-hidden className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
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

        <div className="flex flex-col gap-3 border-t border-border py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> PixelMart
          </p>
          <FooterLinks label="Legal" items={legalNav} isInline />
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-4 font-semibold">{title}</h2>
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
