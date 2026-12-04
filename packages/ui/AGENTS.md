# CuteUI rules for coding agents

`@cutecode/ui` is a fork of COSS UI (see `NOTICE.md`). These rules cover how to write, change and use its components. The guard tests in `src/components/conventions.test.ts`, `src/components/icon-sizing.test.ts` and `src/styles/radius.test.ts` enforce the rules marked "Checked".

## Part shape

- One main file per component in `src/components`. Shared classes go in `<name>-classes.ts`, large sub-part sets in `<name>-<part>.tsx`, settings and helpers in `<name>-<part>.ts`, shared context in `src/lib`. Each file gets its own registry item. Component files end with one `export { ... }` block.
- Start the file with `"use client";` when it uses hooks or context. Checked.
- Base UI roots re-export with an explicit type: `const Dialog: typeof DialogPrimitive.Root = DialogPrimitive.Root;`. Checked.
- Base UI parts wrap the primitive: `<DialogPrimitive.Title className={cn(base, className)} data-slot="dialog-title" {...props} />`.
- Parts that are plain HTML (headers, footers, panels, cards) use `useRender` with `mergeProps`, so callers can swap the element with `render`. Copy the shape from `card.tsx`.
- Every part sets a `data-slot` named `component-part` (`dialog-popup`, `card-panel`). Checked.
- Export the Base UI namespace as an escape hatch (`DialogPrimitive`) and keep the shadcn aliases (`DialogContent`, `TabsContent`, `CardContent`).
- Overlays take `portalProps`; never add other portal options.

## Variants

- Use `cva` with exported variants (`buttonVariants`) and `VariantProps` types where a part has several variants or sizes.
- Sizes are `sm`, `default`, `lg` (plus `icon-*` for buttons). Segmented parts read their sizes from `segment-sizes.ts`.
- Tactile parts in `src/tactile` use `tv()` in a colocated `style.ts`.

## Styling

- Theme tokens only: semantic colors (`bg-card`, `text-muted-foreground`), our radius tokens (`rounded-density-surface`, `rounded-control`, `rounded-chip`) and spacing tokens (`h-control-medium`, `px-control-inset-medium`). No raw palette colors, hex or bracket radii. Checked for radius.
- Surfaces use our utilities: `edge`, `squircle`, `glass`, `shadow-rest`, `shadow-raised`. Never copy the COSS `before:` shadow layer.
- `tokens.css` is generated. Change `src/tokens/*.ts` and run `yarn tokens:build`.
- Use logical directions: `ps-`, `pe-`, `ms-`, `me-`, `start-`, `end-`, `text-start`. Checked.
- Space children with `gap-*`, never `space-x-*` or `space-y-*`. Checked.
- Style hover from a parent slot with `in-[[data-slot=button]:hover]:`, never `group-hover`. Checked.
- Focus is `focus-visible:shadow-focus`. Disabled is `opacity-64` with `pointer-events-none` (classes in `state-classes.ts`).
- Opacity steps are multiples of 8, or of 4 when finer control is needed.
- Touch targets use the `hit-area` utility (44px on coarse pointers).

## Icons

- Solar icons, one import per icon: `import { CloseIcon } from "@solar-icons/react/linear/close";`.
- Size icons with classes. Parts size their icons from the parent: `[&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4`. Never a numeric `size` prop. Checked.
- Decorative icons get `aria-hidden="true"`. Icon-only buttons get an `aria-label`.

## Accessibility

- Always set `type` on `Button` and `Input`. `Button` defaults to `type="button"`.
- Wrap a checkbox, radio or switch in its `Label`. Use `id` and `htmlFor` only when a description sits outside the label.
- Inputs without a visible label get an `aria-label`. Never add `aria-label` when a visible label exists.
- Dialogs have a title and a description. The close button has `aria-label="Close"`.
- Loading buttons use `loading`, which sets `disabled`, `aria-disabled` and `aria-busy`.

## Composition

- Overlays stay mounted and are driven by `open` and `onOpenChange`. Keep their data until `onOpenChangeComplete`.
- Dialog on desktop, `Drawer` on phones. `Sheet` is for side panels.
- In a dialog form, keep `DialogHeader` outside `<Form>` and wrap `DialogPanel` and `DialogFooter` in `<Form className="contents">`.
- Forms use `Field`, `FieldLabel`, `FieldDescription` and `FieldError`.
- Use `render={<Button />}` instead of `asChild`.

## Motion

- Motion comes from the `motion` package and our transition tokens. No `@keyframes` or `animate-*`.
- Every loop stays still under reduced motion (`useReducedMotion`, `motion-reduce:`).

## Tests

- `yarn test:unit` runs vitest. Render tests use `renderToStaticMarkup`.
- A new component gets `src/components/<name>.test.tsx` with a render case that checks its slots through `slotsIn` and `classesOf` from `src/components/markup.test.helpers.ts`, plus a behaviour test when it adds behaviour.

## Registry

- Components ship through the shadcn registry: `npx shadcn@latest add @cutecode/<name>`.
- List a new component in `registry.ts`, then run `yarn registry:build`. The registry test checks that every import is a listed dependency.
