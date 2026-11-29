# CuteUI Calendar spec

Status: concept, coming soon. Nothing here is built. The canvas is `index.html` in this folder; every value below is in place there. It reuses the approved tokens, glass recipe and motion tokens from `../premium-design/` without changes. **NEW** marks something that does not exist yet.

## 1. Direction

- A full scheduler, not a date picker: five views, drag and resize, repeating events, time zones, rooms and people, natural-language add.
- Plus a family of small parts that share one core: compact month, week strip, date and range pickers, desk calendar, widgets, task agenda, heat month, money calendar.
- Neutrals carry it. One accent per page. One warm glow behind. Very round shapes, low-contrast edges, long soft shadows.
- Red only where it means something: the now line, Delete.
- Apple HIG: 44pt targets, system text styles, Reduce Motion and Reduce Transparency handled for every part.

## 2. Color rules for calendars

Calendars never pick a color. They pick a **tone** (NEW `CalendarTone`), and tones come only from the accent and greys:

| Tone | Body | Text | Bar and toggle |
|---|---|---|---|
| `accent` | `toneAccent`: `brandSoft` on tinted palettes, solid `primary` on Neutral and Graphite | `toneAccentInk`: `brandInk` or `primaryForeground` | `toneAccentBar`: `brand` or `primary` |
| `ink` | `foreground` 12% on `card` (16% dark) | `foreground` | `foreground` 70% |
| `grey` | `foreground` 7% on `card` (10% dark) | `foreground` | `foreground` 26% |
| `line` | `card` with a 1px `foreground` 12% edge | `foreground` | `foreground` 14% |

