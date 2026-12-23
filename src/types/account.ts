import type { Role } from "@/lib/roles";

export type AccountStatus = "active" | "blocked";
export type ApplicationStatus = "pending" | "approved" | "rejected";

export type SellerApplication = {
  storeName: string;
  storeDescription: string;
  category: string;
  portfolioUrl: string | null;
  phone: string;
  status: ApplicationStatus;
  submittedAt: string;
  reviewedAt: string | null;
  rejectionReason: string | null;
};

/** A row of the admin's user table. */
export type UserRow = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: Role;
  status: AccountStatus;
  createdAt: string;
};

/** GET /users/:id (admin) */
export type UserDetails = Profile & {
  createdAt: string;
  /** Null for people who never applied to sell. */
  applicationStatus: ApplicationStatus | null;
  purchases: number;
  reviews: number;
  products: number;
};

/** A row of the admin's application table. */
export type ApplicationRow = {
  userId: string;
  name: string;
  email: string;
  role: Role;
  application: SellerApplication;
};

export type Page<T> = {
  items: T[];
  total: number;
  page: number;
  totalPages: number;
  limit: number;
};

export type Profile = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  phone: string | null;
  bio: string | null;
  /** Null for everyone but sellers. */
  storeName: string | null;
  role: Role;
  status: AccountStatus;
};

/** GET /stats/admin */
export type AdminStatsData = {
  users: number;
  buyers: number;
  sellers: number;
  products: number;
  pendingProducts: number;
  pendingApplications: number;
  /** In every status. */
  orders: number;
  /** Confirmed payments in cents, before sellers get their share. */
  revenue: number;
  /** Confirmed payments, last 12 months, oldest first. Revenue is cents. */
  monthlySales: { month: string; count: number; revenue: number }[];
  /** The last 12 months, oldest first. Months look like "2026-12". */
  registrations: { month: string; count: number }[];
  productsByCategory: { category: string; count: number }[];
};
