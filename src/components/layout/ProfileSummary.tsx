import { Avatar } from "@/components/ui/Avatar";
import { roleLabels, type Role } from "@/lib/roles";

type ProfileSummaryProps = {
  user: { name: string; image?: string | null; role?: string | null };
};

/** The signed-in person's picture, first name and role. */
export function ProfileSummary({ user }: ProfileSummaryProps) {
  const [firstName] = user.name.trim().split(/\s+/);

  return (
    <>
      <Avatar name={user.name} photo={user.image} />
      <span className="min-w-0 text-left text-sm leading-tight">
        <span className="block truncate font-semibold">{firstName}</span>
        <span className="block text-muted">{roleLabels[user.role as Role]}</span>
      </span>
    </>
  );
}
