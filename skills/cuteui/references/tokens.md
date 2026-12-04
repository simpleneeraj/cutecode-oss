# CuteUI tokens

Every token is a CSS variable from `app/cutecode.css` (the `@cutecode/style` registry item), exposed as a Tailwind 4 utility. Use these names. Never hex, raw palette colors or bracket values. The default Tailwind spacing and size scale is fine for layout.

## Colors

| Group | Utilities (as `bg-*`, `text-*`, `border-*`) |
| --- | --- |
| Surfaces | `background`, `card`, `popover`, `secondary`, `muted`, `accent`, `input`, `control-fill`, `gray-fill`, `scrim` |
| Text | `foreground`, `card-foreground`, `popover-foreground`, `secondary-foreground`, `muted-foreground`, `accent-foreground`, `on-fill` |
| Brand (follows the palette) | `primary`, `primary-foreground`, `brand`, `brand-ink`, `brand-soft`, `brand-soft-hover`, `ring` |
| Status | `destructive`, `destructive-foreground`, `destructive-soft`, `destructive-soft-hover`, `success`, `success-foreground`, `warning`, `warning-foreground`, `info`, `info-foreground` |
| Glass and edge | `glass`, `glass-edge`, `glass-solid`, `edge`, `edge-highlight`, `border` |
| Named hues | `blue`, `indigo`, `purple`, `pink`, `orange`, `green`, `teal`, `yellow`, each with `-fill` and `-ink` |
| Tone | `tone-accent`, `tone-accent-ink`, `tone-accent-bar`, `tone-grey`, `tone-ink` |

Use `-ink` for text on a soft fill and `-fill` for a solid chip. Keep one accent per screen: neutrals plus the palette's brand.

## Radius

| Utility | Use |
| --- | --- |
| `rounded-chip`, `rounded-chip-half` | Badges, small chips, `xs` buttons |
| `rounded-control` | Buttons, toggles, segmented controls |
| `rounded-field` | Inputs, selects, text areas |
| `rounded-surface` | Cards, panels |
| `rounded-overlay` | Popovers, dialogs |
| `rounded-sheet` | Sheets and drawers |
| `rounded-icon` | App icons |
| `rounded-density-control`, `-field`, `-surface`, `-overlay` | The same radius minus the density step, so compact screens get tighter corners |
| `rounded-density-control-inner`, `-surface-inner`, `-overlay-inner`, `rounded-item` | A child inside a rounded parent, so the corners nest |

## Size, spacing and text

| Utility | Value comes from density |
| --- | --- |
| `h-control-small`, `h-control-medium`, `h-control-large`, `size-control-*` | Control heights |
| `px-control-inset-small`, `-medium`, `-large` | Control side padding |
| `h-field`, `h-field-inner` | Input height |
| `h-row`, `px-row-inset` | List and menu rows |
| `text-density-body`, `-callout`, `-subheadline`, `-footnote`, `-caption` | Text that shrinks on compact screens |
| `text-title3`, `text-body`, `text-subheadline`, `text-footnote`, `text-caption1`, `text-caption2`, `text-price` | Fixed text sizes |
| `font-heading`, `font-sans`, `font-serif`, `font-mono` | Font stacks from `data-font` |

There are no page width, page padding or section gap tokens. Use the default Tailwind spacing and size scale for layout (`max-w-2xl`, `px-4`, `py-8`, `gap-6`, `size-12`). Colors, radius, shadows and control sizes must use the tokens on this page. Prefer the text tokens over `text-sm` and the like, so text follows density.

## Shadows

`shadow-rest` (resting surface), `shadow-raised` (overlays), `shadow-press`, `shadow-icon`, `shadow-thumb`, `shadow-glass`, `shadow-focus`, `shadow-focus-invalid`, `shadow-focus-offset`, and `inset-shadow-depth` (a top highlight on filled controls). Focus is always `focus-visible:shadow-focus`.

## Utilities

| Utility | What it does |
| --- | --- |
| `edge` | The style's border: width and color change per style (none in tactile and clay, 2px ink in pop) |
| `squircle` | Smooth corners where the browser supports `corner-shape: squircle` |
| `glass` | Translucent fill with backdrop blur. Turns solid under Reduce Transparency |
| `glass-clip` | The same glass on a `::before` layer, for elements that clip or animate |
| `press` | Scale or shift on press from the style. Stays still under Reduce Motion |
| `hit-area` | A 44px touch target on coarse pointers. The element needs `relative` |
| `wallpaper` | A soft vertical gradient for a page behind glass |
| `pb-safe`, `pt-safe`, `px-safe` | Safe area padding on phones |
| `ease-snappy`, `duration-snappy`, `ease-drawer`, `duration-drawer`, `duration-fade` | Transition timing |

## Styles

| `data-style` | Look | Suggested `data-font` |
| --- | --- | --- |
| `tactile` | Soft shadows, no border, large corners | `system` |
| `glass` | Translucent surfaces, 1px light edge, blur | `system` |
| `pop` | Warm paper, 2px ink border, offset shadow, press shifts the part | `pop` |
| `clay` | Inner highlight and shadow, rounded and soft | `rounded` |
| `paper` | Flat, 1px border, small corners, no blur | `editorial` |
| `minimal` | Quiet, 1px border, smallest corners | `system` |

## Palettes

`data-palette`: `neutral`, `blue`, `indigo`, `purple`, `pink`, `orange`, `green`, `teal`, `graphite`. A palette sets `primary`, `brand`, `brand-ink`, `brand-soft`, `ring` and the tone accent. Write `bg-primary` or `text-brand-ink` and the palette picks the color.

## Density

`data-density`: `regular` or `compact`. With no attribute, phones get `regular` and screens from 40rem get `compact`. Density changes control heights, insets, the radius step and `text-density-*` sizes.

## Changing the theme in code

Inside the CuteUI repo, `@cutecode/ui/provider` exports `Style`, `Palette`, `FontPairing`, `readStyleSettings` and the `cutecode-style` cookie, and `@cutecode/ui/provider/use-style-settings` exports `useStyleSettings`. The docs app reads the cookie on the server and sets `data-style`, `data-palette` and `data-font` on `<html>`. These helpers are not registry items yet, so an app outside the repo sets the attributes itself.
