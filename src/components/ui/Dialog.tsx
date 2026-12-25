"use client";

import { Modal } from "@heroui/react";
import type { ReactNode } from "react";

type DialogProps = {
  title: string;
  onClose: () => void;
  children: ReactNode;
};

/** Open for as long as it is rendered. */
export function Dialog({ title, onClose, children }: DialogProps) {
  return (
    <Modal.Backdrop isOpen onOpenChange={(isOpen) => !isOpen && onClose()}>
      <Modal.Container scroll="inside">
        <Modal.Dialog className="nest-6">
          <Modal.CloseTrigger aria-label="Close" />
          <Modal.Header>
            <Modal.Heading className="pe-8 text-xl font-bold">
              {title}
            </Modal.Heading>
          </Modal.Header>
          {/* The padding keeps focus rings from being cut off. */}
          <Modal.Body className="-mx-1 px-1 pb-1 text-foreground">
            {children}
          </Modal.Body>
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  );
}
