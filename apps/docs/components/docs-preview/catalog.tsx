import dynamic from "next/dynamic";
import type { ComponentType } from "react";

import { ExampleId } from "@/components/calendar-docs/example-id";

import { galleryStyles } from "./style";

export enum ComponentGroup {
  Foundations = "foundations",
  Controls = "controls",
  Forms = "forms",
  Overlays = "overlays",
  Navigation = "navigation",
  Collections = "collections",
  Feedback = "feedback",
  Calendar = "calendar",
}

export type CatalogEntry = {
  name: string;
  slug: string;
  group: ComponentGroup;
  description: string;
  thumbnail?: ComponentType;
};

export const groupLabels: Record<ComponentGroup, string> = {
  [ComponentGroup.Foundations]: "Foundations",
  [ComponentGroup.Controls]: "Controls",
  [ComponentGroup.Forms]: "Forms",
  [ComponentGroup.Overlays]: "Overlays",
  [ComponentGroup.Navigation]: "Navigation",
  [ComponentGroup.Collections]: "Collections",
  [ComponentGroup.Feedback]: "Feedback",
  [ComponentGroup.Calendar]: "Calendar",
};

const styles = galleryStyles();

function ThumbnailSkeleton() {
  return <div aria-busy="true" className={styles.skeleton()} />;
}

function loadThumbnail(importer: () => Promise<ComponentType>) {
  return dynamic(importer, { loading: ThumbnailSkeleton });
}

function loadCalendarThumbnail(id: ExampleId) {
  return loadThumbnail(() => import("./demos/calendar/thumbnail").then((module) => module.calendarThumbnailFor(id)));
}

