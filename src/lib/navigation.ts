import {
  CircleUser,
  ClipboardList,
  CreditCard,
  Heart,
  LayoutDashboard,
  Package,
  PackagePlus,
  Receipt,
  ShoppingBag,
  Star,
  Store,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { Role } from "./roles";

export type NavItem = {
  label: string;
  href: string;
  /** Signed-in roles that don't need this link. */
  hiddenFor?: Role[];
};

type DashboardNavItem = NavItem & { Icon: LucideIcon };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Explore Products", href: "/products" },
  {
    label: "Become a Seller",
    href: "/become-a-seller",
    hiddenFor: ["seller", "admin"],
  },
];

/** Slugs must match the categories created by the server's seed script. */
export const categoryNav: NavItem[] = [
  { label: "UI kits", href: "/products?category=ui-kits" },
  { label: "Fonts", href: "/products?category=fonts" },
  { label: "Icons", href: "/products?category=icons" },
  { label: "Templates", href: "/products?category=templates" },
  { label: "3D", href: "/products?category=3d" },
  { label: "Audio", href: "/products?category=audio" },
];

/** Add each dashboard page here when it is built. */
export const dashboardNav: Record<Role, DashboardNavItem[]> = {
  buyer: [
    { label: "Overview", href: "/dashboard/buyer", Icon: LayoutDashboard },
    {
      label: "My Purchases",
      href: "/dashboard/buyer/purchases",
      Icon: ShoppingBag,
    },
    { label: "My Reviews", href: "/dashboard/buyer/reviews", Icon: Star },
    { label: "Wishlist", href: "/dashboard/buyer/wishlist", Icon: Heart },
    { label: "Profile", href: "/dashboard/buyer/profile", Icon: CircleUser },
  ],
  seller: [
    { label: "Overview", href: "/dashboard/seller", Icon: LayoutDashboard },
    {
      label: "Add Product",
      href: "/dashboard/seller/products/add",
      Icon: PackagePlus,
    },
    { label: "My Products", href: "/dashboard/seller/products", Icon: Package },
    { label: "Sales", href: "/dashboard/seller/sales", Icon: Receipt },
    { label: "Earnings", href: "/dashboard/seller/earnings", Icon: Wallet },
    { label: "Reviews", href: "/dashboard/seller/reviews", Icon: Star },
    {
      label: "My Purchases",
      href: "/dashboard/seller/purchases",
      Icon: ShoppingBag,
    },
    { label: "Profile", href: "/dashboard/seller/profile", Icon: CircleUser },
  ],
  admin: [
    { label: "Overview", href: "/dashboard/admin", Icon: LayoutDashboard },
    { label: "Users", href: "/dashboard/admin/users", Icon: Users },
    {
      label: "Seller Applications",
      href: "/dashboard/admin/sellers",
      Icon: Store,
    },
    { label: "Products", href: "/dashboard/admin/products", Icon: Package },
    { label: "Orders", href: "/dashboard/admin/orders", Icon: ClipboardList },
    { label: "Payments", href: "/dashboard/admin/payments", Icon: CreditCard },
    { label: "Reviews", href: "/dashboard/admin/reviews", Icon: Star },
    { label: "Profile", href: "/dashboard/admin/profile", Icon: CircleUser },
  ],
};
