"use client";

import { Button, Drawer, useOverlayState } from "@heroui/react";
import { SlidersHorizontal } from "lucide-react";
import type { ReactNode } from "react";

type FiltersDrawerProps = { filterCount: number; children: ReactNode };

/** Small screens only. Stays open so several filters can be set in a row. */
export function FiltersDrawer({ filterCount, children }: FiltersDrawerProps) {
  const drawer = useOverlayState();

  return (
    <Drawer state={drawer}>
      <Button variant="outline" className="h-10 md:h-10 lg:hidden">
        <SlidersHorizontal aria-hidden />
        Filters{filterCount > 0 && ` (${filterCount})`}
      </Button>
      <Drawer.Backdrop>
        <Drawer.Content placement="left">
          <Drawer.Dialog>
            <Drawer.CloseTrigger aria-label="Close filters" />
            <Drawer.Header>
              <Drawer.Heading>Filters</Drawer.Heading>
            </Drawer.Header>
            {/* The extra width leaves room for the selected filter's edges. */}
            <Drawer.Body className="-mx-3 px-3 py-6 text-foreground">
              {children}
            </Drawer.Body>
            <Drawer.Footer>
              <Button size="lg" fullWidth onPress={drawer.close}>
                Show results
              </Button>
            </Drawer.Footer>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </Drawer>
  );
}
