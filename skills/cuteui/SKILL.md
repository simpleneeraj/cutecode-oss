---
name: cuteui
description: Build React screens with CuteUI, the agentic UI library on Base UI with Solar icons, installed from the @cutecode shadcn registry. Use when a project has @cutecode in components.json, imports from @cutecode/ui, or the user asks for CuteUI parts, styles (tactile, glass, pop, clay, paper, minimal), palettes, density, glass or squircle surfaces, or a premium screen built with CuteUI.
---

# CuteUI

CuteUI is a React component library forked from COSS UI and built on Base UI, Tailwind CSS 4 and Solar icons. Parts ship as source through a shadcn registry, so the app owns the code.

## Status

- The `@cutecode` registry and `cuteui.dev` are not published yet. Commands and URLs below show the planned shape.
- Inside the CuteUI repo, read `packages/ui/AGENTS.md` and import from `@cutecode/ui/components/<name>` instead.

## Read before you write

Never copy props from memory. Read the source of truth for the part you are about to use:

| Need | Where |
| --- | --- |
| Every docs page, one link each | `https://cuteui.dev/llms.txt` |
| All docs as one text file | `https://cuteui.dev/llms-full.txt` |
| One component page as Markdown | `https://cuteui.dev/docs/components/<slug>.md` |
| Machine-readable component list | `https://cuteui.dev/components.json` |
| A registry item with its source | `https://cuteui.dev/r/<name>.json` |

The site's `/components.json` is the component manifest. It is not the shadcn `components.json` in the app root.

## Install a part

1. The app needs Next.js with Tailwind CSS 4 and a shadcn `components.json` (`npx shadcn@latest init` makes one).
2. Add the namespace to `components.json`:

```json
{
  "registries": {
    "@cutecode": "https://cuteui.dev/r/{name}.json"
  }
}
```

3. Add parts by registry name:

```bash
npx shadcn@latest add @cutecode/button @cutecode/dialog
```

Each part pulls in `@cutecode/style` (tokens, theme and utilities, written to `app/cutecode.css`) and `@cutecode/utils` (the `cn` helper). npm dependencies (`@base-ui/react`, `@solar-icons/react`, `class-variance-authority`, `motion`, `tailwind-variants`) install with the part that needs them.

## Imports

| Kind | Import |
| --- | --- |
| Base UI parts | `import { Button } from "@/components/ui/button";` |
| Tactile parts | `import { Window } from "@/components/tactile/window";` |
| `cn` helper | `import { cn } from "@/lib/utils";` |
| Motion tokens | `import { motion as motionTokens } from "@/lib/motion-tokens";` |
| Icons | `import { CloseIcon } from "@solar-icons/react/linear/close";` |

Parts export shadcn aliases too (`DialogContent`, `CardContent`, `TabsContent`, `DropdownMenu`), plus the Base UI namespace as an escape hatch (`DialogPrimitive`, `DrawerPrimitive`).

## Compose with render, not asChild

Base UI has no `asChild`. Pass an element to `render` and the part merges its props into it.

```tsx
<DialogTrigger render={<Button variant="outline" />}>Edit profile</DialogTrigger>
<Button render={<Link href="/pricing" />}>See pricing</Button>
```

## Tokens

Use theme tokens only: no hex, no raw palette colors (`bg-blue-500`), no bracket values (`rounded-[12px]`). Full list in `references/tokens.md`.

