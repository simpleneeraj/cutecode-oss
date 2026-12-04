# CuteUI composition

Code patterns read from the CuteUI parts and docs demos. Imports use the paths the shadcn CLI writes.

## Render a part as another element

```tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function PricingLink() {
  return <Button render={<Link href="/pricing" />}>See pricing</Button>;
}
```

`render` replaces `asChild`. The part keeps its classes, `data-slot` and behavior on the element you pass.

## Controlled dialog with a form

```tsx
"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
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
} from "@/components/ui/dialog";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Form } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { toastManager } from "@/components/ui/toast";

function checkName(value: unknown) {
  const hasName = typeof value === "string" && value.trim().length > 0;
  if (hasName) return null;
  return "Enter a project name.";
}

export function RenameProject({ save }: { save: (name: string) => Promise<void> }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSaving, startSaving] = useTransition();

  function changeOpen(nextOpen: boolean) {
    if (isSaving) return;
    setIsOpen(nextOpen);
  }

  function submit(values: Record<string, unknown>) {
    const name = typeof values.name === "string" ? values.name.trim() : "";
    startSaving(async () => {
      try {
        await save(name);
        setIsOpen(false);
        toastManager.add({ title: "Project renamed", type: "success" });
      } catch {
        toastManager.add({ title: "Could not rename the project", description: "Try again.", type: "error" });
      }
    });
  }

  return (
    <Dialog onOpenChange={changeOpen} open={isOpen}>
      <DialogTrigger render={<Button variant="outline" />}>Rename</DialogTrigger>
      <DialogPopup>
        <DialogHeader>
          <DialogTitle>Rename project</DialogTitle>
          <DialogDescription>Everyone on the team sees the new name.</DialogDescription>
        </DialogHeader>
        <Form className="contents" onFormSubmit={submit}>
          <DialogPanel>
            <Field name="name" validate={checkName} validationMode="onChange">
              <FieldLabel>Name</FieldLabel>
              <Input type="text" />
              <FieldError />
            </Field>
          </DialogPanel>
          <DialogFooter>
            <DialogClose disabled={isSaving} render={<Button variant="gray" />}>
              Cancel
            </DialogClose>
            <Button loading={isSaving} type="submit">
              Save name
            </Button>
          </DialogFooter>
        </Form>
      </DialogPopup>
    </Dialog>
  );
}
```

- The dialog stays mounted. `open` and `onOpenChange` drive it.
- It cannot close while the save is pending.
- `values` holds each named `Field` and is not typed, so narrow it before use.
- A failure shows an error toast and keeps the dialog open. Without `catch`, the error reaches the nearest error boundary and replaces the screen. Success closes the dialog and shows a toast.
- `DialogPopup` adds the close button (`showCloseButton`, default `true`) and sticks to the bottom on phones (`bottomStickOnMobile`, default `true`).

## Card form

```tsx
"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardPanel, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Form } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { toastManager } from "@/components/ui/toast";

const nameLimits = { maximum: 40 };

function checkName(value: unknown) {
  const name = typeof value === "string" ? value.trim() : "";
  const isEmpty = name.length === 0;
  const isTooLong = name.length > nameLimits.maximum;
  if (isEmpty) return "Enter a workspace name.";
  if (isTooLong) return `Shorten the name to ${nameLimits.maximum} characters.`;
  return null;
}

export function WorkspaceName({ save }: { save: (name: string) => Promise<void> }) {
  const [isSaving, startSaving] = useTransition();

  function submit(values: Record<string, unknown>) {
    const name = typeof values.name === "string" ? values.name.trim() : "";
    startSaving(async () => {
      try {
        await save(name);
        toastManager.add({ title: "Name saved", type: "success" });
      } catch {
        toastManager.add({ title: "Could not save the name", description: "Try again.", type: "error" });
      }
    });
  }

  return (
    <Form onFormSubmit={submit}>
      <Card>
        <CardHeader>
          <CardTitle>Workspace name</CardTitle>
          <CardDescription>Your team sees this name in the sidebar and in invites.</CardDescription>
        </CardHeader>
        <CardPanel>
          <Field name="name" validate={checkName} validationMode="onChange">
            <FieldLabel>Name</FieldLabel>
            <Input defaultValue="Studio" type="text" />
            <FieldDescription>Up to {nameLimits.maximum} characters.</FieldDescription>
            <FieldError />
          </Field>
        </CardPanel>
        <CardFooter>
          <Button loading={isSaving} type="submit">
            Save
          </Button>
        </CardFooter>
      </Card>
    </Form>
  );
}
```

- `Form` wraps the `Card`. `onFormSubmit` already prevents the native submit.
- The hint is a `FieldDescription`, so the input's `aria-describedby` points to it. The error uses different words, so the same sentence never shows twice.

## Settings row with a switch

```tsx
<Field className={styles.row()}>
  <BellIcon aria-hidden="true" className={styles.icon()} />
  <div className={styles.text()}>
    <FieldLabel>Allow notifications</FieldLabel>
    <FieldDescription>Turn off to pause every alert below.</FieldDescription>
  </div>
  <Switch checked={isAllowed} onCheckedChange={setIsAllowed} />
</Field>
```

