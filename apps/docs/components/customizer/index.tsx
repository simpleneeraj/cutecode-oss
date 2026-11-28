"use client";

import { Button } from "@cutecode/ui/components/button";
import { PaletteIcon } from "@solar-icons/react/linear/palette";
import { Fragment } from "react";

import { customizer } from "./constants";
import { CustomizerOverlays } from "./overlays";
import { customizerStyles } from "./style";
import { useCustomizerOverlay } from "./use-customizer-overlay";

const styles = customizerStyles();

export function Customizer() {
  const { overlay, isOpen, triggerRef, openCustomizer, closeCustomizer, returnFocus } = useCustomizerOverlay();

  return (
    <Fragment>
      <Button
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        onClick={openCustomizer}
        ref={triggerRef}
        size="sm"
        variant="gray"
      >
        <PaletteIcon aria-hidden="true" />
        <span className={styles.triggerLabel()}>{customizer.title}</span>
      </Button>
      <CustomizerOverlays onClose={closeCustomizer} overlay={overlay} returnFocus={returnFocus} />
    </Fragment>
  );
}
