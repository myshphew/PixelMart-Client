"use client";

import { Button, Drawer, useOverlayState } from "@heroui/react";
import { Menu } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { mainNav } from "@/lib/navigation";
import { NavLink } from "./NavLink";

export function MobileMenu() {
  const menu = useOverlayState();

  return (
    <Drawer state={menu}>
      <Button
        isIconOnly
        variant="ghost"
        aria-label="Open menu"
        className="size-11 lg:hidden"
      >
        <Menu />
      </Button>
      <Drawer.Backdrop>
        <Drawer.Content placement="right">
          <Drawer.Dialog>
            <Drawer.CloseTrigger aria-label="Close menu" />
            <Drawer.Header>
              <Drawer.Heading>Menu</Drawer.Heading>
            </Drawer.Header>
            <Drawer.Body>
              <nav aria-label="Mobile" className="py-6">
                <ul className="flex flex-col gap-3">
                  {mainNav.map((item) => (
                    <li key={item.href}>
                      <NavLink item={item} onNavigate={menu.close} />
                    </li>
                  ))}
                </ul>
              </nav>
            </Drawer.Body>
            <Drawer.Footer className="flex-col">
              <ButtonLink
                href="/login"
                variant="outline"
                size="lg"
                fullWidth
                onClick={menu.close}
              >
                Login
              </ButtonLink>
              <ButtonLink
                href="/register"
                size="lg"
                fullWidth
                onClick={menu.close}
              >
                Register
              </ButtonLink>
            </Drawer.Footer>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </Drawer>
  );
}
