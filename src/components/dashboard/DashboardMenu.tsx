"use client";

import { Button, Drawer, useOverlayState } from "@heroui/react";
import { Menu } from "lucide-react";
import { roleLabels, type Role } from "@/lib/roles";
import { DashboardFooter } from "./DashboardFooter";
import { DashboardNav } from "./DashboardNav";

/** The sidebar as a drawer, for small screens. */
export function DashboardMenu({ role }: { role: Role }) {
  const menu = useOverlayState();

  return (
    <Drawer state={menu}>
      <Button
        isIconOnly
        variant="ghost"
        aria-label="Open dashboard menu"
        className="size-11 lg:hidden"
      >
        <Menu />
      </Button>
      <Drawer.Backdrop>
        <Drawer.Content placement="right">
          <Drawer.Dialog>
            <Drawer.CloseTrigger aria-label="Close menu" />
            <Drawer.Header>
              <Drawer.Heading className="px-3">
                {roleLabels[role]} dashboard
              </Drawer.Heading>
            </Drawer.Header>
            <Drawer.Body className="py-4">
              <DashboardNav role={role} onNavigate={menu.close} />
            </Drawer.Body>
            <Drawer.Footer>
              <DashboardFooter role={role} onNavigate={menu.close} />
            </Drawer.Footer>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </Drawer>
  );
}
