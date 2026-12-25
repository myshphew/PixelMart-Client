"use client";

import { Button, Drawer, useOverlayState } from "@heroui/react";
import { Menu } from "lucide-react";
import { AccountActions } from "./AccountActions";
import { NavList } from "./NavList";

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
        <Menu className="size-5" />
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
                <NavList
                  className="flex flex-col gap-1"
                  look="menu"
                  onNavigate={menu.close}
                />
              </nav>
            </Drawer.Body>
            <Drawer.Footer className="flex-col">
              <AccountActions isStacked onNavigate={menu.close} />
            </Drawer.Footer>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </Drawer>
  );
}
