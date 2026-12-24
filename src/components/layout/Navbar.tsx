import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { AccountActions } from "./AccountActions";
import { CartLink } from "./CartLink";
import { MobileMenu } from "./MobileMenu";
import { NavList } from "./NavList";
import { NavSearch } from "./NavSearch";

/** On a phone, the open search takes the whole bar. */
const hiddenBySearch = "max-sm:group-has-[[data-search=open]]/navbar:hidden";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <Container className="group/navbar flex h-18 items-center gap-1">
        <div className={`flex ${hiddenBySearch}`}>
          <Logo size="sm" />
        </div>

        <nav aria-label="Main" className="mx-4 hidden self-stretch lg:block">
          <NavList look="bar" className="flex h-full" />
        </nav>

        <NavSearch />
        <div className={`flex items-center gap-1 lg:gap-2.5 ${hiddenBySearch}`}>
          <CartLink />
          <div className="hidden min-w-0 items-center gap-2 lg:flex">
            <AccountActions />
          </div>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
