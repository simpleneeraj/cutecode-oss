"use client";

import { Button } from "@cutecode/ui/components/button";
import { PaletteIcon } from "@solar-icons/react/linear/palette";
import { Fragment } from "react";

import { customizer } from "./constants";
import { CustomizerOverlays } from "./overlays";
import { useCustomizerOverlay } from "./use-customizer-overlay";

export function Customizer() {
  const { overlay, isOpen, triggerRef, openCustomizer, closeCustomizer, returnFocus } = useCustomizerOverlay();

  return (
    <Fragment>
      <Button
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-label={customizer.title}
        onClick={openCustomizer}
        ref={triggerRef}
        size="icon"
        variant="ghost"
      >
        <PaletteIcon aria-hidden="true" />
      </Button>
      <CustomizerOverlays onClose={closeCustomizer} overlay={overlay} returnFocus={returnFocus} />
    </Fragment>
  );
}
