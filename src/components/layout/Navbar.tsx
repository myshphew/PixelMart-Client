import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { AccountActions } from "./AccountActions";
import { MobileMenu } from "./MobileMenu";
import { NavList } from "./NavList";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <Container className="flex h-18 items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <NavList className="flex items-center gap-8" />
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <AccountActions />
        </div>

        <MobileMenu />
      </Container>
    </header>
  );
}
