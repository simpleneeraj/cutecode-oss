"use client";

import { Button } from "@cutecode/ui/components/button";
import { Dialog, DialogHeader, DialogPanel, DialogPopup, DialogTitle } from "@cutecode/ui/components/dialog";
import { Drawer, DrawerHeader, DrawerPanel, DrawerPopup, DrawerTitle } from "@cutecode/ui/components/drawer";
import { FullScreenIcon } from "@solar-icons/react/linear/full-screen";
import { Fragment, useState } from "react";

import { useIsPhone } from "@/components/customizer/use-is-phone";

import { type ExampleId, FullScreenView } from "./example-id";
import { ExamplePreview } from "./previews";
import { calendarDocsStyles } from "./style";

type FullScreenButtonProps = {
  id: ExampleId;
  variant?: string;
};

type FullScreenOverlaysProps = {
  id: ExampleId;
  variant?: string;
  view: FullScreenView;
  onOpenChange: (isOpen: boolean) => void;
};

const fullScreenCopy = { title: "Full screen preview" };

const styles = calendarDocsStyles();

function FullScreenOverlays({ id, variant, view, onOpenChange }: FullScreenOverlaysProps) {
  return (
    <Fragment>
      <Dialog onOpenChange={onOpenChange} open={view === FullScreenView.Dialog}>
        <DialogPopup className={styles.dialogPopup()}>
          <DialogHeader>
            <DialogTitle>{fullScreenCopy.title}</DialogTitle>
          </DialogHeader>
          <DialogPanel className={styles.overlayPanel()}>
            <div className={styles.overlayStage()}>
              <ExamplePreview id={id} variant={variant} />
            </div>
          </DialogPanel>
        </DialogPopup>
      </Dialog>
      <Drawer onOpenChange={onOpenChange} open={view === FullScreenView.Drawer}>
        <DrawerPopup className={styles.drawerPopup()}>
          <DrawerHeader>
            <DrawerTitle>{fullScreenCopy.title}</DrawerTitle>
          </DrawerHeader>
          <DrawerPanel className={styles.overlayPanel()}>
            <div className={styles.overlayStage()}>
              <ExamplePreview id={id} variant={variant} />
            </div>
          </DrawerPanel>
        </DrawerPopup>
      </Drawer>
    </Fragment>
  );
}

export function FullScreenButton({ id, variant }: FullScreenButtonProps) {
  const [view, setView] = useState(FullScreenView.Closed);
  const isPhone = useIsPhone();

  function open() {
    setView(isPhone ? FullScreenView.Drawer : FullScreenView.Dialog);
  }

  function changeOpen(isNextOpen: boolean) {
    if (isNextOpen) {
      return;
    }
    setView(FullScreenView.Closed);
  }

  return (
    <Fragment>
      <Button aria-label="Full screen" onClick={open} size="icon" variant="ghost">
        <FullScreenIcon aria-hidden="true" />
      </Button>
      <FullScreenOverlays id={id} onOpenChange={changeOpen} variant={variant} view={view} />
    </Fragment>
  );
}
