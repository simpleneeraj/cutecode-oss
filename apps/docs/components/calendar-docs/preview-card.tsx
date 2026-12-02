"use client";

import { Button } from "@cutecode/ui/components/button";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@cutecode/ui/components/tabs";
import { SquareTopDownIcon } from "@solar-icons/react/linear/square-top-down";
import { type ReactNode, startTransition, useState } from "react";

import { DemoTab, type ExampleId, FrameWidth } from "./example-id";
import { findVariant, previewHref, variantsOf } from "./example-variants";
import { FullScreenButton } from "./full-screen-button";
import { PreviewFrame } from "./preview-frame";
import { calendarDocsStyles } from "./style";
import { VariantSwitch } from "./variant-switch";
import { WidthSwitch } from "./width-switch";

type PreviewCardProps = {
  id: ExampleId;
  code: ReactNode;
  canResize?: boolean;
  startWidth?: FrameWidth;
};

const styles = calendarDocsStyles();

export function PreviewCard({ id, code, canResize = false, startWidth = FrameWidth.Desktop }: PreviewCardProps) {
  const [width, setWidth] = useState(startWidth);
  const [variant, setVariant] = useState(findVariant(id, undefined));
  const variants = variantsOf(id);

  function switchWidth(next: FrameWidth) {
    startTransition(() => setWidth(next));
  }

  return (
    <Tabs className={styles.root()} data-docs-demo="" defaultValue={DemoTab.Preview}>
      <div className={styles.header()} data-demo-header="">
        <TabsList>
          <TabsTab value={DemoTab.Preview}>Preview</TabsTab>
          <TabsTab value={DemoTab.Code}>Code</TabsTab>
        </TabsList>
        {variant === undefined ? null : (
          <VariantSwitch onValueChange={setVariant} value={variant} variants={variants} />
        )}
        <div className={styles.toolbar()}>
          {canResize ? <WidthSwitch onValueChange={switchWidth} value={width} /> : null}
          {canResize ? <span aria-hidden="true" className={styles.divider()} /> : null}
          <FullScreenButton id={id} variant={variant} />
          <Button
            aria-label="Open in new tab"
            render={<a href={previewHref(id, variant)} rel="noopener" target="_blank" />}
            size="icon"
            variant="ghost"
          >
            <SquareTopDownIcon aria-hidden="true" />
          </Button>
        </div>
      </div>
      <TabsPanel value={DemoTab.Preview}>
        <div className={styles.stage()}>
          <PreviewFrame id={id} variant={variant} width={width} />
        </div>
      </TabsPanel>
      <TabsPanel value={DemoTab.Code}>
        <div className={styles.codeStack()}>{code}</div>
      </TabsPanel>
    </Tabs>
  );
}
