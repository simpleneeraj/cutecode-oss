"use client";

import { PaletteIcon } from "@solar-icons/react/linear/palette";
import { Fragment } from "react";

import { customizer } from "./constants";
import { CustomizerOverlays } from "./overlays";
import { customizerStyles } from "./style";
import { useCustomizerOverlay } from "./use-customizer-overlay";

const styles = customizerStyles();

export function SidebarCustomizer() {
  const { overlay, isOpen, triggerRef, openCustomizer, closeCustomizer, returnFocus } = useCustomizerOverlay();

  return (
    <Fragment>
      <button
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className={styles.sidebarTrigger()}
        onClick={openCustomizer}
        ref={triggerRef}
        type="button"
      >
        <PaletteIcon aria-hidden="true" />
        {customizer.title}
      </button>
      <CustomizerOverlays onClose={closeCustomizer} overlay={overlay} returnFocus={returnFocus} />
    </Fragment>
  );
}
