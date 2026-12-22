export type NavItem = { label: string; href: string };

/** Links a signed-out visitor sees. Role-specific items come with auth. */
export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Explore Products", href: "/products" },
  { label: "Become a Seller", href: "/become-a-seller" },
];
