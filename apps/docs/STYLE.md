# Docs style

The docs follow the kit `content-writing` skill (voice, words, punctuation, SEO copy). This file adds the rules that are specific to the docs, and it wins where the two differ. Agents and people both read it before writing a page, a title, a description, a callout or a code sample.

## Differences from content-writing
- Never write "we", "us" or "ours". Name the thing instead, such as "the built-in editor". Docs readers cannot tell who "we" is.
- Speak to the developer as "you". Call the person using their app "the user".
- Describe outcomes, not gestures: "select a day", not "tap" or "click". Use "press" only with a `<Kbd>` key.

## Truth
- Read the source before you describe a prop, default, key or behavior. Copy versions, sizes and package names from code, `package.json` or a measured run.
- Anything not shipped gets the shared callout, such as "Not on npm yet" or "Registry not published yet". Never show a command or URL as if it works today.
- The public domain is `cuteui.dev`. The studio lives on `cutecode.app`.

## Page shape
- Line one is "X is …. Use it when …." Put it before any demo, callout or code.
- Paragraphs are at most 3 sentences. Use a table when the items share the same columns (props, settings, keys). Use a list for steps or rules.
- The last section is always "## Next steps", with 2 to 4 links.
- Each idea lives on one page. Other pages link to it instead of repeating it.

## Marks
- **Bold**: only for UI labels the user sees (**Today**, **Edit**, **This event**) and for the lead term of a warning. Never use it for emphasis or to start a plain list item.
- `Code`: props, values, types, components (`<Calendar>`), hooks, functions, files, paths, packages, plugin ids, capabilities, CSS variables, commands and API key strings such as `mod+K`.
- `<Kbd>`: keys the user presses. Use `<KbdGroup>` for combinations. Write "Cmd or Ctrl" together, Enter, Esc, and arrow keys as Left, Right, Up and Down.
- Quotes: only for text the user types or reads word for word, such as “Nothing planned”.
- Links: the text names the target, for example "see [Props](/docs/calendar/props)". Internal links start with `/docs/`.

## Code samples
- Every sample comes from a typechecked example file, or is short enough to check by eye against the real types.
- Samples follow the code rules: no comments, no `as`, no `any`, full-word names.
- Show the smallest working code first, then the options.

## Terms
Use one word per idea:
- **Calendar:** event, calendar, view, handler.
- **Plugins:** contribution (what a plugin adds), slot (where it shows), settings, plugin host.
- **Editing:** built-in editor. "all-day" as an adjective.
- **Parts:** component (one part of the library).

Explain a term in a few words on first use, or link it to the [glossary](/docs/calendar/glossary).

## Titles and search
- **`title`:** the short name the sidebar and the H1 use, such as "Heat" or "Date picker". Never "Overview" alone: write "Calendar overview".
- **`seoTitle`:** the search title. Put the main search phrase first and keep it under 52 characters, so the site suffix still fits in 60.
- **`description`:** 120 to 155 characters. Say what the page gives and who it is for, and do not repeat the opening line word for word.
- **Slugs:** short and stable. Every rename needs a permanent redirect in `next.config.mjs`.

## Sections by page kind
- Family: opening line, demo, usage, props, examples.
- Data: opening line, demo or code, install, how it works, sources.
- Plugin reference: package line, opening line, demo, install and use, settings (Setting, Type, Default, Notes), states, accessibility, capabilities, size.
- Plugin guide: opening line, then the concept, code, and next links.

## Component page

One MDX file per component at `content/docs/components/<slug>.mdx`. `content/docs/components/button.mdx` is the v2 model to copy.

### Section order
1. Frontmatter: `title` (the component name), `seoTitle` (under 52 characters), `description` (120 to 155 characters).
2. Opening line: "X is .... Use it when ....". One more short paragraph may say when to use another part instead.
3. **Copy Markdown**: the page chrome adds it under the description. Write nothing for it in the MDX.
4. Preview: `<ComponentDemo name="<slug>/preview" />`.
5. `## Installation`: `<ComponentInstall item="<slug>" from="@cutecode/ui/components/<file>" names={["Part", "PartChild"]} />`. It keeps the "Registry not published yet" callout. Tactile parts import from `@cutecode/ui/tactile/<folder>`.
6. `## Usage`: `<ComponentSource name="<slug>/usage" />`, then at most 3 sentences on defaults.
7. `## Examples`: one `###` per variant, size, state (disabled, loading, error, empty) or real screen. Each has one sentence and its own `<ComponentDemo />` with its own Preview and Code tabs. Only show what the source supports.
8. `## API reference`: one `###` per part or helper, each with a Prop, Type, Default and Notes table read from the real types.
9. `## Accessibility`: `### Keyboard` (a Key and Action table with `<Kbd>`), `### Screen reader`, `### Reduce Motion and Reduce Transparency`, `### Base UI` (the primitive or helper it builds on).
10. `## Related`: a list of links to other component pages. Previous and next links come from the sidebar.
11. `## Next steps`: 2 to 4 links.

Sub-parts and helpers, such as Folder badge, Folder items, Folder sticker and `Tone`, are sections inside their parent page, not pages of their own.

### Demos
- Demos keep their own state so readers can try them: tabs switch, toggles flip and lists select, all without leaving the page.
- No live demo moves to another docs page. A demo whose point is routing, such as `render` with a Next.js `Link`, is shown code only with `<ComponentSource />`. External links open a new tab.
- Variant and state switchers go in the demo header row, never inside the demo.
- The Preview and Code tabs share one height, so switching never moves the page. A demo taller or wider than the stage scales down to fit. The Code tab scrolls inside its panel.
- Never animate opacity, or leave `will-change: opacity`, on an element that contains glass. It turns that element into a backdrop root and the glass paints wrong. Swap content with React `<ViewTransition>` and `startTransition`, or motion `animateView`; a motion entrance moves transform only.

### Files
- Demos: `components/docs-preview/demos/<slug>/<name>.tsx`, one named export each, such as `ButtonVariants`. Import from `@cutecode/ui`, Solar icons and React only, with no docs styles. Return a `Fragment` of parts. The stage lays them out in a centered, wrapping row. Add `"use client"` only when the demo holds state or handlers.
- Register each demo in `components/docs-preview/demo-registry.ts`: a `DemoName` member whose value is the path without `.tsx`, plus its entry in `demos`. The Code tab shows that file as is.
- Thumbnail: `components/docs-preview/demos/<slug>/thumbnail.tsx` with a small static view, no overlays open and no page links needed. Set `thumbnail` on the entry in `components/docs-preview/catalog.tsx` with `loadThumbnail`.
- Sidebar: the slug is already listed in `content/docs/components/meta.json` under its group. The All components card links to the page as soon as the MDX file exists.
