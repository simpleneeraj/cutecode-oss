import type { ComponentType } from "react";

import { TabBarLink } from "../demos/tab-bar/link";
import { TabBarPreview } from "../demos/tab-bar/preview";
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
import { TabsControlled } from "../demos/tabs/controlled";
import { TabsDisabled } from "../demos/tabs/disabled";
import { TabsPreview } from "../demos/tabs/preview";
import { TabsUnderline } from "../demos/tabs/underline";
import { TabsUsage } from "../demos/tabs/usage";
import { TabsVertical } from "../demos/tabs/vertical";
import { TextareaDisabled } from "../demos/textarea/disabled";
import { TextareaError } from "../demos/textarea/error";
import { TextareaPreview } from "../demos/textarea/preview";
import { TextareaSizes } from "../demos/textarea/sizes";
import { TextareaUsage } from "../demos/textarea/usage";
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
import { ToggleGroupMultiple } from "../demos/toggle-group/multiple";
import { ToggleGroupOutline } from "../demos/toggle-group/outline";
import { ToggleGroupPreview } from "../demos/toggle-group/preview";
import { ToggleGroupSeparatorExample } from "../demos/toggle-group/separator";
import { ToggleGroupSizes } from "../demos/toggle-group/sizes";
import { ToggleGroupUsage } from "../demos/toggle-group/usage";
import { ToggleGroupVertical } from "../demos/toggle-group/vertical";
import { ToggleDisabled } from "../demos/toggle/disabled";
import { ToggleIcons } from "../demos/toggle/icons";
import { TogglePressed } from "../demos/toggle/pressed";
import { TogglePreview } from "../demos/toggle/preview";
import { ToggleSizes } from "../demos/toggle/sizes";
import { ToggleUsage } from "../demos/toggle/usage";
import { ToggleVariants } from "../demos/toggle/variants";
import { ToolbarDisabled } from "../demos/toolbar/disabled";
import { ToolbarEditor } from "../demos/toolbar/editor";
import { ToolbarInputAndLink } from "../demos/toolbar/input-and-link";
import { ToolbarPreview } from "../demos/toolbar/preview";
import { ToolbarSizes } from "../demos/toolbar/sizes";
import { ToolbarUsage } from "../demos/toolbar/usage";
import { ToolbarVertical } from "../demos/toolbar/vertical";
import { TooltipPreview } from "../demos/tooltip/preview";
import { TooltipSides } from "../demos/tooltip/sides";
import { TooltipUsage } from "../demos/tooltip/usage";
import { WindowContent } from "../demos/window/content";
import { WindowPreview } from "../demos/window/preview";
import { WindowUsage } from "../demos/window/usage";

export const demosTToZ = {
  "tab-bar/link": TabBarLink,
  "tab-bar/preview": TabBarPreview,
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
  "tabs/controlled": TabsControlled,
  "tabs/disabled": TabsDisabled,
  "tabs/preview": TabsPreview,
  "tabs/underline": TabsUnderline,
  "tabs/usage": TabsUsage,
  "tabs/vertical": TabsVertical,
  "textarea/disabled": TextareaDisabled,
  "textarea/error": TextareaError,
  "textarea/preview": TextareaPreview,
  "textarea/sizes": TextareaSizes,
  "textarea/usage": TextareaUsage,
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
  "toggle-group/multiple": ToggleGroupMultiple,
  "toggle-group/outline": ToggleGroupOutline,
  "toggle-group/preview": ToggleGroupPreview,
  "toggle-group/separator": ToggleGroupSeparatorExample,
  "toggle-group/sizes": ToggleGroupSizes,
  "toggle-group/usage": ToggleGroupUsage,
  "toggle-group/vertical": ToggleGroupVertical,
  "toggle/disabled": ToggleDisabled,
  "toggle/icons": ToggleIcons,
  "toggle/pressed": TogglePressed,
  "toggle/preview": TogglePreview,
  "toggle/sizes": ToggleSizes,
  "toggle/usage": ToggleUsage,
  "toggle/variants": ToggleVariants,
  "toolbar/disabled": ToolbarDisabled,
  "toolbar/editor": ToolbarEditor,
  "toolbar/input-and-link": ToolbarInputAndLink,
  "toolbar/preview": ToolbarPreview,
  "toolbar/sizes": ToolbarSizes,
  "toolbar/usage": ToolbarUsage,
  "toolbar/vertical": ToolbarVertical,
  "tooltip/preview": TooltipPreview,
  "tooltip/sides": TooltipSides,
  "tooltip/usage": TooltipUsage,
  "window/content": WindowContent,
  "window/preview": WindowPreview,
  "window/usage": WindowUsage,
} satisfies Record<string, ComponentType>;
