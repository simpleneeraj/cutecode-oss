import type { ComponentType } from "react";

import { PageControlGallery } from "../demos/page-control/gallery";
import { PageControlInteractive } from "../demos/page-control/interactive";
import { PageControlOnboarding } from "../demos/page-control/onboarding";
import { PageControlPreview } from "../demos/page-control/preview";
import { PageControlUsage } from "../demos/page-control/usage";
import { PageControlWeather } from "../demos/page-control/weather";
import { PaginationCompact } from "../demos/pagination/compact";
import { PaginationEllipsisPages } from "../demos/pagination/ellipsis";
import { PaginationJumpToPage } from "../demos/pagination/jump-to-page";
import { PaginationNextLink } from "../demos/pagination/link";
import { PaginationPreview } from "../demos/pagination/preview";
import { PaginationTableFooter } from "../demos/pagination/table-footer";
import { PaginationUsage } from "../demos/pagination/usage";
import { PocketCardChips } from "../demos/pocket-card/chips";
import { PocketCardLearningPaths } from "../demos/pocket-card/learning-paths";
import { PocketCardNewCollection } from "../demos/pocket-card/new-collection";
import { PocketCardPreview } from "../demos/pocket-card/preview";
import { PocketCardSnippetLibrary } from "../demos/pocket-card/snippet-library";
import { PocketCardTones } from "../demos/pocket-card/tones";
import { PocketCardUsage } from "../demos/pocket-card/usage";
import { PopoverCloseDemo } from "../demos/popover/close";
import { PopoverFeedback } from "../demos/popover/feedback";
import { PopoverFilters } from "../demos/popover/filters";
import { PopoverPlacement } from "../demos/popover/placement";
import { PopoverPreview } from "../demos/popover/preview";
import { PopoverSnooze } from "../demos/popover/snooze";
import { PopoverTooltipStyle } from "../demos/popover/tooltip-style";
import { PopoverUsage } from "../demos/popover/usage";
import { PreviewCardDelay } from "../demos/preview-card/delay";
import { PreviewCardDependencies } from "../demos/preview-card/dependencies";
import { PreviewCardPlacement } from "../demos/preview-card/placement";
import { PreviewCardPreview } from "../demos/preview-card/preview";
import { PreviewCardUsage } from "../demos/preview-card/usage";
import { PreviewCardUser } from "../demos/preview-card/user";
import { PriceCardCurrentPlan } from "../demos/price-card/current-plan";
import { PriceCardFeatured } from "../demos/price-card/featured";
import { PriceCardLink } from "../demos/price-card/link";
import { PriceCardPreview } from "../demos/price-card/preview";
import { PriceCardPricingPage } from "../demos/price-card/pricing-page";
import { PriceCardSeats } from "../demos/price-card/seats";
import { PriceCardUsage } from "../demos/price-card/usage";
import { ProgressExport } from "../demos/progress/export";
import { ProgressFormat } from "../demos/progress/format";
import { ProgressIndeterminate } from "../demos/progress/indeterminate";
import { ProgressPreview } from "../demos/progress/preview";
import { ProgressSetupSteps } from "../demos/progress/setup-steps";
import { ProgressUploadList } from "../demos/progress/upload-list";
import { ProgressUsage } from "../demos/progress/usage";
import { RadioGroupAppearance } from "../demos/radio-group/appearance";
import { RadioGroupCancelReason } from "../demos/radio-group/cancel-reason";
import { RadioGroupControlled } from "../demos/radio-group/controlled";
import { RadioGroupDelivery } from "../demos/radio-group/delivery";
import { RadioGroupDisabled } from "../demos/radio-group/disabled";
import { RadioGroupError } from "../demos/radio-group/error";
import { RadioGroupPlan } from "../demos/radio-group/plan";
import { RadioGroupPreview } from "../demos/radio-group/preview";
import { RadioGroupUsage } from "../demos/radio-group/usage";
import { ScrollAreaChaining } from "../demos/scroll-area/chaining";
import { ScrollAreaFade } from "../demos/scroll-area/fade";
import { ScrollAreaFill } from "../demos/scroll-area/fill";
import { ScrollAreaFilterStrip } from "../demos/scroll-area/filter-strip";
import { ScrollAreaGutter } from "../demos/scroll-area/gutter";
import { ScrollAreaNotifications } from "../demos/scroll-area/notifications";
import { ScrollAreaPreview } from "../demos/scroll-area/preview";
import { ScrollAreaReleaseNotes } from "../demos/scroll-area/release-notes";
import { ScrollAreaTerms } from "../demos/scroll-area/terms";
import { ScrollAreaUsage } from "../demos/scroll-area/usage";
import { ScrollAreaWide } from "../demos/scroll-area/wide";
import { SegmentedControlAppearance } from "../demos/segmented-control/appearance";
import { SegmentedControlBillingPeriod } from "../demos/segmented-control/billing-period";
import { SegmentedControlChartRange } from "../demos/segmented-control/chart-range";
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
import { SeparatorOrderSummary } from "../demos/separator/order-summary";
import { SeparatorPostMeta } from "../demos/separator/post-meta";
import { SeparatorPreview } from "../demos/separator/preview";
import { SeparatorSettingsList } from "../demos/separator/settings-list";
import { SeparatorSignInDivider } from "../demos/separator/sign-in-divider";
import { SeparatorUsage } from "../demos/separator/usage";
import { SeparatorVertical } from "../demos/separator/vertical";
import { SheetCart } from "../demos/sheet/cart";
import { SheetFooterExample } from "../demos/sheet/footer";
import { SheetInset } from "../demos/sheet/inset";
import { SheetNavigation } from "../demos/sheet/navigation";
import { SheetNotifications } from "../demos/sheet/notifications";
import { SheetPreview } from "../demos/sheet/preview";
import { SheetSides } from "../demos/sheet/sides";
import { SheetTaskDetails } from "../demos/sheet/task-details";
import { SheetUsage } from "../demos/sheet/usage";
import { SidebarAppShell } from "../demos/sidebar/app-shell";
import { SidebarIcon } from "../demos/sidebar/icon";
import { SidebarMenuActions } from "../demos/sidebar/menu-actions";
import { SidebarMobileDrawer } from "../demos/sidebar/mobile-drawer";
import { SidebarPreview } from "../demos/sidebar/preview";
import { SidebarSubmenu } from "../demos/sidebar/submenu";
import { SidebarUsage } from "../demos/sidebar/usage";
import { SidebarUserMenu } from "../demos/sidebar/user-menu";
import { SiteToolbarAccount } from "../demos/site-toolbar/account";
import { SiteToolbarCurrent } from "../demos/site-toolbar/current";
import { SiteToolbarDocsSite } from "../demos/site-toolbar/docs-site";
import { SiteToolbarLinkDemo } from "../demos/site-toolbar/link";
import { SiteToolbarMobileMenu } from "../demos/site-toolbar/mobile-menu";
import { SiteToolbarPreview } from "../demos/site-toolbar/preview";
import { SiteToolbarUsage } from "../demos/site-toolbar/usage";
import { SkeletonFeed } from "../demos/skeleton/feed";
import { SkeletonPreview } from "../demos/skeleton/preview";
import { SkeletonProducts } from "../demos/skeleton/products";
import { SkeletonProfile } from "../demos/skeleton/profile";
import { SkeletonSettings } from "../demos/skeleton/settings";
import { SkeletonShapes } from "../demos/skeleton/shapes";
import { SkeletonUsage } from "../demos/skeleton/usage";
import { SliderEqualizer } from "../demos/slider/equalizer";
import { SliderMarks } from "../demos/slider/marks";
import { SliderPreview } from "../demos/slider/preview";
import { SliderRange } from "../demos/slider/range";
import { SliderRtl } from "../demos/slider/rtl";
import { SliderUsage } from "../demos/slider/usage";
import { SliderVolume } from "../demos/slider/volume";
import { SpinnerDeployStatus } from "../demos/spinner/deploy-status";
import { SpinnerInvoicesRefresh } from "../demos/spinner/invoices-refresh";
import { SpinnerPending } from "../demos/spinner/pending";
import { SpinnerPreview } from "../demos/spinner/preview";
import { SpinnerSizes } from "../demos/spinner/sizes";
import { SpinnerUsage } from "../demos/spinner/usage";
import { SpinnerUsernameCheck } from "../demos/spinner/username-check";
import { StatusBadgeDeployments } from "../demos/status-badge/deployments";
import { StatusBadgeDomains } from "../demos/status-badge/domains";
import { StatusBadgeIcons } from "../demos/status-badge/icons";
import { StatusBadgeOrderTracking } from "../demos/status-badge/order-tracking";
import { StatusBadgePreview } from "../demos/status-badge/preview";
import { StatusBadgeServiceStatus } from "../demos/status-badge/service-status";
import { StatusBadgeTones } from "../demos/status-badge/tones";
import { StatusBadgeUsage } from "../demos/status-badge/usage";
import { StickyNoteAddNote } from "../demos/sticky-note/add-note";
import { StickyNoteChecklist } from "../demos/sticky-note/checklist";
import { StickyNoteDesignReview } from "../demos/sticky-note/design-review";
import { StickyNoteLongText } from "../demos/sticky-note/long-text";
import { StickyNotePreview } from "../demos/sticky-note/preview";
import { StickyNoteSigned } from "../demos/sticky-note/signed";
import { StickyNoteUsage } from "../demos/sticky-note/usage";
import { SwitchAvailability } from "../demos/switch/availability";
import { SwitchControlled } from "../demos/switch/controlled";
import { SwitchNotificationSettings } from "../demos/switch/notification-settings";
import { SwitchPreview } from "../demos/switch/preview";
import { SwitchSecurityCard } from "../demos/switch/security-card";
import { SwitchShareForm } from "../demos/switch/share-form";
import { SwitchSizes } from "../demos/switch/sizes";
import { SwitchStates } from "../demos/switch/states";
import { SwitchUsage } from "../demos/switch/usage";