- Colors: `bg-background`, `bg-card`, `bg-popover`, `text-foreground`, `text-muted-foreground`, `bg-brand-soft`, `text-brand-ink`, `bg-primary`, `text-destructive-foreground`.
- Radius: `rounded-control`, `rounded-field`, `rounded-chip`, `rounded-surface`, `rounded-overlay`, and the density forms `rounded-density-surface`, `rounded-density-overlay`.
- Size and spacing: `h-control-medium`, `size-control-small`, `px-control-inset-medium`, `h-field`, `h-row`.
- Text: `text-density-body`, `text-density-callout`, `text-density-subheadline`, `text-density-footnote`, `text-density-caption`.
- Shadows: `shadow-rest`, `shadow-raised`, `shadow-press`, `shadow-glass`, `focus-visible:shadow-focus`.
- Surfaces: `edge` (the style's border), `squircle` (smooth corners where the browser supports `corner-shape`), `glass` (blur that turns solid under Reduce Transparency), `press` (press scale that stays still under Reduce Motion), `hit-area` (44px target on touch screens).

## Styles, palettes and density

Set them as data attributes, usually on `<html>`. Any element can scope them to its subtree.

| Attribute | Values | Default |
| --- | --- | --- |
| `data-style` | `tactile`, `glass`, `pop`, `clay`, `paper`, `minimal` | `tactile` |
| `data-palette` | `neutral`, `blue`, `indigo`, `purple`, `pink`, `orange`, `green`, `teal`, `graphite` | `neutral` |
| `data-font` | `system`, `editorial`, `grotesk`, `rounded`, `pop`, `slab`, `geometric`, `tech` | `system` |
| `data-density` | `regular`, `compact` | `regular` on phones, `compact` from 40rem |

Dark mode is the `dark` class on an ancestor. A style changes radius, edge, elevation, blur and press feel, so never hard-code those per part. `data-font` sets font stacks only: the app loads the font files.

## Icons

- Solar icons, one import per icon from `@solar-icons/react/<weight>/<name>`. Parts use `linear`.
- Size with classes (`size-4`), never a numeric `size` prop. Parts size child icons for you.
- Decorative icons get `aria-hidden="true"`. Icon-only buttons get an `aria-label`.

## Motion

- Animate with the `motion` package and the motion tokens (`springSnappy`, `springGentle`, `fade`). No `@keyframes`, no `animate-*`.
- Loops stay still under Reduce Motion: read `useReducedMotion()` from `motion/react`, or use `motion-reduce:` classes.
- Never animate opacity on an element that contains glass. It breaks the blur. Move transform only.

## Overlays

- Always mounted, driven by `open` and `onOpenChange`. Keep shown data until `onOpenChangeComplete`.
- `Dialog` on desktop, `Drawer` on phones, `Sheet` for side panels.
- Every dialog has `DialogTitle` and `DialogDescription`. The built-in close button already has `aria-label="Close"`.
- To change portal behavior pass `portalProps`. There are no other portal options.

## Forms

- `Form`, `Field`, `FieldLabel`, `FieldDescription`, `FieldError`. Validate per field with `validate` and `validationMode="onChange"`.
- Set `type` on every `Button` and `Input`. `Button` defaults to `type="button"`, so a submit button needs `type="submit"`.
- Pending saves use `<Button loading>`. It sets `disabled`, `aria-disabled` and `aria-busy` and shows the spinner.
- Wrap a checkbox, radio or switch in its `Label`. Add `aria-label` only when no visible label exists.
- In a dialog form, keep `DialogHeader` outside `<Form>` and put `DialogPanel` and `DialogFooter` inside it.

## RTL

- Use logical classes: `ps-`, `pe-`, `ms-`, `me-`, `start-`, `end-`, `text-start`. Never `pl-`, `mr-`, `left-`.
- Set `dir="rtl"` on `<html>` and wrap the app in Base UI's `DirectionProvider direction="rtl"` (`@base-ui/react/direction-provider`). Flip arrow icons with `rtl:rotate-180`.

## Layout and styling

- Space children with `gap-*` in flex or grid, never `space-x-*` or `space-y-*`.
- Style hover from a parent slot with `in-[[data-slot=button]:hover]:`, never `group-hover`.
- Style a part through its `className` and props. Never edit a part's internal `data-slot` markup to restyle one screen.
- Tactile parts (`Window`, `Folder`, `PriceCard` and others) take a fixed set of props. Change their look with `data-style`, not classes.

## Common mistakes

See `references/mistakes.md` for each wrong and right pair. The short list:

1. `asChild` instead of `render`.
2. Hex, raw palette or bracket values instead of tokens.
3. `{isOpen && <Dialog />}` instead of an always mounted overlay.
4. A barrel or `lucide-react` icon import instead of one Solar import per icon.
5. `animate-spin` or `@keyframes` instead of `motion` with reduced motion.
6. `ml-2` or `left-0` instead of `ms-2` or `start-0`.
7. A hand-made spinner in a button instead of `loading`.

## References

- `references/tokens.md`: every token, utility, style and palette.
- `references/composition.md`: render, overlays, forms, toasts, responsive dialogs, RTL and motion with code.
- `references/mistakes.md`: wrong and right examples.
