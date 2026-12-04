# Notice

`@cutecode/ui` is a fork of COSS UI with our own tokens, styles and tactile parts on top.

- Upstream: COSS UI, https://github.com/cosscom/ui (registry at https://coss.com/ui/r)
- License: MIT, full text in `licenses/coss-ui.txt`
- Copyright line: `Copyright (c) 2025 coss.com and Origin UI`
- License checked on 2026-11-29 against `cosscom/ui` at commit `106c20b698cad8f7a3f549fd55747a641c8cfd40`
- Chat and Composer: fetched on 2026-12-02 from https://coss.com/ui/r/chat.json and https://coss.com/ui/r/composer.json. The same files sit in `apps/ui/registry/default/chat` at the commit above, so the MIT license above covers them.

The root `LICENSE` covers our own code. Files below are ported from or derived from COSS UI and keep the COSS MIT license.

## Ported and derived files

| File | Date | Source |
|---|---|---|
| `src/lib/chat-preview.ts` | 2026-12-02 | Ported from COSS `chat/lib/split-chat-message-preview.ts` (registry `chat.json`) |
| `src/lib/chat-scroll.ts` | 2026-12-02 | Derived from COSS `chat/hooks/use-chat-scroll.ts` (registry `chat.json`), a ref callback instead of effects |
| `src/lib/cn.ts` | 2026-11-21 | COSS primitives moved from the studio copy, restyled |
| `src/lib/composer-editor.ts` | 2026-12-02 | Derived from COSS `lib/composer-editor.ts` and `hooks/use-composer-editor.ts`, rebuilt on a textarea |
| `src/lib/composer-query.ts` | 2026-12-02 | Ported from COSS `lib/composer-query.ts`, one trigger, plus the key map |
| `src/lib/sidebar-cookie.ts` | 2026-12-02 | Derived from the COSS `sidebar.tsx` cookie handling |
| `src/lib/sidebar-context.ts` | 2026-12-04 | Split from the ported COSS `sidebar.tsx` context and provider |
| `src/lib/use-media-query.ts` | 2026-12-02 | Ported from COSS `hooks/use-media-query.ts`, plain media queries only |
| `src/hooks/use-sidebar-shortcut.ts` | 2026-12-04 | Split from the ported COSS `sidebar.tsx` keyboard shortcut (`SIDEBAR_KEYBOARD_SHORTCUT`) |
| `src/components/accordion.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled |
| `src/components/alert-dialog.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled |
| `src/components/alert.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled. Tint added 2026-12-04 from COSS `alert.tsx` |
| `src/components/autocomplete.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled |
| `src/components/avatar.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled. AvatarGroup and AvatarGroupCount added 2026-12-02 from COSS `avatar.tsx`, SVG mask overlap with `topmost` and RTL in the `avatar-group-overlap` utility, ring fallback without `mask-composite` |
| `src/components/badge.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled |
| `src/components/breadcrumb.tsx` | 2026-12-02 | Ported from COSS `breadcrumb.tsx`, restyled with Solar icons |
| `src/components/button.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled |
| `src/components/card.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled. CardFrame parts added 2026-12-04 from COSS `card.tsx` |
| `src/components/chat.tsx` | 2026-12-02 | Ported from COSS `chat` (registry `chat.json`), one file, Solar icons, typing dots from our Loader |
| `src/components/checkbox-group.tsx` | 2026-12-02 | Ported from COSS `checkbox-group.tsx`, restyled |
| `src/components/checkbox.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled |
| `src/components/collapsible.tsx` | 2026-12-02 | Ported from COSS `collapsible.tsx`, restyled |
| `src/components/combobox.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled. Item helpers added 2026-12-04 from COSS `combobox.tsx` |
| `src/components/combobox-chips.tsx` | 2026-12-04 | Split from the COSS `combobox.tsx` chips parts (`ComboboxChips`, `ComboboxChip`, `ComboboxChipsInput`) |
| `src/components/combobox-classes.ts` | 2026-12-04 | Split from the COSS `combobox.tsx` classes |
| `src/components/command.tsx` | 2026-12-02 | Ported from COSS `command.tsx`, built on our dialog, autocomplete and kbd |
| `src/components/composer.tsx` | 2026-12-02 | Derived from COSS `composer.tsx` (registry `composer.json`), a textarea with mention suggestions |
| `src/components/context-menu.tsx` | 2026-12-02 | Ported from COSS `context-menu.tsx`, reuses the menu parts and classes |
| `src/components/dialog.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled |
| `src/components/drawer.tsx` | 2026-11-21 | Own build on Base UI, slot names follow COSS. Positions, variants, swipe area and bar added 2026-12-04, ported from COSS `drawer.tsx` |
| `src/components/drawer-classes.ts` | 2026-12-04 | Derived from the COSS `drawer.tsx` classes, including the bar and menu parts |
| `src/components/drawer-menu.tsx` | 2026-12-04 | Ported from the COSS `drawer.tsx` menu parts |
| `src/components/empty.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled |
| `src/components/field.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled |
| `src/components/fieldset.tsx` | 2026-12-02 | Ported from COSS `fieldset.tsx`, restyled |
| `src/components/form.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled |
| `src/components/frame.tsx` | 2026-12-02 | Ported from COSS `frame.tsx`, classes shared with `card.tsx` |
| `src/components/frame-classes.ts` | 2026-12-02 | Derived from the COSS frame and card classes |
| `src/components/group.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled |
| `src/components/input-group.tsx` | 2026-12-02 | Ported from COSS `input-group.tsx`, restyled, with a button part |
| `src/components/input.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled |
| `src/components/kbd.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled |
| `src/components/label.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled |
| `src/components/loader.tsx` | 2026-12-02 | Own build, timings from the approved loader canvas, motion only |
| `src/components/menu.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled. MenuLinkItem added 2026-12-04 from COSS `menu.tsx` |
| `src/components/menu-classes.ts` | 2026-12-04 | Split from the COSS `menu.tsx` classes |
| `src/components/meter.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled |
| `src/components/number-field.tsx` | 2026-12-02 | Ported from COSS `number-field.tsx`, restyled with Solar icons |
| `src/components/otp-field.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled |
| `src/components/pagination.tsx` | 2026-12-02 | Ported from COSS `pagination.tsx`, restyled with Solar icons |
| `src/components/popover.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled |
| `src/components/preview-card.tsx` | 2026-12-02 | Ported from COSS `preview-card.tsx`, restyled on the glass popup |
| `src/components/progress.tsx` | 2026-12-02 | Ported from COSS `progress.tsx`, classes shared with `meter.tsx` |
| `src/components/radio-group.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled |
| `src/components/scroll-area.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled. Content, fill and overscroll props added 2026-12-04 from COSS `scroll-area.tsx` |
| `src/components/segmented-control.tsx` | 2026-12-02 | Ported from COSS `segmented-control.tsx`, built on Radio group with the motion thumb |
| `src/components/segment-thumb.tsx` | 2026-12-02 | Derived from the COSS toggle group indicator |
| `src/components/select.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled. SelectLabel added 2026-12-04 from COSS `select.tsx` |
| `src/components/separator.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled |
| `src/components/sheet.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled |
| `src/components/sidebar.tsx` | 2026-12-02 | Ported from COSS `sidebar.tsx`, phones use our left Drawer, Solar icons |
| `src/components/sidebar-menu.tsx` | 2026-12-04 | Split from the ported COSS `sidebar.tsx` menu parts |
| `src/components/skeleton.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled |
| `src/components/slider.tsx` | 2026-12-02 | Ported from COSS `slider.tsx`, restyled |
| `src/components/spinner.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled |
| `src/components/switch.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled. Thumb size, squash and RTL added 2026-12-04 from COSS `switch.tsx` |
| `src/components/table.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled. Card variant and render added 2026-12-04 from COSS `table.tsx` |
| `src/components/tabs.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled |
| `src/components/textarea.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled |
| `src/components/toast.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled. Stacking positions and rootProps added 2026-12-04 from COSS `toast.tsx` |
| `src/components/toggle-group.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled. Outline variant added 2026-12-04 from COSS `toggle-group.tsx` |
| `src/components/toggle.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled |
| `src/components/toolbar.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled. Children support added 2026-12-04 from COSS `toolbar.tsx` |
| `src/components/tooltip.tsx` | 2026-11-21 | COSS primitives moved from the studio copy, restyled |
| `src/components/state-classes.ts` | 2026-11-29 | Derived from the COSS invalid and disabled classes |
| `src/blocks/chat-demo.tsx` | 2026-12-02 | Own direct message screen built on the ported Chat and Composer |
