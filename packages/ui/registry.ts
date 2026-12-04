import type { Registry, RegistryItem } from "shadcn/schema";

import { readSelectionDeclarations } from "./src/tokens/css";

type ItemDetails = {
  name: string;
  description: string;
  dependencies?: string[];
  registryDependencies?: string[];
};

type TactileDetails = ItemDetails & {
  folder?: string;
  files: string[];
};

const registryNamespace = "@cutecode";

const baseUi = "@base-ui/react";
const solarIcons = "@solar-icons/react";
const classVariance = "class-variance-authority";
const tailwindVariants = "tailwind-variants";
const motion = "motion";

function toRegistryNames(names: string[]) {
  return names.map((name) => `${registryNamespace}/${name}`);
}

function component({ name, description, dependencies = [], registryDependencies = [] }: ItemDetails): RegistryItem {
  return {
    name,
    type: "registry:ui",
    description,
    dependencies,
    registryDependencies: toRegistryNames(["style", "utils", ...registryDependencies]),
    files: [{ path: `src/components/${name}.tsx`, type: "registry:ui" }],
  };
}

function tactile({
  name,
  folder = name,
  files,
  description,
  dependencies = [],
  registryDependencies = [],
}: TactileDetails): RegistryItem {
  return {
    name,
    type: "registry:component",
    description,
    dependencies,
    registryDependencies: toRegistryNames(["style", ...registryDependencies]),
    files: files.map((file) => ({ path: `src/tactile/${folder}/${file}`, type: "registry:component" })),
  };
}

function readThemeRules() {
  const { light, dark } = readSelectionDeclarations();
  return { ":root": Object.fromEntries(light), ".dark": Object.fromEntries(dark) };
}

const tactileFiles = ["index.tsx", "style.ts"];