- One calendar gets `accent` (the user's main one). The rest share the three neutrals. More than four calendars share tones; the name, a glyph and grouping tell them apart.
- Today is an ink circle. Selected day is `brandSoft` with `brandInk`. The now line is `destructive`.
- Year heat map and heat month: 5 steps of `brand` mixed into `card` (0, 22, 45, 70, 100 percent).
- Event status is drawn with neutrals, never new colors: tentative is a soft hatch, declined is an outline with strike, cancelled is a grey fill with strike. The word is in the label too.
- Variants: the date picker frame may be the accent (one tinted frame, the one accent in that frame). Money glyphs are neutral icon tiles, never brand logos.
- NEW tokens: `island` (#1d1d1f light, #000000 dark) and `islandInk` (#f5f5f7) for the Dynamic Island style week bar. Nothing else new for color.

## 3. Data model

TypeScript, `type` over `interface`, fixed sets as string enums. Times are ISO 8601 strings so shapes stay flat and store well (works in DynamoDB or Postgres JSON as is).

```ts
enum CalendarTone { Accent = "accent", Ink = "ink", Grey = "grey", Line = "line" }
enum EventStatus { Confirmed = "confirmed", Tentative = "tentative", Cancelled = "cancelled" }
enum Attendance { Accepted = "accepted", Tentative = "tentative", Declined = "declined", Pending = "pending" }
enum ResourceKind { Room = "room", Person = "person", Equipment = "equipment" }
enum Frequency { Daily = "daily", Weekly = "weekly", Monthly = "monthly", Yearly = "yearly" }
enum Weekday { Monday = "MO", Tuesday = "TU", Wednesday = "WE", Thursday = "TH", Friday = "FR", Saturday = "SA", Sunday = "SU" }
enum ChangeScope { This = "this", Following = "following", All = "all" }
enum ChangeSource { Drag = "drag", Resize = "resize", Keyboard = "keyboard", Form = "form", QuickAdd = "quickAdd" }

type Calendar = {
  id: string;
  name: string;
  tone: CalendarTone;
  readOnly: boolean;
  visible: boolean;
  timeZone?: string;
};

type Attendee = { id: string; name: string; email?: string; attendance: Attendance; organizer?: boolean };

type CalendarEvent = {
  id: string;
  calendarId: string;
  title: string;
  start: string;           // "2026-11-18T10:00:00-08:00", or "2026-11-18" when allDay
  end: string;             // exclusive; equal to start for a zero-minute marker
  allDay: boolean;
  timeZone: string;        // IANA zone the event was made in, "America/Los_Angeles"
  location?: string;
  notes?: string;
  resourceIds?: string[];
  attendees?: Attendee[];
  status: EventStatus;
  recurrence?: Recurrence;
  seriesId?: string;       // set on an exception of a repeating event
  originalStart?: string;  // which occurrence this exception replaces
  version: number;         // sync and conflict check
  updatedAt: string;
};

type Recurrence = {
  frequency: Frequency;
  interval: number;                 // every 2 weeks = 2
  byWeekday?: Weekday[];
  byMonthDay?: number[];
  bySetPosition?: number;           // "second Tuesday" = 2 with byWeekday TU
  count?: number;
  until?: string;
  exceptionDates?: string[];        // EXDATE: occurrences removed
};

type Resource = {
  id: string;
  kind: ResourceKind;
  name: string;
  detail?: string;                  // "8 seats", "Phone booth"
  capacity?: number;
  bookableHours?: { start: string; end: string };   // "08:00" to "18:00"
  timeZone?: string;
};

type EventChange = {
  eventId: string;
  start: string;
  end: string;
  resourceId?: string;
  scope: ChangeScope;               // asked only for repeating events
  source: ChangeSource;
};
```

Rules:
- Recurrence is an RFC 5545 RRULE subset. Occurrences are expanded per visible range, never stored. Editing "This event" writes an exception (`seriesId` and `originalStart`). "This and following" splits the series: the old one gets `until`, a new series starts. "All events" edits the series.
- `end` is exclusive. All-day events use plain dates; a three-day trip is `2026-11-20` to `2026-11-23`.
- Rendering zone is a view prop, not part of events. Events keep the zone they were made in, so a 9 AM standup stays 9 AM local across DST.

## 4. Views and interactions

| View | Layout | Interactions |
|---|---|---|
| Week | Day headers, all-day row, hour grid. Gutter shows one or two zones. Working hours plain, the rest shaded. Weekend shaded. Now line in today, a faint line across the week. | Drag to move (snaps 15 min, across days), drag the bottom grip to resize, click an empty slot to create (30 min snap, 1 hr default), click an event for its popover, overlapping events side by side up to 3 then a +N chip. |
| Day | Same grid, one day, up to 4 side by side. With resources, one column per room or person, headers carry a glyph or avatar and a detail line. | Same as week. Dragging across resource columns rebooks. Resources outside `bookableHours` refuse a drop with a hint. |
| Month | 7 columns, 5 or 6 rows sharing the height. Bars for multi-day events on lanes under the date. Chips: dot, title, time. | Fit as many chips as the row allows, then +N more which opens the day. Click a day to select, double click to open day view. |
| Year | 12 months, each day a square on the accent heat scale. Legend Less to More. Today ringed. | Click a day to open it. Hover shows a count. |
| Agenda | Grouped by day with sticky day headers (glass). All-day first, then time order. Past rows dimmed. | Infinite in both directions, virtualized. Click opens details. |
| Sidebar | Search, mini month with this week banded, calendar toggles grouped My calendars and Other, a small Up next card. On with `sidebar`: a sticky pane on desktop, an overlay on tablet, a Drawer from the header on phone. | Toggles hide a calendar everywhere. Search replaces the mini month with results until cleared. Read-only calendars show a lock. `calendars[].visible` is the input; `onCalendarsChange` gets the new list, otherwise toggles stay local. |
| Phone | Large title, day strip in a glass pill (selected day is a raised tile), all-day pills, timeline, floating add button, glass tab bar. | Tap a day, swipe the timeline for the next or previous day, long-press to pick up an event then drag with auto-scroll at the edges, pinch or the zoom control for hour height (44, 64, 92), tap an event for the details Drawer, + opens the new event Drawer. |
| Tablet | The desktop views without the sidebar pane; with `sidebar`, the sidebar opens as an overlay from a button above the view. | Same as desktop. |
| Phone landscape | 5-day week, compact header, side safe-area insets. | Same as phone. |

Phone, Tablet and Phone landscape come from the calendar's own width, not the window: Phone below 640px, Tablet from 640px to 1023px, Desktop from 1024px. A short landscape window (500px high or less) turns a Tablet width into Phone landscape, never a Desktop width. Server-rendered pages paint Desktop until hydration.

Overlays:
- Quick event popover (desktop): glass layer 3, 344 wide, anchored to the slot, opens on the side with room. Title, time, repeat, calendar, invitees as chips, place. Return adds, Esc closes.
- On phone every popover becomes a coss Drawer, always mounted, driven by `open`.
- Recurring edit: Dialog on desktop, Drawer on phone. Three options as radio cards: This event, This and following (default), All events.
- Natural-language add: one field, parses as you type into chips (title, day, time, length, repeat, with, where). States: empty (example hint), typing, parsed, missing day (goes on today), missing time (all-day), unknown text (stays in the title). Chips are tappable to fix. The parser is lazy-loaded on focus.

## 5. Edge cases and their rules

| Case | Rule |
|---|---|
| 5 or more overlap | Columns by start order, longest first. Max 3 in week, 4 in day. The rest fold into a +N chip that opens a list. |
| Long titles and places | Title clamps to 2 lines on tall blocks, 1 on short ones. Place ends in an ellipsis. Full text in the accessible name and in the popover. |
| 0 and 5 minute events | Drawn at least 18px tall. The time shown stays true. Zero minutes is a deadline marker. |
| Crossing midnight | One event, two pieces with squared cut corners. Month shows it on both days. Agenda says Continues from Tue. Drag moves the whole event. |
| Multi-week span | The bar breaks at the week edge with a squared end and an arrow; the title repeats on each row; the lane is kept when possible. |
| DST days | Grids follow real elapsed time. The fall day has 25 hours and shows 1 AM twice with its zone. The spring day skips 2 AM with a torn line. |
| Time-zone mismatch | A banner once per session: device zone versus calendar zone, with Use and Keep. A second zone column can stay on. |
| 12 or 24 hour, week start | From the locale, overridable. Sunday or Monday start; Monday start makes November 2026 a 6-row month. |
| Outside working hours | Hours outside the shown range fold into a pill with a count ("2 earlier, from 6:30 AM"). Tap to open; remembered per user. |
| Past events | 70 percent opacity on the whole block, fill, bar and text kept, still clickable. Same for markers and all-day bars. |
| Tentative, declined, cancelled | Neutral hatch, outline with strike, grey with strike. |
| Read-only calendars | Lock on the event, no grip, no drag, no delete. A drag attempt shows "Name is read only". |
| Refused drop | Snap every 15 min. Outside allowed hours the block hatches and a tip says why. On release it returns. |
| Offline | A banner; edits save locally and show a hollow dot until synced. |
| Sync conflict | Ask once: Yours versus Theirs, Keep mine or Use theirs. The other copy goes to history. |
| 6-row month | Rows share the height, so 5 and 6 row months fit the same box with no jump. |
| Right to left | Logical properties everywhere: gutter, bars, now dot, arrows (mirrored), popover side all flip. Clock and digits from the locale. |

## 6. Keyboard and accessibility

Shortcuts (Apple Calendar style, shown in a sheet with `?`):

| Key | Action |
|---|---|
| T | Today |
| Left, Right | Previous or next day (mirrored in RTL) |
| Up, Down | Previous or next hour |
| Shift + Left, Right | Previous or next week |
| D, W, M, Y, A | Day, Week, Month, Year, Agenda |
| N | New event at the focused slot |
| Return | Open the focused event |
| Delete, Backspace | Delete the focused event (not on read-only) |
| Cmd + D | Duplicate the focused event |
| Space on an event | Pick up; arrows move by 15 min or a day; Return drops; Esc cancels |
| / | Search |
| Cmd + K | Quick add, only when quick add is installed (the quick add plugin); otherwise nothing |
| Esc | Close the popover, sheet or cancel a drag |

Roles and names:
- Week and day grid: `role="grid"`, header row of `columnheader`, each day column a `gridcell`. One tab stop into the grid (roving tabindex); arrows move a visible focus cell.
- Month: `role="grid"`, rows of `gridcell` days, each with its date and event count in the name.
- Events: `role="button"`, name = "Title, Day, Start to End, Place, read only" as needed.
- Popover and Drawer: `role="dialog"` with a name; Dialog and Drawer are modal; focus goes to the title field and returns to the slot or event on close.
- Toggles in the sidebar: `role="switch"` with `aria-checked`.
- Loading: `aria-busy="true"` on the grid; skeletons are decorative.

Announcements (one polite live region per calendar):
- View change: "Week view." Navigation: "Week of November 15."
- Focus move: "Wednesday, November 18, 10 AM. 2 events."
- Move: "Moved Design crit to Thursday, 11 AM to 12 PM." Resize: "Roadmap sync now ends at 12:45 PM."
- Refusal: "Can't move there. Hours are 7 AM to 7 PM. It went back." Read only: "Thanksgiving is on US holidays, which is read only."
- Delete: "Deleted Design crit. Press Command Z to undo." Toggle: "Family hidden."

Focus rings: 2px `focusGap` then 2px `ring`, on cells, events and every control. Touch: every target 44pt; VoiceOver users get Move up, Move down and Move to day actions in the rotor instead of long-press.

## 7. Motion

Uses the approved tokens: `--duration-fade` 150ms, `--duration-snappy` 405ms with `--ease-snappy` (spring 420/32), `--duration-gentle` 434ms with `--ease-gentle` (spring 260/30), and `--move` (0 under Reduce Motion). In React: `motion` with `useReducedMotion()`; no `@keyframes`, no idle loops.

| Motion | Full | Reduced |
|---|---|---|
| View switch | New view fades in and rises 10px, gentle. View Transitions API when present. | Opacity only, 150ms. |
| Drag | Lift: scale 1.02, raised shadow. Follows the pointer with transforms, snaps 15 min, settles with the snappy spring. | No scale. Snaps in place, no settle. |
| Resize | Grip height follows the pointer, time tip updates live. | Same; the tip only fades. |
| Popover | Scale 0.94 to 1 from the anchored slot plus opacity. | Opacity only. |
| Drawer | Slides up, gentle; scrim fades. | Fades in place. |
| Swipe days | Follows the finger, then slides 40px and fades. | Cross fade. |
| Desk flip | Day tile turns on X, new date lands. | Cross fade. |
| Segmented, switches | Thumb slides, snappy. | Thumb jumps; color fades 150ms. |
| Quick add chips | New chips rise 4px and fade in. | Fade only. |

Never animate: grid layout during drag, scroll position, text size, anything on a timer. Skeletons are static.

## 8. Variants

Each is its own entry, light and dark, phone and desktop. All take `events`, `value` or `onValueChange` where they apply, plus `locale`, `timeZone`, `weekStartsOn`.

| Part | What it is | States |
|---|---|---|
| Compact month | Soft tile days; busy days are filled tiles holding up to 3 event lines; Grid or List toggle; calendar filter chips with counts. | Selected, loading, empty month. |
| Week strip | Soft pill with a raised selected tile; Island look (black pill) and a compact Island pill for headers. | Selected, past locked. |
| Date picker, range picker | One tinted frame (accent or neutral), month and year selects, Confirm and Cancel. Range fills `brandSoft` between ends. | Single, range start only, disabled dates, invalid range. |
| Desk calendar | Tactile flip-date tiles with binder rings on warm paper. Tap to flip. | Next day, nothing planned. |
| Widgets | Small (today), medium (date tile with next 2), medium with a folder-tab notch holding the time, large (month glance and 3 events). | Day done, placeholder, busy. |
| Task agenda | Week strip, To do, Completed, Pending segmented, groups Morning, Workload, Night with checkboxes and neutral glyph tiles, floating tab bar with a round add button. | Completed, loading, all done. |
| Heat month (Pro, `heat()` plugin) | Count badge on busy days or accent heat by count; the selected day is a solid ink tile. | Quiet month; loading shows as the calendar status banner. |
| Money calendar | Total and Upcoming, filter chips (All, Bill, Subscription, Debt), a neutral glyph per payment, +N when more. | Day with a payment, nothing due ("No payments due. Tap another day."). |

## 9. Engineering

### 9.1 Layers and entries

- `core`: headless and pure. Date math on a Temporal-shaped API, recurrence expansion, overlap layout, lane packing for bars, DST and zone handling, the keyboard grid model, the quick-add parser (separate entry). No React, no DOM.
- Views: one entry, `calendar` (`<Calendar>`), with day, week, month and agenda views and an optional sidebar. Phone and tablet are the same component at a smaller width. The view code under `src/views` and `src/parts` is internal.
- Plugin author parts: the `parts/*` entries that Pro uses stay exported and are unstable (named on the docs authoring page). The types a plugin view needs come from `plugins`.
- Family: `picker`, `range-picker`, `week-strip`, `compact-month`, `desk`, `widgets/*`, `task-agenda`, `money`. They import `core`, never a view.
- Pro (`@cutecode/calendar-pro`) exports only plugins, one entry each: `plugins/time-zones`, `plugins/repeat-rules`, `plugins/resources`, `plugins/heat` (heat month and year views) and `plugins/quick-add`. Each also has an `example` entry, and `time-zones` and `heat` an `example-variants` entry. Pure logic (`recurrence`, `zones`, `resources`, `heat`, `quick-add`) stays internal.
- Package proposal: `@cutecode/calendar` with subpath `exports`, `sideEffects: false` except CSS. Apps import leaf entries only.

### 9.2 Budgets (gzip, goals; `yarn size` enforces measured limits)

The budgets below are goals. Most are missed today. `.size-limit.json` holds the measured size plus about 5 percent headroom, so `yarn size` catches regressions and stays green. Raising a limit needs a reason in the PR.

| Entry | Budget | Measured | Status |
|---|---|---|---|
| core | 6 kB | 5.3 kB (`core`) | met |
| calendar (day, week, month, agenda, phone, sidebar), all in | 14 kB | 113.0 kB (`calendar`; day, phone, sidebar, agenda and editor lazy, counted because size-limit does not split; the lazy plugin host is not counted) | missed |
| calendar first load (lazy views and the plugin host external) | 14 kB | 82.4 kB (`calendar-first-load`) | missed |
| calendar-day, calendar-phone, calendar-sidebar (each standalone, shared code included) | none | 68.4 kB, 86.0 kB, 20.1 kB (`calendar-day`, `calendar-phone`, `calendar-sidebar`) | measured |
| picker or range-picker | 6 kB | 17.4 kB / 17.7 kB (`date-picker`, `range-picker`) | missed |
| each widget | 3 kB | 14.8 kB to 16.9 kB (`widget-date` to `widget-up-next`) | missed |

Pro plugins, one size-limit entry each at the measured size plus 10 percent. Each figure includes the plugin's lazy parts (views, toolbar, dialog, parser); only the plugin entry loads with the page.

| Pro entry | Measured | Limit |
|---|---|---|
| `plugin-time-zones` | 8.45 kB | 9.3 kB |
| `plugin-repeat-rules` | 19.3 kB | 19.9 kB |
| `plugin-resources` | 8.64 kB | 9.5 kB |
| `plugin-heat` | 25.19 kB | 27.6 kB |
| `plugin-quick-add` | 30.27 kB | 32.9 kB |

Every figure here is from one `yarn size` run in each package (2026-11-29, entry names as in `.size-limit.json`). Plugin entries in `@cutecode/calendar`: `plugins` 1.19 kB (`definePlugin` and helpers), `plugin-host` 26.92 kB (the plugin runtime, loaded lazily the first time a Calendar gets plugins), `plugin-holidays` 3.38 kB, `plugin-ics` 28.15 kB with its lazy parser, `plugin-sources` 25.74 kB, `plugin-ics-parser` 25.35 kB.

Measured with size-limit (esbuild, minified, gzip) via `yarn size`; react, react-dom, motion, @cutecode/ui and @base-ui/react are external, and calendar-pro excludes @cutecode/calendar. Every figure includes tailwind-variants (about 15 kB gzip, twMerge). Forms use the package's own validator (`validate`), not zod or react-hook-form.

Plugin sources (ICS, holidays) fetch through SWR in the `plugin-sources` chunk, which loads only when a plugin contributes a source. The plain `<Calendar>` and `plugins` entries never include SWR or the plugin runtime.

### 9.2.1 #53 migration: Pro subpaths to plugins

| Removed `@cutecode/calendar-pro` subpath | Replacement |
|---|---|
| `/recurrence` | `repeatRules()` from `plugins/repeat-rules`; `expandRecurrences` is re-exported there. |
| `/repeat-field` | `repeatRules()`; the picker loads in the editor. |
| `/recurring/example` | `plugins/repeat-rules/example` |
| `/zones` | `timeZones()` from `plugins/time-zones` |
| `/zone-column(/example)` | `timeZones({ secondaryTimeZone })` |
| `/zone-banner(/example)` | `timeZones({ showBanner, onTimeZoneChange })` |
| `/resources` | `resources()` from `plugins/resources` |
| `/resources-day(/example)` | `resources()` with `<Calendar resources>` |
| `/parts/resource-header` | Part of `resources()` |
| `/parts/resource-picker` | Part of `resources()` |
| `/heat` | `heat()` from `plugins/heat`; `HeatLook` is exported there. |
| `/heat-month(/example, /example-variants)` | `heat()`, heat month view |
| `/year(/example)` | `heat()`, year view |
| `/quick-add` | `quickAdd()` from `plugins/quick-add` |
| `/quick-add-field(/example)` | `quickAdd()`, toolbar button and dialog |

### 9.2.2 #53 phase 3: core view entries to `<Calendar>`

Each path starts with `@cutecode/calendar/`. The docs migration page has the before and after code and the prop renames.

| Removed subpath | Replacement |
|---|---|
| `week`, `day`, `month`, `agenda` | `calendar` with `defaultView` or `view` |
| `phone`, `tablet` | `calendar`; the layout follows the calendar's own width (phone below 640px with tab bar, swipe, pinch zoom and day strip; tablet to 1023px). With `sidebar`, tablet opens the sidebar as an overlay |
| `sidebar` | `calendar` with `sidebar` and `onCalendarsChange`; `calendars[].visible` sets what shows |
| `quick-event` | The built-in editor: `onEventCreate`, `onEventChange`, `eventFields`, `eventEditor` |
| `*/example` of the above, `quick-event/example` | `calendar/example` |
| Types from `day` and `quick-event` | `plugins` |
| `widgets` (`upNext`, `dayStatus`, `DayStatus`, `weekStrip`, `WeekStripDay`, `busyDayLines`, `BusyDay`) | None; internal now |
| `parts/state/empty`, `error`, `offline-banner`, `sync-conflict`, `read-only-hint`, `status-banners`, `parts/skeleton` | `<Calendar loading status>` |
| `parts/event-details`, `parts/quick-event/use-session`, `anchor`, `session`, `example-events` | `onEventClick`, the built-in editor or `eventEditor` |
| `parts/tone`, `parts/event-block(/appearance)`, `parts/now-line(/emphasis)`, `parts/live-region/announcer`, `parts/view-motion/use-view-switch`, `parts/calendar-toolbar` | Internal |

No heavy dependencies: no moment, no date-fns locale bundles. Drag uses `@atlaskit/pragmatic-drag-and-drop` and its auto-scroll package. Overlays use Base UI through the `@cutecode/ui` peer, Solar icons one import per icon.

### 9.3 Rendering

- Layout once per visible range: `layoutRange(events, range, options)` is pure and memoized on (events version, range, zone, hidden calendars). It returns positioned boxes. It can move to a Web Worker later without changing views.
- CSS first: grid for days and lanes, container queries for density (phone, tablet, desktop from the calendar's own width), logical properties for RTL, custom properties for hour height.
- Drag touches one element: `translate` while moving, no reflow of other events, no React render per frame. Commit on drop, then lay out once.
- Agenda and year virtualize past one screen. Month renders 6 rows at most.
- Long lists use `content-visibility: auto` where it helps.

### 9.4 Platform features and fallbacks

Support is not claimed here; each is feature-detected and has a fallback. Check current support before dropping any fallback.

| Feature | Use | Fallback |
|---|---|---|
| Temporal (`PlainDate`, `PlainDateTime`, `ZonedDateTime`, `Duration`) | All date math inside `core`. | Needs a fallback: a small polyfill or our own math behind the same `core` API. |
| `Intl.DateTimeFormat` with `timeZone` | Every label and zone name. | None planned; test every zone we show. |
| `Intl.Locale` week info | First day of week and weekend. | Needs a fallback table by region. |
| View Transitions (`document.startViewTransition`) | View switches. | Swap plus opacity fade. Skipped under Reduce Motion. |
| `popover` attribute | Light dismiss and top layer for event popovers. | Base UI Popover stays the baseline for focus and dismiss. |
| CSS anchor positioning | Placing popovers on slots. | Inside `@supports`; otherwise Base UI positioner math. |
| Container queries | View density. | Required by the design system already. |

### 9.5 React 19

- Views render a server-friendly shell (grid, labels, events) from props; no client state needed to paint.
- Client islands only where there is interaction: drag layer, popover, keyboard handler, quick add.
- Data in the app: SWR for events, writes `mutate` the range keys they change. Form state in react-hook-form with zod. Shared UI state (view, focused slot, hidden calendars) in jotai atoms; view choice can live in a cookie so the server renders the right view.
- No `useEffect` for layout; `useSyncExternalStore` for the now line clock (one minute ticks, paused when hidden).

### 9.6 Accessibility from the start

Roles, names, live region, roving focus and keyboard drag ship in phase 1, not later. Each phase adds its own announcements and tests.

## 10. API

```tsx
import { Calendar, ViewKind } from "@cutecode/calendar/calendar";
import { timeZones } from "@cutecode/calendar-pro/plugins/time-zones";

<Calendar
  events={events}
  defaultView={ViewKind.Week}
  timeZone="America/Los_Angeles"
  secondaryTimeZone="Europe/London"
  businessHours={{ start: "09:00", end: "17:00" }}
  plugins={[timeZones()]}
  onEventChange={(change) => save(change)}
  onEventCreate={(event) => create(event)}
/>
```

`onEventChange` receives a `CalendarEventChange` with `event` and `previous`. For repeating events the calendar asks for the scope first, then calls once. `onEventCreate` receives a draft with start, end, calendar and any quick-add fields.

The views never keep history. Keyboard Delete, Cmd + D and Cmd + Z call `onEventDelete`, `onEventDuplicate` and `onUndo` (which returns whether anything was undone); the app owns the undo stack, for example with `recordChange` and `undoChange` from `event`. Cmd + K starts the same add flow as a click on an empty slot (`onEventCreate` or `onSelectSlot`).

## 11. Phased build plan

1. **Core views.** `core` date math and layout, week, day, month, agenda, year, sidebar, popover read-only, keyboard grid model, roles and live region, empty, loading and error states, light and dark, phone day view with strip and Drawer. Done when: budgets pass, axe has no violations, every frame in chapters A, D and E matches.
2. **Drag and resize.** Pointer drag with snap, across days, resize grip, refused drops, read-only hints, keyboard drag, long-press and edge auto-scroll on touch, quick event popover create and edit, undo. Done when: drag never reflows other events, all announcements fire, 44pt targets on phone.
3. **Recurrence and time zones.** RRULE subset expansion, exceptions, the three-way edit dialog and Drawer, second zone column, mismatch banner, DST days, midnight crossing, 12 or 24 hour and week start from locale. Done when: DST and recurrence test tables pass for at least 10 zones.
4. **Resources and natural language.** Resource day view, bookable hours, rebooking across columns, quick-add parser with chips, offline queue and sync conflict, RTL pass. Then the variants family on top of `core`.
