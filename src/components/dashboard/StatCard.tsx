import Link from "next/link";

type StatCardProps = { label: string; value: number; href: string };

export function StatCard({ label, value, href }: StatCardProps) {
  return (
    <Link
      href={href}
      className="block rounded-xl border border-border bg-surface p-5 transition-colors hover:border-foreground/40 focus-visible:outline-2 focus-visible:outline-focus"
    >
      <span className="text-sm text-muted">{label}</span>
      <span className="mt-2 block text-3xl font-bold">
        {value.toLocaleString("en-US")}
      </span>
    </Link>
  );
}
