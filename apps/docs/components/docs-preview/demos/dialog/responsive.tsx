"use client";

import { Button } from "@cutecode/ui/components/button";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from "@cutecode/ui/components/dialog";
import {
  Drawer,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerPanel,
  DrawerPopup,
  DrawerPrimitive,
  DrawerTitle,
} from "@cutecode/ui/components/drawer";
import { Field, FieldDescription, FieldLabel } from "@cutecode/ui/components/field";
import { Textarea } from "@cutecode/ui/components/textarea";
import { useMediaQuery } from "@cutecode/ui/lib/use-media-query";
import { BugIcon } from "@solar-icons/react/linear/bug";
import { useState } from "react";
import { dialogResponsiveStyles } from "./responsive.style";

const styles = dialogResponsiveStyles();

const desktopQuery = "(min-width: 40rem)";

const report = {
  title: "Report a bug",
  description: "Tell the team what went wrong and on which page.",
  send: "Send report",
};

function BugFields() {
  return (
    <Field className={styles.field()} name="bug">
      <FieldLabel>What happened?</FieldLabel>
      <Textarea placeholder="The export button does nothing after I pick PNG…" />
      <FieldDescription>Say what you expected and what you saw.</FieldDescription>
    </Field>
  );
}

function BugDialog({ isOpen, onOpenChange }: { isOpen: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog onOpenChange={onOpenChange} open={isOpen}>
      <DialogTrigger render={<Button variant="outline" />}>
        <BugIcon aria-hidden="true" />
        {report.title}
      </DialogTrigger>
      <DialogPopup>
        <DialogHeader>
          <DialogTitle>{report.title}</DialogTitle>
          <DialogDescription>{report.description}</DialogDescription>
        </DialogHeader>
        <DialogPanel>
          <BugFields />
        </DialogPanel>
        <DialogFooter>
          <DialogClose render={<Button variant="gray" />}>Cancel</DialogClose>
          <DialogClose render={<Button />}>{report.send}</DialogClose>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  );
}

function BugDrawer({ isOpen, onOpenChange }: { isOpen: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Drawer onOpenChange={onOpenChange} open={isOpen}>
      <DrawerPrimitive.Trigger render={<Button variant="outline" />}>
        <BugIcon aria-hidden="true" />
        {report.title}
      </DrawerPrimitive.Trigger>
      <DrawerPopup>
        <DrawerHeader>
          <DrawerTitle>{report.title}</DrawerTitle>
          <DrawerDescription>{report.description}</DrawerDescription>
        </DrawerHeader>
        <DrawerPanel>
          <BugFields />
        </DrawerPanel>
        <DrawerFooter>
          <DrawerPrimitive.Close render={<Button variant="gray" />}>Cancel</DrawerPrimitive.Close>
          <DrawerPrimitive.Close render={<Button />}>{report.send}</DrawerPrimitive.Close>
        </DrawerFooter>
      </DrawerPopup>
    </Drawer>
  );
}

export function DialogResponsive() {
  const [isOpen, setIsOpen] = useState(false);
  const isDesktop = useMediaQuery(desktopQuery);

  if (isDesktop) {
    return <BugDialog isOpen={isOpen} onOpenChange={setIsOpen} />;
  }
  return <BugDrawer isOpen={isOpen} onOpenChange={setIsOpen} />;
}