const baseItems: RegistryItem[] = [
  {
    name: "style",
    type: "registry:theme",
    description: "CuteCode tokens, theme, utilities and base styles for Tailwind CSS v4.",
    css: { '@import "./cutecode.css"': {}, ...readThemeRules() },
    files: [{ path: "src/styles/globals.css", type: "registry:file", target: "app/cutecode.css" }],
  },
  {
    name: "utils",
    type: "registry:lib",
    description: "The cn helper with tailwind-merge tuned for CuteCode tokens.",
    dependencies: ["clsx", "tailwind-merge"],
    files: [{ path: "src/lib/cn.ts", type: "registry:lib" }],
  },
  {
    name: "use-media-query",
    type: "registry:lib",
    description: "A hook that tracks a CSS media query, false on the server.",
    files: [{ path: "src/lib/use-media-query.ts", type: "registry:lib" }],
  },
  {
    name: "sidebar-cookie",
    type: "registry:lib",
    description: "Reads and writes the sidebar open state cookie.",
    files: [{ path: "src/lib/sidebar-cookie.ts", type: "registry:lib" }],
  },
  {
    name: "use-sidebar-shortcut",
    type: "registry:hook",
    description: "A hook that toggles the sidebar on Cmd or Ctrl plus B.",
    files: [{ path: "src/hooks/use-sidebar-shortcut.ts", type: "registry:hook" }],
  },
  {
    name: "sidebar-context",
    type: "registry:lib",
    description: "The sidebar open state, context and useSidebar hook.",
    registryDependencies: toRegistryNames(["sidebar-cookie", "use-media-query", "use-sidebar-shortcut"]),
    files: [{ path: "src/lib/sidebar-context.ts", type: "registry:lib" }],
  },
  {
    name: "chat-scroll",
    type: "registry:lib",
    description: "A hook that keeps a chat log pinned to the newest message.",
    files: [{ path: "src/lib/chat-scroll.ts", type: "registry:lib" }],
  },
  {
    name: "chat-preview",
    type: "registry:lib",
    description: "Splits a long chat message into a preview and the rest.",
    files: [{ path: "src/lib/chat-preview.ts", type: "registry:lib" }],
  },
  {
    name: "composer-query",
    type: "registry:lib",
    description: "Finds the mention query at the caret and maps composer keys to actions.",
    files: [{ path: "src/lib/composer-query.ts", type: "registry:lib" }],
  },
  {
    name: "composer-editor",
    type: "registry:lib",
    description: "The state, keys and mention picking behind Composer.",
    registryDependencies: toRegistryNames(["composer-query"]),
    files: [{ path: "src/lib/composer-editor.ts", type: "registry:lib" }],
  },
  {
    name: "motion-tokens",
    type: "registry:lib",
    description: "Shared spring and fade transitions for motion.",
    dependencies: [motion],
    files: [{ path: "src/tokens/motion.ts", type: "registry:lib" }],
  },
  {
    name: "state-classes",
    type: "registry:ui",
    description: "Shared focus, invalid and disabled state classes for controls.",
    files: [{ path: "src/components/state-classes.ts", type: "registry:ui" }],
  },
  {
    name: "popup-classes",
    type: "registry:ui",
    description: "Shared surface and motion classes for popups and menus.",
    files: [{ path: "src/components/popup-classes.ts", type: "registry:ui" }],
  },
  {
    name: "combobox-classes",
    type: "registry:ui",
    description: "Item, chip and popup classes for Combobox.",
    files: [{ path: "src/components/combobox-classes.ts", type: "registry:ui" }],
  },
  {
    name: "combobox-chips",
    type: "registry:ui",
    description: "Chips, chip and chips input parts for a multiple Combobox.",
    dependencies: [baseUi, solarIcons],
    registryDependencies: toRegistryNames(["style", "utils", "combobox-classes", "state-classes"]),
    files: [{ path: "src/components/combobox-chips.tsx", type: "registry:ui" }],
  },
  {
    name: "menu-classes",
    type: "registry:ui",
    description: "Item, popup and switch classes shared by Menu, Context Menu and Drawer.",
    files: [{ path: "src/components/menu-classes.ts", type: "registry:ui" }],
  },
  {
    name: "drawer-classes",
    type: "registry:ui",
    description: "Position, variant, part and menu classes for Drawer.",
    dependencies: [baseUi],
    registryDependencies: toRegistryNames(["utils"]),
    files: [{ path: "src/components/drawer-classes.ts", type: "registry:ui" }],
  },
  {
    name: "frame-classes",
    type: "registry:ui",
    description: "Tray, panel, header and footer classes shared by Frame and Card.",
    files: [{ path: "src/components/frame-classes.ts", type: "registry:ui" }],
  },
  {
    name: "segment-sizes",
    type: "registry:ui",
    description: "Size classes shared by segmented tabs and toggle groups.",
    files: [{ path: "src/components/segment-sizes.ts", type: "registry:ui" }],
  },
  {
    name: "segment-thumb",
    type: "registry:ui",
    description: "The sliding thumb shared by toggle groups and segmented controls.",
    dependencies: [motion],
    registryDependencies: toRegistryNames(["motion-tokens"]),
    files: [{ path: "src/components/segment-thumb.tsx", type: "registry:ui" }],
  },
];

