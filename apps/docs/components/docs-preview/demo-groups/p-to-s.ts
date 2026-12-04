import type { ComponentType } from "react";

import { PageControlInteractive } from "../demos/page-control/interactive";
import { PageControlPreview } from "../demos/page-control/preview";
import { PageControlUsage } from "../demos/page-control/usage";
import { PaginationEllipsisPages } from "../demos/pagination/ellipsis";
import { PaginationNextLink } from "../demos/pagination/link";
import { PaginationPreview } from "../demos/pagination/preview";
import { PaginationUsage } from "../demos/pagination/usage";
import { PocketCardChips } from "../demos/pocket-card/chips";
import { PocketCardPreview } from "../demos/pocket-card/preview";
import { PocketCardTones } from "../demos/pocket-card/tones";
import { PocketCardUsage } from "../demos/pocket-card/usage";
import { PopoverCloseDemo } from "../demos/popover/close";
import { PopoverPlacement } from "../demos/popover/placement";
import { PopoverPreview } from "../demos/popover/preview";
import { PopoverTooltipStyle } from "../demos/popover/tooltip-style";
import { PopoverUsage } from "../demos/popover/usage";
import { PreviewCardDelay } from "../demos/preview-card/delay";
import { PreviewCardPlacement } from "../demos/preview-card/placement";
import { PreviewCardPreview } from "../demos/preview-card/preview";
import { PreviewCardUsage } from "../demos/preview-card/usage";
import { PriceCardFeatured } from "../demos/price-card/featured";
import { PriceCardLink } from "../demos/price-card/link";
import { PriceCardPreview } from "../demos/price-card/preview";
import { PriceCardUsage } from "../demos/price-card/usage";
import { ProgressFormat } from "../demos/progress/format";
import { ProgressIndeterminate } from "../demos/progress/indeterminate";
import { ProgressPreview } from "../demos/progress/preview";
import { ProgressUsage } from "../demos/progress/usage";
import { RadioGroupControlled } from "../demos/radio-group/controlled";
import { RadioGroupDisabled } from "../demos/radio-group/disabled";
import { RadioGroupError } from "../demos/radio-group/error";
import { RadioGroupPreview } from "../demos/radio-group/preview";
import { RadioGroupUsage } from "../demos/radio-group/usage";
import { ScrollAreaChaining } from "../demos/scroll-area/chaining";
import { ScrollAreaFade } from "../demos/scroll-area/fade";
import { ScrollAreaFill } from "../demos/scroll-area/fill";
import { ScrollAreaGutter } from "../demos/scroll-area/gutter";
import { ScrollAreaPreview } from "../demos/scroll-area/preview";
import { ScrollAreaUsage } from "../demos/scroll-area/usage";
import { ScrollAreaWide } from "../demos/scroll-area/wide";
import { SegmentedControlDisabled } from "../demos/segmented-control/disabled";
import { SegmentedControlPreview } from "../demos/segmented-control/preview";
import { SegmentedControlSizes } from "../demos/segmented-control/sizes";
import { SegmentedControlUsage } from "../demos/segmented-control/usage";
import { SegmentedControlView } from "../demos/segmented-control/view";
import { SelectAssignee } from "../demos/select/assignee";
import { SelectDisabled } from "../demos/select/disabled";
import { SelectGroups } from "../demos/select/groups";
import { SelectInvalid } from "../demos/select/invalid";
import { SelectLabelExample } from "../demos/select/label";
import { SelectMultiple } from "../demos/select/multiple";
import { SelectPlan } from "../demos/select/plan";
import { SelectPreview } from "../demos/select/preview";
import { SelectSizes } from "../demos/select/sizes";
import { SelectSortBy } from "../demos/select/sort-by";
import { SelectTimezone } from "../demos/select/timezone";
import { SelectUsage } from "../demos/select/usage";
import { SeparatorPreview } from "../demos/separator/preview";
import { SeparatorUsage } from "../demos/separator/usage";
import { SeparatorVertical } from "../demos/separator/vertical";
import { SheetFooterExample } from "../demos/sheet/footer";
import { SheetInset } from "../demos/sheet/inset";
import { SheetPreview } from "../demos/sheet/preview";
import { SheetSides } from "../demos/sheet/sides";
import { SheetUsage } from "../demos/sheet/usage";
import { SidebarIcon } from "../demos/sidebar/icon";
import { SidebarPreview } from "../demos/sidebar/preview";
import { SidebarSubmenu } from "../demos/sidebar/submenu";
import { SidebarUsage } from "../demos/sidebar/usage";
import { SiteToolbarCurrent } from "../demos/site-toolbar/current";
import { SiteToolbarLinkDemo } from "../demos/site-toolbar/link";
import { SiteToolbarPreview } from "../demos/site-toolbar/preview";
import { SiteToolbarUsage } from "../demos/site-toolbar/usage";
import { SkeletonPreview } from "../demos/skeleton/preview";
import { SkeletonShapes } from "../demos/skeleton/shapes";
import { SkeletonUsage } from "../demos/skeleton/usage";
import { SliderPreview } from "../demos/slider/preview";
import { SliderRange } from "../demos/slider/range";
import { SliderRtl } from "../demos/slider/rtl";
import { SliderUsage } from "../demos/slider/usage";
import { SpinnerPending } from "../demos/spinner/pending";
import { SpinnerPreview } from "../demos/spinner/preview";
import { SpinnerSizes } from "../demos/spinner/sizes";
import { SpinnerUsage } from "../demos/spinner/usage";
import { StatusBadgeIcons } from "../demos/status-badge/icons";
import { StatusBadgePreview } from "../demos/status-badge/preview";
import { StatusBadgeTones } from "../demos/status-badge/tones";
import { StatusBadgeUsage } from "../demos/status-badge/usage";
import { StickyNoteLongText } from "../demos/sticky-note/long-text";
import { StickyNotePreview } from "../demos/sticky-note/preview";
import { StickyNoteUsage } from "../demos/sticky-note/usage";
import { SwitchControlled } from "../demos/switch/controlled";
import { SwitchPreview } from "../demos/switch/preview";
import { SwitchSizes } from "../demos/switch/sizes";
import { SwitchStates } from "../demos/switch/states";
import { SwitchUsage } from "../demos/switch/usage";