export const demosPToS = {
  "page-control/gallery": PageControlGallery,
  "page-control/interactive": PageControlInteractive,
  "page-control/onboarding": PageControlOnboarding,
  "page-control/preview": PageControlPreview,
  "page-control/usage": PageControlUsage,
  "page-control/weather": PageControlWeather,
  "pagination/compact": PaginationCompact,
  "pagination/ellipsis": PaginationEllipsisPages,
  "pagination/jump-to-page": PaginationJumpToPage,
  "pagination/link": PaginationNextLink,
  "pagination/preview": PaginationPreview,
  "pagination/table-footer": PaginationTableFooter,
  "pagination/usage": PaginationUsage,
  "pocket-card/chips": PocketCardChips,
  "pocket-card/learning-paths": PocketCardLearningPaths,
  "pocket-card/new-collection": PocketCardNewCollection,
  "pocket-card/preview": PocketCardPreview,
  "pocket-card/snippet-library": PocketCardSnippetLibrary,
  "pocket-card/tones": PocketCardTones,
  "pocket-card/usage": PocketCardUsage,
  "popover/close": PopoverCloseDemo,
  "popover/feedback": PopoverFeedback,
  "popover/filters": PopoverFilters,
  "popover/placement": PopoverPlacement,
  "popover/preview": PopoverPreview,
  "popover/snooze": PopoverSnooze,
  "popover/tooltip-style": PopoverTooltipStyle,
  "popover/usage": PopoverUsage,
  "preview-card/delay": PreviewCardDelay,
  "preview-card/dependencies": PreviewCardDependencies,
  "preview-card/placement": PreviewCardPlacement,
  "preview-card/preview": PreviewCardPreview,
  "preview-card/usage": PreviewCardUsage,
  "preview-card/user": PreviewCardUser,
  "price-card/current-plan": PriceCardCurrentPlan,
  "price-card/featured": PriceCardFeatured,
  "price-card/link": PriceCardLink,
  "price-card/preview": PriceCardPreview,
  "price-card/pricing-page": PriceCardPricingPage,
  "price-card/seats": PriceCardSeats,
  "price-card/usage": PriceCardUsage,
  "progress/export": ProgressExport,
  "progress/format": ProgressFormat,
  "progress/indeterminate": ProgressIndeterminate,
  "progress/preview": ProgressPreview,
  "progress/setup-steps": ProgressSetupSteps,
  "progress/upload-list": ProgressUploadList,
  "progress/usage": ProgressUsage,
  "radio-group/appearance": RadioGroupAppearance,
  "radio-group/cancel-reason": RadioGroupCancelReason,
  "radio-group/controlled": RadioGroupControlled,
  "radio-group/delivery": RadioGroupDelivery,
  "radio-group/disabled": RadioGroupDisabled,
  "radio-group/error": RadioGroupError,
  "radio-group/plan": RadioGroupPlan,
  "radio-group/preview": RadioGroupPreview,
  "radio-group/usage": RadioGroupUsage,
  "scroll-area/chaining": ScrollAreaChaining,
  "scroll-area/fade": ScrollAreaFade,
  "scroll-area/fill": ScrollAreaFill,
  "scroll-area/filter-strip": ScrollAreaFilterStrip,
  "scroll-area/gutter": ScrollAreaGutter,
  "scroll-area/notifications": ScrollAreaNotifications,
  "scroll-area/preview": ScrollAreaPreview,
  "scroll-area/release-notes": ScrollAreaReleaseNotes,
  "scroll-area/terms": ScrollAreaTerms,
  "scroll-area/usage": ScrollAreaUsage,
  "scroll-area/wide": ScrollAreaWide,
  "segmented-control/appearance": SegmentedControlAppearance,
  "segmented-control/billing-period": SegmentedControlBillingPeriod,
  "segmented-control/chart-range": SegmentedControlChartRange,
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
  "separator/order-summary": SeparatorOrderSummary,
  "separator/post-meta": SeparatorPostMeta,
  "separator/preview": SeparatorPreview,
  "separator/settings-list": SeparatorSettingsList,
  "separator/sign-in-divider": SeparatorSignInDivider,
  "separator/usage": SeparatorUsage,
  "separator/vertical": SeparatorVertical,
  "sheet/cart": SheetCart,
  "sheet/footer": SheetFooterExample,
  "sheet/inset": SheetInset,
  "sheet/navigation": SheetNavigation,
  "sheet/notifications": SheetNotifications,
  "sheet/preview": SheetPreview,
  "sheet/sides": SheetSides,
  "sheet/task-details": SheetTaskDetails,
  "sheet/usage": SheetUsage,
  "sidebar/app-shell": SidebarAppShell,
  "sidebar/icon": SidebarIcon,
  "sidebar/menu-actions": SidebarMenuActions,
  "sidebar/mobile-drawer": SidebarMobileDrawer,
  "sidebar/preview": SidebarPreview,
  "sidebar/submenu": SidebarSubmenu,
  "sidebar/usage": SidebarUsage,
  "sidebar/user-menu": SidebarUserMenu,
  "site-toolbar/account": SiteToolbarAccount,
  "site-toolbar/current": SiteToolbarCurrent,
  "site-toolbar/docs-site": SiteToolbarDocsSite,
  "site-toolbar/link": SiteToolbarLinkDemo,
  "site-toolbar/mobile-menu": SiteToolbarMobileMenu,
  "site-toolbar/preview": SiteToolbarPreview,
  "site-toolbar/usage": SiteToolbarUsage,
  "skeleton/feed": SkeletonFeed,
  "skeleton/preview": SkeletonPreview,
  "skeleton/products": SkeletonProducts,
  "skeleton/profile": SkeletonProfile,
  "skeleton/settings": SkeletonSettings,
  "skeleton/shapes": SkeletonShapes,
  "skeleton/usage": SkeletonUsage,
  "slider/equalizer": SliderEqualizer,
  "slider/marks": SliderMarks,
  "slider/preview": SliderPreview,
  "slider/range": SliderRange,
  "slider/rtl": SliderRtl,
  "slider/usage": SliderUsage,
  "slider/volume": SliderVolume,
  "spinner/deploy-status": SpinnerDeployStatus,
  "spinner/invoices-refresh": SpinnerInvoicesRefresh,
  "spinner/pending": SpinnerPending,
  "spinner/preview": SpinnerPreview,
  "spinner/sizes": SpinnerSizes,
  "spinner/usage": SpinnerUsage,
  "spinner/username-check": SpinnerUsernameCheck,
  "status-badge/deployments": StatusBadgeDeployments,
  "status-badge/domains": StatusBadgeDomains,
  "status-badge/icons": StatusBadgeIcons,
  "status-badge/order-tracking": StatusBadgeOrderTracking,
  "status-badge/preview": StatusBadgePreview,
  "status-badge/service-status": StatusBadgeServiceStatus,
  "status-badge/tones": StatusBadgeTones,
  "status-badge/usage": StatusBadgeUsage,
  "sticky-note/add-note": StickyNoteAddNote,
  "sticky-note/checklist": StickyNoteChecklist,
  "sticky-note/design-review": StickyNoteDesignReview,
  "sticky-note/long-text": StickyNoteLongText,
  "sticky-note/preview": StickyNotePreview,
  "sticky-note/signed": StickyNoteSigned,
  "sticky-note/usage": StickyNoteUsage,
  "switch/availability": SwitchAvailability,
  "switch/controlled": SwitchControlled,
  "switch/notification-settings": SwitchNotificationSettings,
  "switch/preview": SwitchPreview,
  "switch/security-card": SwitchSecurityCard,
  "switch/share-form": SwitchShareForm,
  "switch/sizes": SwitchSizes,
  "switch/states": SwitchStates,
  "switch/usage": SwitchUsage,
} satisfies Record<string, ComponentType>;
