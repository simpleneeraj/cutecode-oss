import type { ComponentType } from "react";

import { TabBarFilledIcon } from "../demos/tab-bar/filled-icon";
import { TabBarFiveTabs } from "../demos/tab-bar/five-tabs";
import { TabBarLink } from "../demos/tab-bar/link";
import { TabBarPhoneApp } from "../demos/tab-bar/phone-app";
import { TabBarPreview } from "../demos/tab-bar/preview";
import { TabBarUnreadCounts } from "../demos/tab-bar/unread-counts";
import { TabBarUsage } from "../demos/tab-bar/usage";
import { TableBulkActions } from "../demos/table/bulk-actions";
import { TableCardFrame } from "../demos/table/card-frame";
import { TableCardVariant } from "../demos/table/card-variant";
import { TableFooterExample } from "../demos/table/footer";
import { TableLoadingEmpty } from "../demos/table/loading-empty";
import { TablePreview } from "../demos/table/preview";
import { TableSelected } from "../demos/table/selected";
import { TableSortableOrders } from "../demos/table/sortable-orders";
import { TableTeamMembers } from "../demos/table/team-members";
import { TableUsage } from "../demos/table/usage";
import { TabsAccountSettings } from "../demos/tabs/account-settings";
import { TabsBillingPeriod } from "../demos/tabs/billing-period";
import { TabsControlled } from "../demos/tabs/controlled";
import { TabsDisabled } from "../demos/tabs/disabled";
import { TabsInstallCommand } from "../demos/tabs/install-command";
import { TabsPreview } from "../demos/tabs/preview";
import { TabsPullRequest } from "../demos/tabs/pull-request";
import { TabsUnderline } from "../demos/tabs/underline";
import { TabsUsage } from "../demos/tabs/usage";
import { TabsVertical } from "../demos/tabs/vertical";
import { TabsViewSwitcher } from "../demos/tabs/view-switcher";
import { TextareaComment } from "../demos/textarea/comment";
import { TextareaDisabled } from "../demos/textarea/disabled";
import { TextareaError } from "../demos/textarea/error";
import { TextareaFeedback } from "../demos/textarea/feedback";
import { TextareaIssueDescription } from "../demos/textarea/issue-description";
import { TextareaPreview } from "../demos/textarea/preview";
import { TextareaRecoveryCodes } from "../demos/textarea/recovery-codes";
import { TextareaSizes } from "../demos/textarea/sizes";
import { TextareaUsage } from "../demos/textarea/usage";
import { TicketBoardingPass } from "../demos/ticket/boarding-pass";
import { TicketCheckIn } from "../demos/ticket/check-in";
import { TicketCoupon } from "../demos/ticket/coupon";
import { TicketEvent } from "../demos/ticket/event";
import { TicketMovie } from "../demos/ticket/movie";
import { TicketPreview } from "../demos/ticket/preview";
import { TicketTones } from "../demos/ticket/tones";
import { TicketUsage } from "../demos/ticket/usage";
import { ToastAction } from "../demos/toast/action";
import { ToastAnchoredCopy } from "../demos/toast/anchored-copy";
import { ToastDeduplicatedError } from "../demos/toast/deduplicated-error";
import { ToastPosition } from "../demos/toast/position";
import { ToastPreview } from "../demos/toast/preview";
import { ToastRootProps } from "../demos/toast/root-props";
import { ToastStacking } from "../demos/toast/stacking";
import { ToastTimeout } from "../demos/toast/timeout";
import { ToastTypes } from "../demos/toast/types";
import { ToastUpload } from "../demos/toast/upload";
import { ToastUsage } from "../demos/toast/usage";
import { ToggleGroupDisabled } from "../demos/toggle-group/disabled";
import { ToggleGroupInboxFilters } from "../demos/toggle-group/inbox-filters";
import { ToggleGroupMultiple } from "../demos/toggle-group/multiple";
import { ToggleGroupOutline } from "../demos/toggle-group/outline";
import { ToggleGroupPreview } from "../demos/toggle-group/preview";
import { ToggleGroupRepeatDays } from "../demos/toggle-group/repeat-days";
import { ToggleGroupSeparatorExample } from "../demos/toggle-group/separator";
import { ToggleGroupSizes } from "../demos/toggle-group/sizes";
import { ToggleGroupTextFormat } from "../demos/toggle-group/text-format";
import { ToggleGroupUsage } from "../demos/toggle-group/usage";
import { ToggleGroupVertical } from "../demos/toggle-group/vertical";
import { ToggleGroupViewSwitcher } from "../demos/toggle-group/view-switcher";
import { ToggleCallControls } from "../demos/toggle/call-controls";
import { ToggleDisabled } from "../demos/toggle/disabled";
import { ToggleFavorite } from "../demos/toggle/favorite";
import { ToggleIcons } from "../demos/toggle/icons";
import { TogglePinnedNotes } from "../demos/toggle/pinned-notes";
import { TogglePressed } from "../demos/toggle/pressed";
import { TogglePreview } from "../demos/toggle/preview";
import { ToggleSizes } from "../demos/toggle/sizes";
import { ToggleUnreadFilter } from "../demos/toggle/unread-filter";
import { ToggleUsage } from "../demos/toggle/usage";
import { ToggleVariants } from "../demos/toggle/variants";
import { ToolbarCallControls } from "../demos/toolbar/call-controls";
import { ToolbarDisabled } from "../demos/toolbar/disabled";
import { ToolbarEditor } from "../demos/toolbar/editor";
import { ToolbarFileSelection } from "../demos/toolbar/file-selection";
import { ToolbarInputAndLink } from "../demos/toolbar/input-and-link";
import { ToolbarInvoices } from "../demos/toolbar/invoices";
import { ToolbarPreview } from "../demos/toolbar/preview";
import { ToolbarSizes } from "../demos/toolbar/sizes";
import { ToolbarUsage } from "../demos/toolbar/usage";
import { ToolbarVertical } from "../demos/toolbar/vertical";
import { TooltipCopy } from "../demos/tooltip/copy";
import { TooltipDisabledReason } from "../demos/tooltip/disabled-reason";
import { TooltipFileNames } from "../demos/tooltip/file-names";
import { TooltipIconLabels } from "../demos/tooltip/icon-labels";
import { TooltipPreview } from "../demos/tooltip/preview";
import { TooltipSides } from "../demos/tooltip/sides";
import { TooltipUsage } from "../demos/tooltip/usage";
import { WindowAppPreview } from "../demos/window/app-preview";
import { WindowContent } from "../demos/window/content";
import { WindowLongTitle } from "../demos/window/long-title";
import { WindowPreview } from "../demos/window/preview";
import { WindowSignIn } from "../demos/window/sign-in";
import { WindowTerminal } from "../demos/window/terminal";
import { WindowUsage } from "../demos/window/usage";