export const catalog: CatalogEntry[] = [
  {
    name: "Avatar",
    slug: "avatar",
    group: ComponentGroup.Foundations,
    description: "A round photo of a person with initials as the fallback.",
    thumbnail: loadThumbnail(() => import("./demos/avatar/thumbnail").then((module) => module.AvatarThumbnail)),
  },
  {
    name: "Badge",
    slug: "badge",
    group: ComponentGroup.Foundations,
    description: "A small label for a count, a status or a tag.",
    thumbnail: loadThumbnail(() => import("./demos/badge/thumbnail").then((module) => module.BadgeThumbnail)),
  },
  {
    name: "Brand icon",
    slug: "brand-icon",
    group: ComponentGroup.Foundations,
    description: "Logo icons for X, LinkedIn and Facebook that take the text color.",
    thumbnail: loadThumbnail(() => import("./demos/brand-icon/thumbnail").then((module) => module.BrandIconThumbnail)),
  },
  {
    name: "Card",
    slug: "card",
    group: ComponentGroup.Foundations,
    description: "A raised surface with a header, a panel and a footer.",
    thumbnail: loadThumbnail(() => import("./demos/card/thumbnail").then((module) => module.CardThumbnail)),
  },
  {
    name: "Frame",
    slug: "frame",
    group: ComponentGroup.Foundations,
    description: "A muted tray that groups panels under one header.",
    thumbnail: loadThumbnail(() => import("./demos/frame/thumbnail").then((module) => module.FrameThumbnail)),
  },
  {
    name: "Group",
    slug: "group",
    group: ComponentGroup.Foundations,
    description: "Joins buttons and inputs into one row or column with shared edges.",
    thumbnail: loadThumbnail(() => import("./demos/group/thumbnail").then((module) => module.GroupThumbnail)),
  },
  {
    name: "Kbd",
    slug: "kbd",
    group: ComponentGroup.Foundations,
    description: "Shows a key or a shortcut the reader presses.",
    thumbnail: loadThumbnail(() => import("./demos/kbd/thumbnail").then((module) => module.KbdThumbnail)),
  },
  {
    name: "Scroll area",
    slug: "scroll-area",
    group: ComponentGroup.Foundations,
    description: "A scroll box with slim custom scroll bars.",
    thumbnail: loadThumbnail(() =>
      import("./demos/scroll-area/thumbnail").then((module) => module.ScrollAreaThumbnail),
    ),
  },
  {
    name: "Separator",
    slug: "separator",
    group: ComponentGroup.Foundations,
    description: "A thin line between groups of content.",
    thumbnail: loadThumbnail(() => import("./demos/separator/thumbnail").then((module) => module.SeparatorThumbnail)),
  },
  {
    name: "Table",
    slug: "table",
    group: ComponentGroup.Foundations,
    description: "Rows and columns of data with a header, a footer and a caption.",
    thumbnail: loadThumbnail(() => import("./demos/table/thumbnail").then((module) => module.TableThumbnail)),
  },
  {
    name: "Button",
    slug: "button",
    group: ComponentGroup.Controls,
    description: "Starts an action, with tones from filled to glass and sizes for icons.",
    thumbnail: loadThumbnail(() => import("./demos/button/thumbnail").then((module) => module.ButtonThumbnail)),
  },
  {
    name: "Toggle",
    slug: "toggle",
    group: ComponentGroup.Controls,
    description: "A button that stays pressed until you press it again.",
    thumbnail: loadThumbnail(() => import("./demos/toggle/thumbnail").then((module) => module.ToggleThumbnail)),
  },
  {
    name: "Segmented control",
    slug: "segmented-control",
    group: ComponentGroup.Controls,
    description: "A row of segments for picking one value, with a sliding thumb.",
    thumbnail: loadThumbnail(() =>
      import("./demos/segmented-control/thumbnail").then((module) => module.SegmentedControlThumbnail),
    ),
  },
  {
    name: "Toggle group",
    slug: "toggle-group",
    group: ComponentGroup.Controls,
    description: "A segmented control of toggles with a sliding thumb.",
    thumbnail: loadThumbnail(() =>
      import("./demos/toggle-group/thumbnail").then((module) => module.ToggleGroupThumbnail),
    ),
  },
  {
    name: "Toolbar",
    slug: "toolbar",
    group: ComponentGroup.Controls,
    description: "A row of buttons, links and inputs you move through with arrow keys.",
    thumbnail: loadThumbnail(() => import("./demos/toolbar/thumbnail").then((module) => module.ToolbarThumbnail)),
  },
  {
    name: "Autocomplete",
    slug: "autocomplete",
    group: ComponentGroup.Forms,
    description: "A text input that suggests matches as you type.",
    thumbnail: loadThumbnail(() =>
      import("./demos/autocomplete/thumbnail").then((module) => module.AutocompleteThumbnail),
    ),
  },
  {
    name: "Checkbox",
    slug: "checkbox",
    group: ComponentGroup.Forms,
    description: "A box to turn one option on or off, with a mixed state.",
    thumbnail: loadThumbnail(() => import("./demos/checkbox/thumbnail").then((module) => module.CheckboxThumbnail)),
  },
  {
    name: "Checkbox group",
    slug: "checkbox-group",
    group: ComponentGroup.Forms,
    description: "Groups checkboxes and lets a parent box select them all.",
    thumbnail: loadThumbnail(() =>
      import("./demos/checkbox-group/thumbnail").then((module) => module.CheckboxGroupThumbnail),
    ),
  },
  {
    name: "Combobox",
    slug: "combobox",
    group: ComponentGroup.Forms,
    description: "A searchable list to pick one or more values.",
    thumbnail: loadThumbnail(() => import("./demos/combobox/thumbnail").then((module) => module.ComboboxThumbnail)),
  },
  {
    name: "Field",
    slug: "field",
    group: ComponentGroup.Forms,
    description: "Wraps a control with its label, description and error.",
    thumbnail: loadThumbnail(() => import("./demos/field/thumbnail").then((module) => module.FieldThumbnail)),
  },
  {
    name: "Fieldset",
    slug: "fieldset",
    group: ComponentGroup.Forms,
    description: "Groups related fields under one legend.",
    thumbnail: loadThumbnail(() => import("./demos/fieldset/thumbnail").then((module) => module.FieldsetThumbnail)),
  },
  {
    name: "Form",
    slug: "form",
    group: ComponentGroup.Forms,
    description: "A form that shows field errors from validation or the server.",
    thumbnail: loadThumbnail(() => import("./demos/form/thumbnail").then((module) => module.FormThumbnail)),
  },
  {
    name: "Number field",
    slug: "number-field",
    group: ComponentGroup.Forms,
    description: "A number input with steppers and limits.",
    thumbnail: loadThumbnail(() =>
      import("./demos/number-field/thumbnail").then((module) => module.NumberFieldThumbnail),
    ),
  },
  {
    name: "Slider",
    slug: "slider",
    group: ComponentGroup.Forms,
    description: "A track and thumb for picking a value or a range.",
    thumbnail: loadThumbnail(() => import("./demos/slider/thumbnail").then((module) => module.SliderThumbnail)),
  },
  {
    name: "Input",
    slug: "input",
    group: ComponentGroup.Forms,
    description: "A single line text field in three sizes.",
    thumbnail: loadThumbnail(() => import("./demos/input/thumbnail").then((module) => module.InputThumbnail)),
  },
  {
    name: "Input group",
    slug: "input-group",
    group: ComponentGroup.Forms,
    description: "An input with icons, text or buttons inside its border.",
    thumbnail: loadThumbnail(() =>
      import("./demos/input-group/thumbnail").then((module) => module.InputGroupThumbnail),
    ),
  },
  {
    name: "Label",
    slug: "label",
    group: ComponentGroup.Forms,
    description: "A text label tied to a form control.",
    thumbnail: loadThumbnail(() => import("./demos/label/thumbnail").then((module) => module.LabelThumbnail)),
  },
  {
    name: "OTP field",
    slug: "otp-field",
    group: ComponentGroup.Forms,
    description: "One box per character for a one time code.",
    thumbnail: loadThumbnail(() => import("./demos/otp-field/thumbnail").then((module) => module.OTPFieldThumbnail)),
  },
  {
    name: "Radio group",
    slug: "radio-group",
    group: ComponentGroup.Forms,
    description: "A set of options where only one can be chosen.",
    thumbnail: loadThumbnail(() =>
      import("./demos/radio-group/thumbnail").then((module) => module.RadioGroupThumbnail),
    ),
  },
  {
    name: "Select",
    slug: "select",
    group: ComponentGroup.Forms,
    description: "A button that opens a list to pick a value.",
    thumbnail: loadThumbnail(() => import("./demos/select/thumbnail").then((module) => module.SelectThumbnail)),
  },
  {
    name: "Switch",
    slug: "switch",
    group: ComponentGroup.Forms,
    description: "An on and off switch for a setting that applies at once.",
    thumbnail: loadThumbnail(() => import("./demos/switch/thumbnail").then((module) => module.SwitchThumbnail)),
  },
  {
    name: "Textarea",
    slug: "textarea",
    group: ComponentGroup.Forms,
    description: "A multi line text field.",
    thumbnail: loadThumbnail(() => import("./demos/textarea/thumbnail").then((module) => module.TextareaThumbnail)),
  },
  {
    name: "Alert dialog",
    slug: "alert-dialog",
    group: ComponentGroup.Overlays,
    description: "A modal that asks to confirm an action before it runs.",
    thumbnail: loadThumbnail(() =>
      import("./demos/alert-dialog/thumbnail").then((module) => module.AlertDialogThumbnail),
    ),
  },
  {
    name: "Chat",
    slug: "chat",
    group: ComponentGroup.Collections,
    description: "Messages, reactions, replies and delivery states for a conversation.",
    thumbnail: loadThumbnail(() => import("./demos/chat/thumbnail").then((module) => module.ChatThumbnail)),
  },
  {
    name: "Composer",
    slug: "composer",
    group: ComponentGroup.Forms,
    description: "A message box that grows as you type and suggests mentions.",
    thumbnail: loadThumbnail(() => import("./demos/composer/thumbnail").then((module) => module.ComposerThumbnail)),
  },
  {
    name: "Command",
    slug: "command",
    group: ComponentGroup.Overlays,
    description: "A searchable list of commands in a dialog.",
    thumbnail: loadThumbnail(() => import("./demos/command/thumbnail").then((module) => module.CommandThumbnail)),
  },
  {
    name: "Context menu",
    slug: "context-menu",
    group: ComponentGroup.Overlays,
    description: "A menu of actions that opens on right click or long press.",
    thumbnail: loadThumbnail(() =>
      import("./demos/context-menu/thumbnail").then((module) => module.ContextMenuThumbnail),
    ),
  },
  {
    name: "Dialog",
    slug: "dialog",
    group: ComponentGroup.Overlays,
    description: "A modal window over the page for a focused task.",
    thumbnail: loadThumbnail(() => import("./demos/dialog/thumbnail").then((module) => module.DialogThumbnail)),
  },
  {
    name: "Drawer",
    slug: "drawer",
    group: ComponentGroup.Overlays,
    description: "A bottom sheet you swipe down to close.",
    thumbnail: loadThumbnail(() => import("./demos/drawer/thumbnail").then((module) => module.DrawerThumbnail)),
  },
  {
    name: "Menu",
    slug: "menu",
    group: ComponentGroup.Overlays,
    description: "A list of actions that opens from a button.",
    thumbnail: loadThumbnail(() => import("./demos/menu/thumbnail").then((module) => module.MenuThumbnail)),
  },
  {
    name: "Popover",
    slug: "popover",
    group: ComponentGroup.Overlays,
    description: "A small panel anchored to its trigger.",
    thumbnail: loadThumbnail(() => import("./demos/popover/thumbnail").then((module) => module.PopoverThumbnail)),
  },
  {
    name: "Preview card",
    slug: "preview-card",
    group: ComponentGroup.Overlays,
    description: "A card that previews a link on hover or focus.",
    thumbnail: loadThumbnail(() =>
      import("./demos/preview-card/thumbnail").then((module) => module.PreviewCardThumbnail),
    ),
  },
  {
    name: "Sheet",
    slug: "sheet",
    group: ComponentGroup.Overlays,
    description: "A panel that slides in from any edge of the screen.",
    thumbnail: loadThumbnail(() => import("./demos/sheet/thumbnail").then((module) => module.SheetThumbnail)),
  },
  {
    name: "Tooltip",
    slug: "tooltip",
    group: ComponentGroup.Overlays,
    description: "A short hint that shows on hover or focus.",
    thumbnail: loadThumbnail(() => import("./demos/tooltip/thumbnail").then((module) => module.TooltipThumbnail)),
  },
  {
    name: "Accordion",
    slug: "accordion",
    group: ComponentGroup.Navigation,
    description: "Stacked sections that open and close one at a time or together.",
    thumbnail: loadThumbnail(() => import("./demos/accordion/thumbnail").then((module) => module.AccordionThumbnail)),
  },
  {
    name: "Breadcrumb",
    slug: "breadcrumb",
    group: ComponentGroup.Navigation,
    description: "A trail of links from the top level to the current page.",
    thumbnail: loadThumbnail(() => import("./demos/breadcrumb/thumbnail").then((module) => module.BreadcrumbThumbnail)),
  },
  {
    name: "Collapsible",
    slug: "collapsible",
    group: ComponentGroup.Navigation,
    description: "A panel that opens and closes from one trigger.",
    thumbnail: loadThumbnail(() =>
      import("./demos/collapsible/thumbnail").then((module) => module.CollapsibleThumbnail),
    ),
  },
  {
    name: "Pagination",
    slug: "pagination",
    group: ComponentGroup.Navigation,
    description: "Links that step through pages of results.",
    thumbnail: loadThumbnail(() => import("./demos/pagination/thumbnail").then((module) => module.PaginationThumbnail)),
  },
  {
    name: "Sidebar",
    slug: "sidebar",
    group: ComponentGroup.Navigation,
    description: "An app sidebar that collapses on desktop and opens as a drawer on phones.",
    thumbnail: loadThumbnail(() => import("./demos/sidebar/thumbnail").then((module) => module.SidebarThumbnail)),
  },
  {
    name: "Tabs",
    slug: "tabs",
    group: ComponentGroup.Navigation,
    description: "Switches between panels of content in one place.",
    thumbnail: loadThumbnail(() => import("./demos/tabs/thumbnail").then((module) => module.TabsThumbnail)),
  },
  {
    name: "App icon",
    slug: "app-icon",
    group: ComponentGroup.Collections,
    description: "A rounded app tile with a Solar icon in five sizes.",
    thumbnail: loadThumbnail(() => import("./demos/app-icon/thumbnail").then((module) => module.AppIconThumbnail)),
  },
  {
    name: "Avatar stack",
    slug: "avatar-stack",
    group: ComponentGroup.Collections,
    description: "Overlapping initials for a group of people.",
    thumbnail: loadThumbnail(() =>
      import("./demos/avatar-stack/thumbnail").then((module) => module.AvatarStackThumbnail),
    ),
  },
  {
    name: "Button pair",
    slug: "button-pair",
    group: ComponentGroup.Collections,
    description: "A primary and a secondary button joined as one choice.",
    thumbnail: loadThumbnail(() =>
      import("./demos/button-pair/thumbnail").then((module) => module.ButtonPairThumbnail),
    ),
  },
  {
    name: "Card stack",
    slug: "card-stack",
    group: ComponentGroup.Collections,
    description: "A fanned deck of cards you swipe or tap to bring forward.",
    thumbnail: loadThumbnail(() => import("./demos/card-stack/thumbnail").then((module) => module.CardStackThumbnail)),
  },
  {
    name: "Chip",
    slug: "chip",
    group: ComponentGroup.Collections,
    description: "A small rounded tag with an optional icon.",
    thumbnail: loadThumbnail(() => import("./demos/chip/thumbnail").then((module) => module.ChipThumbnail)),
  },
  {
    name: "Code block",
    slug: "code-block",
    group: ComponentGroup.Collections,
    description: "A stacked paper sheet of numbered code lines.",
    thumbnail: loadThumbnail(() => import("./demos/code-block/thumbnail").then((module) => module.CodeBlockThumbnail)),
  },
  {
    name: "Folder",
    slug: "folder",
    group: ComponentGroup.Collections,
    description: "A folder that opens to peek at its items, with a sticker and a badge.",
    thumbnail: loadThumbnail(() => import("./demos/folder/thumbnail").then((module) => module.FolderThumbnail)),
  },
  {
    name: "Install command",
    slug: "install-command",
    group: ComponentGroup.Collections,
    description: "A copyable install command with a package manager switch.",
    thumbnail: loadThumbnail(() =>
      import("./demos/install-command/thumbnail").then((module) => module.InstallCommandThumbnail),
    ),
  },
  {
    name: "List group",
    slug: "list-group",
    group: ComponentGroup.Collections,
    description: "A grouped settings list with icons, values and chevrons.",
    thumbnail: loadThumbnail(() => import("./demos/list-group/thumbnail").then((module) => module.ListGroupThumbnail)),
  },
  {
    name: "Notification",
    slug: "notification",
    group: ComponentGroup.Collections,
    description: "A glass notification banner with an app icon, a title and a time.",
    thumbnail: loadThumbnail(() =>
      import("./demos/notification/thumbnail").then((module) => module.NotificationThumbnail),
    ),
  },
  {
    name: "Notification stack",
    slug: "notification-stack",
    group: ComponentGroup.Collections,
    description: "Several notifications stacked with the newest on top.",
    thumbnail: loadThumbnail(() =>
      import("./demos/notification-stack/thumbnail").then((module) => module.NotificationStackThumbnail),
    ),
  },
  {
    name: "Orbit",
    slug: "orbit",
    group: ComponentGroup.Collections,
    description: "Icons placed on rings around a center item.",
    thumbnail: loadThumbnail(() => import("./demos/orbit/thumbnail").then((module) => module.OrbitThumbnail)),
  },
  {
    name: "Page control",
    slug: "page-control",
    group: ComponentGroup.Collections,
    description: "Dots that show which page of a set is current.",
    thumbnail: loadThumbnail(() =>
      import("./demos/page-control/thumbnail").then((module) => module.PageControlThumbnail),
    ),
  },
  {
    name: "Pocket card",
    slug: "pocket-card",
    group: ComponentGroup.Collections,
    description: "A card face with a title, meta and chips over a tinted caption.",
    thumbnail: loadThumbnail(() =>
      import("./demos/pocket-card/thumbnail").then((module) => module.PocketCardThumbnail),
    ),
  },
  {
    name: "Price card",
    slug: "price-card",
    group: ComponentGroup.Collections,
    description: "A pricing plan with its price, features and an action.",
    thumbnail: loadThumbnail(() => import("./demos/price-card/thumbnail").then((module) => module.PriceCardThumbnail)),
  },
  {
    name: "Status badge",
    slug: "status-badge",
    group: ComponentGroup.Collections,
    description: "A pill that shows a state with an optional icon.",
    thumbnail: loadThumbnail(() =>
      import("./demos/status-badge/thumbnail").then((module) => module.StatusBadgeThumbnail),
    ),
  },
  {
    name: "Sticky note",
    slug: "sticky-note",
    group: ComponentGroup.Collections,
    description: "A taped paper note for a short message.",
    thumbnail: loadThumbnail(() =>
      import("./demos/sticky-note/thumbnail").then((module) => module.StickyNoteThumbnail),
    ),
  },
  {
    name: "Tab bar",
    slug: "tab-bar",
    group: ComponentGroup.Collections,
    description: "A floating bar of icon tabs for top level sections.",
    thumbnail: loadThumbnail(() => import("./demos/tab-bar/thumbnail").then((module) => module.TabBarThumbnail)),
  },
  {
    name: "Ticket",
    slug: "ticket",
    group: ComponentGroup.Collections,
    description: "A ticket with a perforated stub and a code.",
    thumbnail: loadThumbnail(() => import("./demos/ticket/thumbnail").then((module) => module.TicketThumbnail)),
  },
  {
    name: "Site toolbar",
    slug: "site-toolbar",
    group: ComponentGroup.Collections,
    description: "A site header bar with a brand, links and actions.",
    thumbnail: loadThumbnail(() =>
      import("./demos/site-toolbar/thumbnail").then((module) => module.SiteToolbarThumbnail),
    ),
  },
  {
    name: "Window",
    slug: "window",
    group: ComponentGroup.Collections,
    description: "A desktop window frame with traffic lights and a title.",
    thumbnail: loadThumbnail(() => import("./demos/window/thumbnail").then((module) => module.WindowThumbnail)),
  },
  {
    name: "Alert",
    slug: "alert",
    group: ComponentGroup.Feedback,
    description: "A message box for info, success, warning or error.",
    thumbnail: loadThumbnail(() => import("./demos/alert/thumbnail").then((module) => module.AlertThumbnail)),
  },
  {
    name: "Empty",
    slug: "empty",
    group: ComponentGroup.Feedback,
    description: "A placeholder for a view with no content yet.",
    thumbnail: loadThumbnail(() => import("./demos/empty/thumbnail").then((module) => module.EmptyThumbnail)),
  },
  {
    name: "Meter",
    slug: "meter",
    group: ComponentGroup.Feedback,
    description: "A bar that shows a value inside a known range.",
    thumbnail: loadThumbnail(() => import("./demos/meter/thumbnail").then((module) => module.MeterThumbnail)),
  },
  {
    name: "Progress",
    slug: "progress",
    group: ComponentGroup.Feedback,
    description: "A bar that shows how far a task has moved.",
    thumbnail: loadThumbnail(() => import("./demos/progress/thumbnail").then((module) => module.ProgressThumbnail)),
  },
  {
    name: "Loader",
    slug: "loader",
    group: ComponentGroup.Feedback,
    description: "Twelve loading animations that hold still under Reduce Motion.",
    thumbnail: loadThumbnail(() => import("./demos/loader/thumbnail").then((module) => module.LoaderThumbnail)),
  },
  {
    name: "Skeleton",
    slug: "skeleton",
    group: ComponentGroup.Feedback,
    description: "A soft placeholder shape while content loads.",
    thumbnail: loadThumbnail(() => import("./demos/skeleton/thumbnail").then((module) => module.SkeletonThumbnail)),
  },
  {
    name: "Spinner",
    slug: "spinner",
    group: ComponentGroup.Feedback,
    description: "A spinning loader that stays still under Reduce Motion.",
    thumbnail: loadThumbnail(() => import("./demos/spinner/thumbnail").then((module) => module.SpinnerThumbnail)),
  },
  {
    name: "Toast",
    slug: "toast",
    group: ComponentGroup.Feedback,
    description: "A short message that slides in and dismisses itself.",
    thumbnail: loadThumbnail(() => import("./demos/toast/thumbnail").then((module) => module.ToastThumbnail)),
  },
  {
    name: "Compact month",
    slug: "compact-month",
    group: ComponentGroup.Calendar,
    description: "A small month calendar with soft day tiles and filter chips.",
    thumbnail: loadCalendarThumbnail(ExampleId.CompactMonth),
  },
  {
    name: "Week strip",
    slug: "week-strip",
    group: ComponentGroup.Calendar,
    description: "A pill of seven days with a raised selected tile.",
    thumbnail: loadCalendarThumbnail(ExampleId.WeekStrip),
  },
  {
    name: "Date picker",
    slug: "date-picker",
    group: ComponentGroup.Calendar,
    description: "A date picker with month and year selects and a Confirm button.",
    thumbnail: loadCalendarThumbnail(ExampleId.DatePicker),
  },
  {
    name: "Range picker",
    slug: "range-picker",
    group: ComponentGroup.Calendar,
    description: "Pick a start and an end date and the days between fill.",
    thumbnail: loadCalendarThumbnail(ExampleId.RangePicker),
  },
  {
    name: "Widgets",
    slug: "widgets",
    group: ComponentGroup.Calendar,
    description: "Home screen style calendar widgets on glass.",
    thumbnail: loadCalendarThumbnail(ExampleId.WidgetMedium),
  },
  {
    name: "Desk calendar",
    slug: "desk",
    group: ComponentGroup.Calendar,
    description: "Flip date tiles and binder rings on warm paper.",
    thumbnail: loadCalendarThumbnail(ExampleId.Desk),
  },
  {
    name: "Money calendar",
    slug: "money",
    group: ComponentGroup.Calendar,
    description: "Bills and subscriptions by day, with totals.",
    thumbnail: loadCalendarThumbnail(ExampleId.Money),
  },
  {
    name: "Task agenda",
    slug: "task-agenda",
    group: ComponentGroup.Calendar,
    description: "A week strip over task groups with a floating tab bar.",
    thumbnail: loadCalendarThumbnail(ExampleId.TaskAgenda),
  },
];

export function hrefOf(entry: CatalogEntry) {
  const isCalendar = entry.group === ComponentGroup.Calendar;
  if (isCalendar) {
    return `/docs/calendar/${entry.slug}`;
  }
  return `/docs/components/${entry.slug}`;
}
