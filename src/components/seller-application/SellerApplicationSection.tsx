import { ButtonLink } from "@/components/ui/ButtonLink";
import { getCategories } from "@/lib/categories";
import { getSession } from "@/lib/session";
import { SellerApplicationPanel } from "./SellerApplicationPanel";

/** Shows each visitor their next step. Use inside Suspense. */
export async function SellerApplicationSection() {
  const session = await getSession();

  if (!session) {
    return (
      <div className="space-y-5">
        <p className="text-pretty text-muted">
          You need an account to apply. It’s free, and you can use it to buy too.
        </p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/login?redirect=/become-a-seller">
            Log in to apply
          </ButtonLink>
          <ButtonLink
            href="/register?redirect=/become-a-seller"
            variant="outline"
          >
            Create an account
          </ButtonLink>
        </div>
      </div>
    );
  }

  if (session.user.role !== "buyer") {
    return (
      <div className="space-y-5">
        <p className="text-muted">
          {session.user.role === "seller"
            ? "Your store is already open."
            : "Admins can’t open a store with this account."}
        </p>
        <ButtonLink href="/dashboard">Go to your dashboard</ButtonLink>
      </div>
    );
  }

  return <SellerApplicationPanel categories={await getCategories()} />;
}
