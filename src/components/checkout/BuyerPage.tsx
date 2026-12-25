import { Skeleton } from "@heroui/react";
import { Suspense, type ReactNode } from "react";
import { cardCornerClass } from "@/components/dashboard/styles";
import { Container } from "@/components/ui/Container";
import { requireRole } from "@/lib/require-role";

type BuyerPageProps = {
  title: string;
  /** This page's path, to come back to after logging in. */
  path: string;
  children: ReactNode;
};

/** A page of the shop that only buyers can use, such as the cart. */
export function BuyerPage({ title, path, children }: BuyerPageProps) {
  return (
    <Container className="py-10 sm:py-14">
      <h1 className="text-3xl font-bold tracking-title text-balance sm:text-4xl">
        {title}
      </h1>
      <div className="mt-8 sm:mt-10">
        <Suspense fallback={<Skeleton className={`h-80 ${cardCornerClass}`} />}>
          <BuyerGate path={path}>{children}</BuyerGate>
        </Suspense>
      </div>
    </Container>
  );
}

async function BuyerGate({
  path,
  children,
}: Pick<BuyerPageProps, "path" | "children">) {
  await requireRole("buyer", path);
  return children;
}