export const demosTToZ = {
  "tab-bar/filled-icon": TabBarFilledIcon,
  "tab-bar/five-tabs": TabBarFiveTabs,
  "tab-bar/link": TabBarLink,
  "tab-bar/phone-app": TabBarPhoneApp,
  "tab-bar/preview": TabBarPreview,
  "tab-bar/unread-counts": TabBarUnreadCounts,
  "tab-bar/usage": TabBarUsage,
  "table/bulk-actions": TableBulkActions,
  "table/card-frame": TableCardFrame,
  "table/card-variant": TableCardVariant,
  "table/footer": TableFooterExample,
  "table/loading-empty": TableLoadingEmpty,
  "table/preview": TablePreview,
  "table/selected": TableSelected,
  "table/sortable-orders": TableSortableOrders,
  "table/team-members": TableTeamMembers,
  "table/usage": TableUsage,
  "tabs/account-settings": TabsAccountSettings,
  "tabs/billing-period": TabsBillingPeriod,
  "tabs/controlled": TabsControlled,
  "tabs/disabled": TabsDisabled,
  "tabs/install-command": TabsInstallCommand,
  "tabs/preview": TabsPreview,
  "tabs/pull-request": TabsPullRequest,
  "tabs/underline": TabsUnderline,
  "tabs/usage": TabsUsage,
  "tabs/vertical": TabsVertical,
  "tabs/view-switcher": TabsViewSwitcher,
  "textarea/comment": TextareaComment,
  "textarea/disabled": TextareaDisabled,
  "textarea/error": TextareaError,
  "textarea/feedback": TextareaFeedback,
  "textarea/issue-description": TextareaIssueDescription,
  "textarea/preview": TextareaPreview,
  "textarea/recovery-codes": TextareaRecoveryCodes,
  "textarea/sizes": TextareaSizes,
  "textarea/usage": TextareaUsage,
  "ticket/boarding-pass": TicketBoardingPass,
  "ticket/check-in": TicketCheckIn,
  "ticket/coupon": TicketCoupon,
  "ticket/event": TicketEvent,
  "ticket/movie": TicketMovie,
  "ticket/preview": TicketPreview,
  "ticket/tones": TicketTones,
  "ticket/usage": TicketUsage,
  "toast/action": ToastAction,
  "toast/anchored-copy": ToastAnchoredCopy,
  "toast/deduplicated-error": ToastDeduplicatedError,
  "toast/position": ToastPosition,
  "toast/preview": ToastPreview,
  "toast/root-props": ToastRootProps,
  "toast/stacking": ToastStacking,
  "toast/timeout": ToastTimeout,
  "toast/types": ToastTypes,
  "toast/upload": ToastUpload,
  "toast/usage": ToastUsage,
  "toggle-group/disabled": ToggleGroupDisabled,
  "toggle-group/inbox-filters": ToggleGroupInboxFilters,
  "toggle-group/multiple": ToggleGroupMultiple,
  "toggle-group/outline": ToggleGroupOutline,
  "toggle-group/preview": ToggleGroupPreview,
  "toggle-group/repeat-days": ToggleGroupRepeatDays,
  "toggle-group/separator": ToggleGroupSeparatorExample,
  "toggle-group/sizes": ToggleGroupSizes,
  "toggle-group/text-format": ToggleGroupTextFormat,
  "toggle-group/usage": ToggleGroupUsage,
  "toggle-group/vertical": ToggleGroupVertical,
  "toggle-group/view-switcher": ToggleGroupViewSwitcher,
  "toggle/call-controls": ToggleCallControls,
  "toggle/disabled": ToggleDisabled,
  "toggle/favorite": ToggleFavorite,
  "toggle/icons": ToggleIcons,
  "toggle/pinned-notes": TogglePinnedNotes,
  "toggle/pressed": TogglePressed,
  "toggle/preview": TogglePreview,
  "toggle/sizes": ToggleSizes,
  "toggle/unread-filter": ToggleUnreadFilter,
  "toggle/usage": ToggleUsage,
  "toggle/variants": ToggleVariants,
  "toolbar/call-controls": ToolbarCallControls,
  "toolbar/disabled": ToolbarDisabled,
  "toolbar/editor": ToolbarEditor,
  "toolbar/file-selection": ToolbarFileSelection,
  "toolbar/input-and-link": ToolbarInputAndLink,
  "toolbar/invoices": ToolbarInvoices,
  "toolbar/preview": ToolbarPreview,
  "toolbar/sizes": ToolbarSizes,
  "toolbar/usage": ToolbarUsage,
  "toolbar/vertical": ToolbarVertical,
  "tooltip/copy": TooltipCopy,
  "tooltip/disabled-reason": TooltipDisabledReason,
  "tooltip/file-names": TooltipFileNames,
  "tooltip/icon-labels": TooltipIconLabels,
  "tooltip/preview": TooltipPreview,
  "tooltip/sides": TooltipSides,
  "tooltip/usage": TooltipUsage,
  "window/app-preview": WindowAppPreview,
  "window/content": WindowContent,
  "window/long-title": WindowLongTitle,
  "window/preview": WindowPreview,
  "window/sign-in": WindowSignIn,
  "window/terminal": WindowTerminal,
  "window/usage": WindowUsage,
} satisfies Record<string, ComponentType>;