export const demosPToS = {
  "page-control/interactive": PageControlInteractive,
  "page-control/preview": PageControlPreview,
  "page-control/usage": PageControlUsage,
  "pagination/ellipsis": PaginationEllipsisPages,
  "pagination/link": PaginationNextLink,
  "pagination/preview": PaginationPreview,
  "pagination/usage": PaginationUsage,
  "pocket-card/chips": PocketCardChips,
  "pocket-card/preview": PocketCardPreview,
  "pocket-card/tones": PocketCardTones,
  "pocket-card/usage": PocketCardUsage,
  "popover/close": PopoverCloseDemo,
  "popover/placement": PopoverPlacement,
  "popover/preview": PopoverPreview,
  "popover/tooltip-style": PopoverTooltipStyle,
  "popover/usage": PopoverUsage,
  "preview-card/delay": PreviewCardDelay,
  "preview-card/placement": PreviewCardPlacement,
  "preview-card/preview": PreviewCardPreview,
  "preview-card/usage": PreviewCardUsage,
  "price-card/featured": PriceCardFeatured,
  "price-card/link": PriceCardLink,
  "price-card/preview": PriceCardPreview,
  "price-card/usage": PriceCardUsage,
  "progress/format": ProgressFormat,
  "progress/indeterminate": ProgressIndeterminate,
  "progress/preview": ProgressPreview,
  "progress/usage": ProgressUsage,
  "radio-group/controlled": RadioGroupControlled,
  "radio-group/disabled": RadioGroupDisabled,
  "radio-group/error": RadioGroupError,
  "radio-group/preview": RadioGroupPreview,
  "radio-group/usage": RadioGroupUsage,
  "scroll-area/chaining": ScrollAreaChaining,
  "scroll-area/fade": ScrollAreaFade,
  "scroll-area/fill": ScrollAreaFill,
  "scroll-area/gutter": ScrollAreaGutter,
  "scroll-area/preview": ScrollAreaPreview,
  "scroll-area/usage": ScrollAreaUsage,
  "scroll-area/wide": ScrollAreaWide,
  "segmented-control/disabled": SegmentedControlDisabled,
  "segmented-control/preview": SegmentedControlPreview,
  "segmented-control/sizes": SegmentedControlSizes,
  "segmented-control/usage": SegmentedControlUsage,
  "segmented-control/view": SegmentedControlView,
  "select/assignee": SelectAssignee,
  "select/disabled": SelectDisabled,
  "select/groups": SelectGroups,
  "select/invalid": SelectInvalid,
  "select/label": SelectLabelExample,
  "select/multiple": SelectMultiple,
  "select/plan": SelectPlan,
  "select/preview": SelectPreview,
  "select/sizes": SelectSizes,
  "select/sort-by": SelectSortBy,
  "select/timezone": SelectTimezone,
  "select/usage": SelectUsage,
  "separator/preview": SeparatorPreview,
  "separator/usage": SeparatorUsage,
  "separator/vertical": SeparatorVertical,
  "sheet/footer": SheetFooterExample,
  "sheet/inset": SheetInset,
  "sheet/preview": SheetPreview,
  "sheet/sides": SheetSides,
  "sheet/usage": SheetUsage,
  "sidebar/icon": SidebarIcon,
  "sidebar/preview": SidebarPreview,
  "sidebar/submenu": SidebarSubmenu,
  "sidebar/usage": SidebarUsage,
  "site-toolbar/current": SiteToolbarCurrent,
  "site-toolbar/link": SiteToolbarLinkDemo,
  "site-toolbar/preview": SiteToolbarPreview,
  "site-toolbar/usage": SiteToolbarUsage,
  "skeleton/preview": SkeletonPreview,
  "skeleton/shapes": SkeletonShapes,
  "skeleton/usage": SkeletonUsage,
  "slider/preview": SliderPreview,
  "slider/range": SliderRange,
  "slider/rtl": SliderRtl,
  "slider/usage": SliderUsage,
  "spinner/pending": SpinnerPending,
  "spinner/preview": SpinnerPreview,
  "spinner/sizes": SpinnerSizes,
  "spinner/usage": SpinnerUsage,
  "status-badge/icons": StatusBadgeIcons,
  "status-badge/preview": StatusBadgePreview,
  "status-badge/tones": StatusBadgeTones,
  "status-badge/usage": StatusBadgeUsage,
  "sticky-note/long-text": StickyNoteLongText,
  "sticky-note/preview": StickyNotePreview,
  "sticky-note/usage": StickyNoteUsage,
  "switch/controlled": SwitchControlled,
  "switch/preview": SwitchPreview,
  "switch/sizes": SwitchSizes,
  "switch/states": SwitchStates,
  "switch/usage": SwitchUsage,
} satisfies Record<string, ComponentType>;
