import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { AccountActions } from "./AccountActions";
import { CartLink } from "./CartLink";
import { MobileMenu } from "./MobileMenu";
import { NavList } from "./NavList";
import { NavSearch } from "./NavSearch";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <Container className="flex h-18 items-center gap-5">
        <Logo />

        <nav aria-label="Main" className="hidden self-stretch lg:block">
          <NavList look="bar" hasDashboard className="flex h-full" />
        </nav>

        <div className="ml-auto flex min-w-0 flex-1 items-center justify-end gap-1">
          <NavSearch />
          <CartLink />
          <div className="hidden items-center gap-2 lg:flex">
            <AccountActions />
          </div>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