The `Field` links `FieldLabel` and `FieldDescription` to the switch by id, so no `htmlFor` or `aria-label` is needed. Pass `disabled` to a `Field` to pause its row. To make the whole row pressable, move the icon, the text and the `Switch` inside `FieldLabel`.

## Confirm with an alert dialog

```tsx
<AlertDialog onOpenChange={changeOpen} open={isOpen}>
  <AlertDialogTrigger render={<Button variant="destructive-outline" />}>Delete project</AlertDialogTrigger>
  <AlertDialogPopup>
    <AlertDialogHeader>
      <AlertDialogTitle>Delete this project?</AlertDialogTitle>
      <AlertDialogDescription>Every deployment goes with it. You cannot undo this.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogClose disabled={isDeleting} render={<Button variant="gray" />}>
        Cancel
      </AlertDialogClose>
      <Button loading={isDeleting} onClick={deleteProject} type="button" variant="destructive">
        Delete project
      </Button>
    </AlertDialogFooter>
  </AlertDialogPopup>
</AlertDialog>
```

`changeOpen` and `deleteProject` follow the rename dialog above: block closing while `isDeleting`, and `catch` the failure with an error toast. `AlertDialogPopup` is already a bottom sheet on phones, so it needs no Drawer swap.

## Dialog on desktop, drawer on phones

Swap only when the user should drag the panel closed, such as a form or a longer task. A plain `DialogPopup` is already a bottom sheet on phones.

`Drawer` has no `DrawerTrigger` or `DrawerClose` export. Use `DrawerPrimitive.Trigger` and `DrawerPrimitive.Close`.

```tsx
<Drawer onOpenChange={setIsOpen} open={isOpen}>
  <DrawerPrimitive.Trigger render={<Button variant="outline" />}>Report a bug</DrawerPrimitive.Trigger>
  <DrawerPopup>
    <DrawerHeader>
      <DrawerTitle>Report a bug</DrawerTitle>
      <DrawerDescription>Tell the team what went wrong.</DrawerDescription>
    </DrawerHeader>
    <DrawerPanel>{fields}</DrawerPanel>
    <DrawerFooter>
      <DrawerPrimitive.Close render={<Button variant="gray" />}>Cancel</DrawerPrimitive.Close>
    </DrawerFooter>
  </DrawerPopup>
</Drawer>
```

Pick the part with `useMediaQuery("(min-width: 40rem)")` (`@/lib/use-media-query`, from the `@cutecode/use-media-query` item). `Drawer` takes `position`: `DrawerPosition.Bottom` (default), `Top`, `Left` or `Right`.

## Toasts

```tsx
import type { ReactNode } from "react";
import { ToastProvider } from "@/components/ui/toast";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
```

```tsx
"use client";

import { Button } from "@/components/ui/button";
import { toastManager } from "@/components/ui/toast";

function showCopied() {
  toastManager.add({ title: "Link copied" });
}

export function CopyLink() {
  return (
    <Button onClick={showCopied} type="button" variant="outline">
      Copy link
    </Button>
  );
}
```

Mount `ToastProvider` once, in the root layout. Every provider shows each toast, so never wrap a single part in it. `position` takes a `ToastPosition` value (default `ToastPosition.BottomRight`). For a toast pinned to a control, use `AnchoredToastProvider` and `anchoredToastManager`.

## Buttons

- `variant`: `default` (same as `filled`), `secondary` (same as `gray`), `outline`, `tinted`, `plain`, `ghost`, `link`, `glass`, `destructive`, `destructive-outline`.
- `size`: `xs`, `sm`, `default`, `lg`, `xl`, `icon-xs`, `icon-sm`, `icon`, `icon-lg`, `icon-xl`.
- `loading` shows the spinner and blocks presses. Icon-only buttons need `aria-label`.

## Motion

```tsx
"use client";

import { motion, useReducedMotion } from "motion/react";

export function Pulse() {
  const isReducedMotion = useReducedMotion() ?? false;
  const loop = isReducedMotion ? undefined : { scale: [1, 1.04, 1] };

  return (
    <motion.span
      animate={loop}
      className="size-2 rounded-full bg-brand"
      transition={{ duration: 1.6, ease: "easeInOut", repeat: Infinity }}
    />
  );
}
```

- Loops with more than two keyframes use a tween (`duration`, `ease`, `repeat`). A spring takes only two keyframes, so never spread a spring token into a keyframe loop.
- Tokens: `springSnappy`, `springGentle`, `fade`. CSS transitions use `duration-snappy ease-snappy` or `duration-fade`.
- Add `motion-reduce:transition-none` to CSS transitions that move things.
- Glass: move transform only. Animating opacity on an element that holds `glass` breaks the blur.

## RTL

```tsx
import { DirectionProvider } from "@base-ui/react/direction-provider";
import type { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html dir="rtl" lang="ar">
      <body>
        <DirectionProvider direction="rtl">{children}</DirectionProvider>
      </body>
    </html>
  );
}
```

Parts use logical classes, so spacing flips on its own. `Drawer` reads the direction from Base UI. Flip arrow icons with `rtl:rotate-180`.
