import type { NavItem } from "./navigation";

/** Sample details that reach nobody. Replace them before real customers use the site. */
export const contact = {
  email: "hello@pixelmart.example",
  phone: "+1 (202) 555-0100",
  location: "123 Market Street, Washington, DC 20001",
};

/** Each site's home page, as PixelMart has no profiles of its own yet. */
export const socialLinks = {
  x: "https://x.com",
  instagram: "https://www.instagram.com",
  github: "https://github.com",
};

export const footerNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Explore Products", href: "/products" },
  { label: "Become a Seller", href: "/become-a-seller" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const legalNav: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
];