const componentItems: RegistryItem[] = [
  component({
    name: "accordion",
    description: "Stacked panels that expand and collapse one section at a time.",
    dependencies: [baseUi, solarIcons],
  }),
  component({
    name: "alert-dialog",
    description: "A modal dialog that asks the user to confirm an action.",
    dependencies: [baseUi],
  }),
  component({
    name: "alert",
    description: "A callout for important messages with tone variants.",
    dependencies: [classVariance],
  }),
  component({
    name: "autocomplete",
    description: "A text input that suggests matching options as you type.",
    dependencies: [baseUi, solarIcons],
    registryDependencies: ["input", "input-group", "popup-classes", "scroll-area"],
  }),
  component({
    name: "avatar",
    description: "A user image with a fallback for initials, and an overlapping group.",
    dependencies: [baseUi],
  }),
  component({
    name: "badge",
    description: "A small label for status, counts or tags.",
    dependencies: [baseUi, classVariance],
    registryDependencies: ["state-classes"],
  }),
  {
    name: "brand-icon",
    type: "registry:ui",
    description: "Logos for popular brands as inline SVG icons.",
    registryDependencies: toRegistryNames(["style"]),
    files: [{ path: "src/components/brand-icon.tsx", type: "registry:ui" }],
  },
  component({
    name: "breadcrumb",
    description: "A trail of links that shows where the current page sits.",
    dependencies: [baseUi, solarIcons],
  }),
  component({
    name: "button",
    description: "A button with variants, sizes and a loading state.",
    dependencies: [baseUi, classVariance],
    registryDependencies: ["spinner", "state-classes"],
  }),
  component({
    name: "card",
    description: "A surface that groups related content and actions.",
    dependencies: [baseUi],
    registryDependencies: ["frame-classes"],
  }),
  component({
    name: "chat",
    description: "Messages, bubbles, reactions, replies and delivery states for a chat.",
    dependencies: [baseUi, solarIcons, motion],
    registryDependencies: [
      "button",
      "chat-preview",
      "chat-scroll",
      "collapsible",
      "empty",
      "loader",
      "popover",
      "scroll-area",
      "skeleton",
      "toggle",
      "tooltip",
    ],
  }),
  component({
    name: "checkbox",
    description: "A box the user ticks to turn an option on or off.",
    dependencies: [baseUi, solarIcons],
    registryDependencies: ["state-classes"],
  }),
  component({
    name: "checkbox-group",
    description: "Groups checkboxes and lets a parent box select them all.",
    dependencies: [baseUi],
    registryDependencies: ["checkbox"],
  }),
  component({
    name: "collapsible",
    description: "A panel that opens and closes from a trigger.",
    dependencies: [baseUi],
  }),
  component({
    name: "combobox",
    description: "A searchable select that filters options as you type.",
    dependencies: [baseUi, solarIcons],
    registryDependencies: [
      "combobox-chips",
      "combobox-classes",
      "input",
      "input-group",
      "popup-classes",
      "scroll-area",
    ],
  }),
  component({
    name: "command",
    description: "A searchable list of commands, inline or in a dialog.",
    dependencies: [solarIcons, baseUi],
    registryDependencies: ["autocomplete", "dialog", "kbd"],
  }),
  component({
    name: "composer",
    description: "A message box that grows, sends on Enter and suggests mentions.",
    dependencies: [baseUi, solarIcons],
    registryDependencies: ["button", "composer-editor", "popup-classes", "state-classes"],
  }),
  component({
    name: "context-menu",
    description: "A menu of actions that opens on right click or long press.",
    dependencies: [baseUi],
    registryDependencies: ["menu", "popup-classes"],
  }),
  component({
    name: "dialog",
    description: "A modal window for focused tasks over the page.",
    dependencies: [baseUi, solarIcons],
    registryDependencies: ["button", "scroll-area"],
  }),
  component({
    name: "drawer",
    description: "A panel that slides in from the screen edge, built for phones.",
    dependencies: [baseUi, solarIcons],
    registryDependencies: ["button", "drawer-classes", "drawer-menu", "scroll-area"],
  }),
  component({
    name: "drawer-menu",
    description: "Menu rows, checkboxes and radios sized for a phone drawer.",
    dependencies: [baseUi, solarIcons],
    registryDependencies: ["drawer-classes", "menu-classes", "state-classes"],
  }),
  component({
    name: "empty",
    description: "A placeholder for screens with no content yet.",
    dependencies: [baseUi, classVariance],
  }),
  component({
    name: "field",
    description: "Label, control, description and error wired together.",
    dependencies: [baseUi],
  }),
  component({
    name: "fieldset",
    description: "Groups related fields under one legend.",
    dependencies: [baseUi],
  }),
  component({ name: "form", description: "A form that shows field errors from validation.", dependencies: [baseUi] }),
  component({
    name: "frame",
    description: "A muted tray that groups panels under one header and footer.",
    dependencies: [baseUi],
    registryDependencies: ["frame-classes"],
  }),
  component({
    name: "group",
    description: "Joins buttons and inputs into one connected control.",
    dependencies: [baseUi, classVariance],
    registryDependencies: ["separator"],
  }),
  component({
    name: "input",
    description: "A single line text field.",
    dependencies: [baseUi, classVariance],
    registryDependencies: ["state-classes"],
  }),
  component({
    name: "input-group",
    description: "An input or textarea with icons, text and buttons inside its border.",
    dependencies: [baseUi, classVariance],
    registryDependencies: ["button", "input", "state-classes", "textarea"],
  }),
  component({ name: "kbd", description: "Shows a keyboard key or shortcut." }),
  component({ name: "label", description: "A text label for a form control.", dependencies: [baseUi] }),
  {
    name: "loader-ring",
    type: "registry:ui",
    description: "The ring shared by Loader and Spinner.",
    dependencies: [motion],
    registryDependencies: toRegistryNames(["style"]),
    files: [{ path: "src/components/loader-ring.tsx", type: "registry:ui" }],
  },
  {
    name: "loader-settings",
    type: "registry:ui",
    description: "The variants, sizes and motion loops behind Loader.",
    dependencies: [motion],
    registryDependencies: toRegistryNames(["loader-ring"]),
    files: [{ path: "src/components/loader-settings.ts", type: "registry:ui" }],
  },
  component({
    name: "loader",
    description: "Twelve loading animations that hold still under Reduce Motion.",
    dependencies: [solarIcons, motion],
    registryDependencies: ["loader-ring", "loader-settings"],
  }),
  component({
    name: "menu",
    description: "A dropdown list of actions opened from a trigger.",
    dependencies: [baseUi, solarIcons],
    registryDependencies: ["menu-classes", "popup-classes"],
  }),
  component({ name: "meter", description: "A bar that shows a value within a known range.", dependencies: [baseUi] }),
  component({
    name: "number-field",
    description: "A number input with steppers that stays between a min and a max.",
    dependencies: [baseUi, solarIcons],
    registryDependencies: ["state-classes"],
  }),
  component({
    name: "otp-field",
    description: "Separate boxes for typing a one-time code.",
    dependencies: [baseUi],
    registryDependencies: ["separator", "state-classes"],
  }),
  component({
    name: "pagination",
    description: "Links to step through pages of results.",
    dependencies: [baseUi, classVariance, solarIcons],
    registryDependencies: ["button"],
  }),
  component({
    name: "popover",
    description: "A floating panel anchored to a trigger.",
    dependencies: [baseUi],
    registryDependencies: ["popup-classes"],
  }),
  component({
    name: "preview-card",
    description: "A card that previews a link when the user hovers or focuses it.",
    dependencies: [baseUi],
    registryDependencies: ["popup-classes"],
  }),
  component({
    name: "progress",
    description: "A bar that shows how far a task has moved toward done.",
    dependencies: [baseUi, motion],
    registryDependencies: ["meter"],
  }),
  component({
    name: "radio-group",
    description: "A set of options where only one can be picked.",
    dependencies: [baseUi],
    registryDependencies: ["state-classes"],
  }),
  component({ name: "scroll-area", description: "A scroll container with styled scrollbars.", dependencies: [baseUi] }),
  component({
    name: "segmented-control",
    description: "A row of segments for picking one value, with a sliding thumb.",
    dependencies: [baseUi],
    registryDependencies: ["segment-sizes", "segment-thumb", "state-classes"],
  }),
  component({
    name: "select",
    description: "A dropdown for picking one value from a list.",
    dependencies: [baseUi, solarIcons, classVariance],
    registryDependencies: ["popup-classes", "state-classes"],
  }),
  component({ name: "separator", description: "A thin line that divides content.", dependencies: [baseUi] }),
  component({
    name: "sheet",
    description: "A dialog that slides in from a side of the screen.",
    dependencies: [baseUi, solarIcons],
    registryDependencies: ["button", "scroll-area"],
  }),
  component({
    name: "sidebar",
    description: "A collapsible app sidebar that becomes a left drawer on phones.",
    dependencies: [baseUi, solarIcons],
    registryDependencies: ["button", "drawer", "input", "scroll-area", "separator", "sidebar-context", "sidebar-menu"],
  }),
  component({
    name: "sidebar-menu",
    description: "Groups, menus, actions and badges for the sidebar.",
    dependencies: [baseUi],
    registryDependencies: ["sidebar-context", "skeleton", "state-classes", "tooltip"],
  }),
  component({ name: "skeleton", description: "A placeholder shape shown while content loads." }),
  component({
    name: "slider",
    description: "A track and thumb for picking a value or a range.",
    dependencies: [baseUi],
  }),
  {
    name: "spinner",
    type: "registry:ui",
    description: "The Loader ring in the text color, for pending work.",
    dependencies: [motion],
    registryDependencies: toRegistryNames(["style", "loader-ring"]),
    files: [{ path: "src/components/spinner.tsx", type: "registry:ui" }],
  },
  component({
    name: "switch",
    description: "A toggle that turns a setting on or off.",
    dependencies: [baseUi, classVariance],
    registryDependencies: ["state-classes"],
  }),
  component({
    name: "table",
    description: "Rows and columns for structured data.",
    dependencies: [baseUi],
  }),
  component({
    name: "tabs",
    description: "Switch between panels of related content.",
    dependencies: [baseUi, classVariance],
    registryDependencies: ["segment-sizes"],
  }),
  component({
    name: "textarea",
    description: "A multi-line text field.",
    dependencies: [baseUi],
    registryDependencies: ["state-classes"],
  }),
  component({
    name: "toast",
    description: "Short messages that stack in a corner and fade away.",
    dependencies: [baseUi, solarIcons],
    registryDependencies: ["button", "spinner"],
  }),
  component({
    name: "toggle-group",
    description: "A segmented set of toggles with a sliding indicator.",
    dependencies: [baseUi, classVariance],
    registryDependencies: ["segment-sizes", "segment-thumb", "separator", "toggle"],
  }),
  component({
    name: "toggle",
    description: "A button that stays pressed or unpressed.",
    dependencies: [baseUi, classVariance],
    registryDependencies: ["spinner", "state-classes"],
  }),
  component({
    name: "toolbar",
    description: "A row of buttons and controls with arrow key focus.",
    dependencies: [baseUi, classVariance],
    registryDependencies: ["spinner", "state-classes"],
  }),
  component({ name: "tooltip", description: "A short hint shown on hover or focus.", dependencies: [baseUi] }),
];

