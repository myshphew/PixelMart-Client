"use client";

import { Button, Modal, useOverlayState } from "@heroui/react";
import type { MouseEvent } from "react";
import { AiFinder } from "./AiFinder";

/** The AI finder behind a button, for pages where it isn't the main content. */
export function AiFinderModal() {
  const modal = useOverlayState();

  // Some links in the results lead to the page we're already on.
  function closeOnLink(event: MouseEvent) {
    if ((event.target as Element).closest("a")) modal.close();
  }

  return (
    <Modal state={modal}>
      <Button variant="outline" className="h-11 md:h-11">
        Try the AI finder
      </Button>
      <Modal.Backdrop>
        <Modal.Container size="cover" scroll="inside">
          <Modal.Dialog
            aria-labelledby="ai-finder-heading"
            className="h-auto min-h-0 max-w-5xl rounded-[3rem] bg-background p-0"
          >
            <Modal.CloseTrigger
              aria-label="Close AI finder"
              className="z-10"
            />
            <Modal.Body
              onClick={closeOnLink}
              className="m-0 p-0 text-foreground"
            >
              <AiFinder resultsClassName="px-4 pb-4 sm:px-6 sm:pb-6" />
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
