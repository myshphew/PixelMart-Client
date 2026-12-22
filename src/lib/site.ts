import type { NavItem } from "./navigation";

/** TODO: placeholder contact details. Replace before launch. */
export const contact = {
  email: "hello@pixelmart.example",
  phone: "+1 (202) 555-0100",
  location: "Your address here",
};

/** TODO: link these to PixelMart's own profiles. */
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