const blockItems: RegistryItem[] = [
  {
    name: "chat-demo",
    type: "registry:block",
    description: "A direct message screen with Chat and Composer.",
    registryDependencies: toRegistryNames(["style", "avatar", "chat", "chat-scroll", "composer"]),
    files: [{ path: "src/blocks/chat-demo.tsx", type: "registry:component" }],
  },
];

const tactileItems: RegistryItem[] = [
  {
    name: "tone",
    type: "registry:component",
    description: "The Tone enum shared by tactile parts.",
    files: [{ path: "src/tactile/tone/index.ts", type: "registry:component" }],
  },
  tactile({
    name: "app-icon",
    files: tactileFiles,
    description: "A rounded app icon tile with a glyph and tone.",
    dependencies: [solarIcons, tailwindVariants],
    registryDependencies: ["tone"],
  }),
  tactile({
    name: "avatar-stack",
    files: tactileFiles,
    description: "Overlapping avatars with an overflow count.",
    dependencies: [tailwindVariants],
    registryDependencies: ["avatar", "tone"],
  }),
  tactile({
    name: "button-pair",
    files: tactileFiles,
    description: "Two side by side actions, primary and secondary.",
    dependencies: [tailwindVariants],
  }),
  tactile({
    name: "card-stack",
    files: ["index.tsx", "order.ts", "style.ts"],
    description: "Pocket cards fanned in a stack you can cycle through.",
    dependencies: [motion, tailwindVariants],
    registryDependencies: ["motion-tokens", "pocket-card"],
  }),
  tactile({
    name: "chip",
    files: tactileFiles,
    description: "A small pill with an icon and label.",
    dependencies: [solarIcons, tailwindVariants],
    registryDependencies: ["tone"],
  }),
  tactile({
    name: "code-block",
    files: tactileFiles,
    description: "A framed block for showing code.",
    dependencies: [tailwindVariants],
  }),
  tactile({
    name: "folder",
    files: ["index.tsx", "peek.ts", "style.ts"],
    description: "A folder that opens to peek at the items inside.",
    dependencies: [motion, tailwindVariants],
    registryDependencies: ["motion-tokens", "tone"],
  }),
  tactile({
    name: "folder-badge",
    files: ["index.tsx", "style.ts", "tally.ts"],
    description: "An animated count badge for folders.",
    dependencies: [motion, tailwindVariants],
    registryDependencies: ["motion-tokens"],
  }),
  tactile({
    name: "folder-items",
    files: tactileFiles,
    description: "Items that rise out of an open folder.",
    dependencies: [motion, tailwindVariants],
    registryDependencies: ["folder", "motion-tokens"],
  }),
  tactile({
    name: "folder-sticker",
    files: ["index.tsx", "sticker-motion.tsx", "style.ts"],
    description: "A sticker that clips onto a folder.",
    dependencies: [motion, solarIcons, tailwindVariants],
    registryDependencies: ["app-icon", "folder", "motion-tokens", "tone"],
  }),
  tactile({
    name: "install-command",
    files: ["constants.ts", "index.tsx", "style.ts"],
    description: "A package manager switcher with a copyable install command.",
    dependencies: [motion, solarIcons, tailwindVariants],
    registryDependencies: ["button", "toggle-group"],
  }),
  tactile({
    name: "list-group",
    files: tactileFiles,
    description: "Grouped rows with titles, values and chevrons, like iOS settings.",
    dependencies: [baseUi, solarIcons, tailwindVariants],
    registryDependencies: ["tone"],
  }),
  tactile({
    name: "notification",
    files: tactileFiles,
    description: "A notification card with app icon, title and time.",
    dependencies: [solarIcons, tailwindVariants],
    registryDependencies: ["app-icon", "tone"],
  }),
  tactile({
    name: "notification-stack",
    files: tactileFiles,
    description: "Notifications stacked with depth.",
    dependencies: [tailwindVariants],
    registryDependencies: ["notification"],
  }),
  tactile({
    name: "orbit",
    files: tactileFiles,
    description: "App icons circling a center on rings.",
    dependencies: [solarIcons, tailwindVariants],
    registryDependencies: ["app-icon", "tone"],
  }),
  tactile({
    name: "page-control",
    files: tactileFiles,
    description: "Dots that show and change the current page.",
    dependencies: [motion, tailwindVariants],
    registryDependencies: ["motion-tokens"],
  }),
  tactile({
    name: "pocket-card",
    files: tactileFiles,
    description: "A wallet style card with a chip and label.",
    dependencies: [tailwindVariants],
    registryDependencies: ["chip", "tone"],
  }),
  tactile({
    name: "price-card",
    files: tactileFiles,
    description: "A pricing plan card with amount, features and action.",
    dependencies: [baseUi, solarIcons, tailwindVariants],
    registryDependencies: ["button", "chip", "tone"],
  }),
  tactile({
    name: "status-badge",
    files: tactileFiles,
    description: "A badge that shows a status with an icon.",
    dependencies: [solarIcons, tailwindVariants],
    registryDependencies: ["tone"],
  }),
  tactile({
    name: "sticky-note",
    files: tactileFiles,
    description: "A paper sticky note for short text.",
    dependencies: [tailwindVariants],
  }),
  tactile({
    name: "tab-bar",
    files: tactileFiles,
    description: "A bottom tab bar for phone layouts.",
    dependencies: [baseUi, solarIcons, tailwindVariants],
  }),
  tactile({
    name: "ticket",
    files: tactileFiles,
    description: "A ticket shaped card with a perforated edge.",
    dependencies: [tailwindVariants],
    registryDependencies: ["tone"],
  }),
  tactile({
    name: "site-toolbar",
    files: tactileFiles,
    description: "A floating glass toolbar for site navigation.",
    dependencies: [baseUi, tailwindVariants],
  }),
  tactile({
    name: "window",
    files: tactileFiles,
    description: "A desktop app window frame with traffic lights.",
    dependencies: [tailwindVariants],
  }),
];

export const registry = {
  name: "cutecode",
  homepage: "https://cuteui.dev",
  items: [...baseItems, ...componentItems, ...blockItems, ...tactileItems],
} satisfies Registry;
