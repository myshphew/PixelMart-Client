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
