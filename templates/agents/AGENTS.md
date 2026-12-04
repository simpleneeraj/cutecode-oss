# CuteUI rules

This app uses CuteUI parts from the `@cutecode` shadcn registry. Parts live in `components/ui` and `components/tactile`.

`cuteui.dev` is not deployed and `@cutecode/mcp` is not on npm yet. Commands and URLs below show the planned shape. Until it is live, replace `https://cuteui.dev` with your local docs URL (for example `http://localhost:4100`) in every link, including the links inside `llms.txt`.

## Before you write
- Read `https://cuteui.dev/llms.txt`, then the page for the part: `https://cuteui.dev/docs/components/<slug>.md`. Never guess props.
- Add a part with `npx shadcn@latest add @cutecode/<name>`. Do not hand-copy part files.
- With the CuteUI MCP server (`https://cuteui.dev/mcp`) connected, call `get_component` before using a part.
- The docs and the manifest show monorepo paths. Rewrite `@cutecode/ui/components/<name>` to `@/components/ui/<name>`, `@cutecode/ui/tactile/<name>` to `@/components/tactile/<name>`, and `@cutecode/ui/lib/<name>` to `@/lib/<name>`.

## Composition
- Use `render={<Button />}`, never `asChild`.
- Overlays stay mounted, driven by `open` and `onOpenChange`. Never `{isOpen && <Dialog />}`.
- `DialogPopup` and `AlertDialogPopup` are already bottom sheets on phones. Swap to `Drawer` only when the user should drag it closed. Confirmations use `AlertDialog`. `Sheet` for side panels. Every dialog has a title and a description.
- Forms use `Form`, `Field`, `FieldLabel`, `FieldDescription` and `FieldError`. Submit with `onFormSubmit` and narrow each value. In a dialog, keep `DialogHeader` outside `<Form className="contents">`.
- Hints go in `FieldDescription`. Inside a `Field`, name a switch or checkbox with `FieldLabel`; outside one, wrap it in `Label`.
- Set `type` on every `Button` and `Input`, except a `Button` passed to a trigger or close `render`. Pending saves use `<Button loading>`.
- Every pending action catches failure and shows success, for example with `toastManager.add`.

## Styling
- Screen classes live in a colocated `<name>.style.ts` with `tv()` slots.
- Theme tokens only: `bg-card`, `text-muted-foreground`, `rounded-control`, `rounded-density-surface`, `h-control-medium`, `shadow-rest`. No hex, raw palette colors or bracket values. The default Tailwind spacing and size scale is fine for layout.
- Surfaces use `edge`, `squircle`, `glass` and `press`. Never animate opacity on an element that holds `glass`.
- Theme with `data-style`, `data-palette`, `data-font` and `data-density` on `<html>`, and the `dark` class.
- Logical directions only: `ps-`, `pe-`, `ms-`, `me-`, `start-`, `end-`, `text-start`.
- Space with `gap-*`, never `space-x-*` or `space-y-*`. Hover from a parent with `in-[[data-slot=button]:hover]:`, never `group-hover`.
- Style a part through `className` and props. Edit a file in `components/ui` only when the change is right for every screen.

## Icons and motion
- Solar icons, one import per icon: `import { CloseIcon } from "@solar-icons/react/linear/close";`. Size with classes.
- Decorative icons get `aria-hidden="true"`. Icon-only buttons get an `aria-label`.
- Motion comes from `motion` and `@/lib/motion-tokens`. No `@keyframes` or `animate-*`. Loops stay still under Reduce Motion.
