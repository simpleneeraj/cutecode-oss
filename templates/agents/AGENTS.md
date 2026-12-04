# CuteUI rules

This app uses CuteUI parts from the `@cutecode` shadcn registry. Parts live in `components/ui` and `components/tactile`.

The `@cutecode` registry and `cuteui.dev` are not published yet. Commands and URLs below show the planned shape.

## Before you write
- Read `https://cuteui.dev/llms.txt`, then the page for the part: `https://cuteui.dev/docs/components/<slug>.md`. Never guess props.
- Add a part with `npx shadcn@latest add @cutecode/<name>`. Do not hand-copy part files.

## Composition
- Use `render={<Button />}`, never `asChild`.
- Overlays stay mounted, driven by `open` and `onOpenChange`. Never `{isOpen && <Dialog />}`.
- Dialog on desktop, `Drawer` on phones, `Sheet` for side panels. Every dialog has a title and a description.
- Forms use `Form`, `Field`, `FieldLabel`, `FieldDescription` and `FieldError`. In a dialog, keep `DialogHeader` outside `<Form className="contents">`.
- Set `type` on every `Button` and `Input`. Pending saves use `<Button loading>`.

## Styling
- Theme tokens only: `bg-card`, `text-muted-foreground`, `rounded-control`, `rounded-density-surface`, `h-control-medium`, `shadow-rest`. No hex, raw palette colors or bracket values.
- Surfaces use `edge`, `squircle`, `glass` and `press`. Never animate opacity on an element that holds `glass`.
- Theme with `data-style`, `data-palette`, `data-font` and `data-density` on `<html>`, and the `dark` class.
- Logical directions only: `ps-`, `pe-`, `ms-`, `me-`, `start-`, `end-`, `text-start`.
- Space with `gap-*`, never `space-x-*` or `space-y-*`. Hover from a parent with `in-[[data-slot=button]:hover]:`, never `group-hover`.
- Style a part through `className` and props. Edit a file in `components/ui` only when the change is right for every screen.

## Icons and motion
- Solar icons, one import per icon: `import { CloseIcon } from "@solar-icons/react/linear/close";`. Size with classes.
- Decorative icons get `aria-hidden="true"`. Icon-only buttons get an `aria-label`.
- Motion comes from `motion` and `@/lib/motion-tokens`. No `@keyframes` or `animate-*`. Loops stay still under Reduce Motion.
