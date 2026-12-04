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

function checkName(value: unknown) {
  const hasName = typeof value === "string" && value.trim().length > 0;
  if (hasName) return null;
  return "Enter a project name.";
}

export function RenameProject({ save }: { save: () => Promise<void> }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSaving, startSaving] = useTransition();

  function changeOpen(nextOpen: boolean) {
    if (isSaving) return;
    setIsOpen(nextOpen);
  }

  function submit() {
    startSaving(async () => {
      await save();
      setIsOpen(false);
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
- `DialogPopup` adds the close button (`showCloseButton`, default `true`) and sticks to the bottom on phones (`bottomStickOnMobile`, default `true`).

## Dialog on desktop, drawer on phones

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
