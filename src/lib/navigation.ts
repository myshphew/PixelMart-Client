import type { Role } from "./roles";

export type NavItem = {
  label: string;
  href: string;
  /** Signed-in roles that don't need this link. */
  hiddenFor?: Role[];
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Explore Products", href: "/products" },
  {
    label: "Become a Seller",
    href: "/become-a-seller",
    hiddenFor: ["seller", "admin"],
  },
];

/** Add each dashboard page here when it is built. */
export const dashboardNav: Record<Role, NavItem[]> = {
  buyer: [
    { label: "Overview", href: "/dashboard/buyer" },
    { label: "My Purchases", href: "/dashboard/buyer/purchases" },
    { label: "My Reviews", href: "/dashboard/buyer/reviews" },
    { label: "Wishlist", href: "/dashboard/buyer/wishlist" },
    { label: "Profile", href: "/dashboard/buyer/profile" },
  ],
  seller: [
    { label: "Overview", href: "/dashboard/seller" },
    { label: "Add Product", href: "/dashboard/seller/products/add" },
    { label: "My Products", href: "/dashboard/seller/products" },
    { label: "Sales", href: "/dashboard/seller/sales" },
    { label: "Earnings", href: "/dashboard/seller/earnings" },
    { label: "Reviews", href: "/dashboard/seller/reviews" },
    { label: "My Purchases", href: "/dashboard/seller/purchases" },
    { label: "Profile", href: "/dashboard/seller/profile" },
  ],
  admin: [
    { label: "Overview", href: "/dashboard/admin" },
    { label: "Users", href: "/dashboard/admin/users" },
    { label: "Seller Applications", href: "/dashboard/admin/sellers" },
    { label: "Products", href: "/dashboard/admin/products" },
    { label: "Orders", href: "/dashboard/admin/orders" },
    { label: "Payments", href: "/dashboard/admin/payments" },
    { label: "Payouts", href: "/dashboard/admin/payouts" },
    { label: "Reviews", href: "/dashboard/admin/reviews" },
    { label: "Profile", href: "/dashboard/admin/profile" },
  ],
};
