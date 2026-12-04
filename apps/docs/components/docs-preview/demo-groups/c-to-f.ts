import type { ComponentType } from "react";

import { CardStackAddCard } from "../demos/card-stack/add-card";
import { CardStackBoardingPasses } from "../demos/card-stack/boarding-passes";
import { CardStackChips } from "../demos/card-stack/chips";
import { CardStackPreview } from "../demos/card-stack/preview";
import { CardStackTones } from "../demos/card-stack/tones";
import { CardStackUsage } from "../demos/card-stack/usage";
import { CardStackWallet } from "../demos/card-stack/wallet";
import { CardActionExample } from "../demos/card/action";
import { CardFrameExample } from "../demos/card/frame";
import { CardNotifications } from "../demos/card/notifications";
import { CardPreview } from "../demos/card/preview";
import { CardSettings } from "../demos/card/settings";
import { CardSignIn } from "../demos/card/sign-in";
import { CardStat } from "../demos/card/stat";
import { CardTableExample } from "../demos/card/table";
import { CardUsage } from "../demos/card/usage";
import { ChatDelivery } from "../demos/chat/delivery";
import { ChatDirectMessage } from "../demos/chat/direct-message";
import { ChatPreview } from "../demos/chat/preview";
import { ChatReadReceipts } from "../demos/chat/read-receipts";
import { ChatStates } from "../demos/chat/states";
import { ChatSupportPanel } from "../demos/chat/support-panel";
import { ChatTeamDrawer } from "../demos/chat/team-drawer";
import { ChatUsage } from "../demos/chat/usage";
import { CheckboxGroupCookiePreferences } from "../demos/checkbox-group/cookie-preferences";
import { CheckboxGroupDisabled } from "../demos/checkbox-group/disabled";
import { CheckboxGroupExportColumns } from "../demos/checkbox-group/export-columns";
import { CheckboxGroupParent } from "../demos/checkbox-group/parent";
import { CheckboxGroupPermissions } from "../demos/checkbox-group/permissions";
import { CheckboxGroupPreview } from "../demos/checkbox-group/preview";
import { CheckboxGroupUsage } from "../demos/checkbox-group/usage";
import { CheckboxAddOns } from "../demos/checkbox/add-ons";
import { CheckboxControlled } from "../demos/checkbox/controlled";
import { CheckboxDisabled } from "../demos/checkbox/disabled";
import { CheckboxError } from "../demos/checkbox/error";
import { CheckboxNotifications } from "../demos/checkbox/notifications";
import { CheckboxPreview } from "../demos/checkbox/preview";
import { CheckboxSelectAll } from "../demos/checkbox/select-all";
import { CheckboxStates } from "../demos/checkbox/states";
import { CheckboxTerms } from "../demos/checkbox/terms";
import { CheckboxUsage } from "../demos/checkbox/usage";
import { ChipIcons } from "../demos/chip/icons";
import { ChipJobPost } from "../demos/chip/job-post";
import { ChipPreview } from "../demos/chip/preview";
import { ChipProfile } from "../demos/chip/profile";
import { ChipRepository } from "../demos/chip/repository";
import { ChipSnippetTags } from "../demos/chip/snippet-tags";
import { ChipTones } from "../demos/chip/tones";
import { ChipUsage } from "../demos/chip/usage";
import { CodeBlockBuildError } from "../demos/code-block/build-error";
import { CodeBlockChildren } from "../demos/code-block/children";
import { CodeBlockFileTabs } from "../demos/code-block/file-tabs";
import { CodeBlockHighlighted } from "../demos/code-block/highlighted";
import { CodeBlockPreview } from "../demos/code-block/preview";
import { CodeBlockSaved } from "../demos/code-block/saved";
import { CodeBlockUsage } from "../demos/code-block/usage";
import { CodeBlockWalkthrough } from "../demos/code-block/walkthrough";
import { CollapsibleAdvanced } from "../demos/collapsible/advanced";
import { CollapsibleFaq } from "../demos/collapsible/faq";
import { CollapsibleFileTree } from "../demos/collapsible/file-tree";
import { CollapsibleOpen } from "../demos/collapsible/open";
import { CollapsiblePreview } from "../demos/collapsible/preview";
import { CollapsibleShowMore } from "../demos/collapsible/show-more";
import { CollapsibleUsage } from "../demos/collapsible/usage";
import { ComboboxClear } from "../demos/combobox/clear";
import { ComboboxCountry } from "../demos/combobox/country";
import { ComboboxCreateItems } from "../demos/combobox/create-items";
import { ComboboxCreateTag } from "../demos/combobox/create-tag";
import { ComboboxCustomChip } from "../demos/combobox/custom-chip";
import { ComboboxDisabled } from "../demos/combobox/disabled";
import { ComboboxGroups } from "../demos/combobox/groups";
import { ComboboxMultiple } from "../demos/combobox/multiple";
import { ComboboxNoResults } from "../demos/combobox/no-results";
import { ComboboxPeople } from "../demos/combobox/people";
import { ComboboxPreview } from "../demos/combobox/preview";
import { ComboboxUsage } from "../demos/combobox/usage";
import { CommandAssignee } from "../demos/command/assignee";
import { CommandCreateLabel } from "../demos/command/create-label";
import { CommandGroups } from "../demos/command/groups";
import { CommandInline } from "../demos/command/inline";
import { CommandPalette } from "../demos/command/palette";
import { CommandPreview } from "../demos/command/preview";
import { CommandUsage } from "../demos/command/usage";
import { ComposerWithActions } from "../demos/composer/actions";
import { ComposerCharacterLimit } from "../demos/composer/character-limit";
import { ComposerCommentThread } from "../demos/composer/comment-thread";
import { ComposerDisabled } from "../demos/composer/disabled";
import { ComposerInternalNote } from "../demos/composer/internal-note";
import { ComposerPreview } from "../demos/composer/preview";
import { ComposerUsage } from "../demos/composer/usage";
import { ContextMenuCanvas } from "../demos/context-menu/canvas";
import { ContextMenuFileRow } from "../demos/context-menu/file-row";
import { ContextMenuMessage } from "../demos/context-menu/message";
import { ContextMenuOptions } from "../demos/context-menu/options";
import { ContextMenuPreview } from "../demos/context-menu/preview";
import { ContextMenuSubmenu } from "../demos/context-menu/submenu";
import { ContextMenuUsage } from "../demos/context-menu/usage";
import { DialogBareFooter } from "../demos/dialog/bare-footer";
import { DialogControlled } from "../demos/dialog/controlled";
import { DialogEditProfile } from "../demos/dialog/edit-profile";
import { DialogFromMenu } from "../demos/dialog/from-menu";
import { DialogInviteTeammates } from "../demos/dialog/invite-teammates";
import { DialogNoCloseButton } from "../demos/dialog/no-close-button";
import { DialogPreview } from "../demos/dialog/preview";
import { DialogResponsive } from "../demos/dialog/responsive";
import { DialogScrolling } from "../demos/dialog/scrolling";
import { DialogUnsavedChanges } from "../demos/dialog/unsaved-changes";
import { DialogUsage } from "../demos/dialog/usage";
import { DrawerActionSheet } from "../demos/drawer/action-sheet";
import { DrawerChatComposer } from "../demos/drawer/chat-composer";
import { DrawerFilters } from "../demos/drawer/filters";
import { DrawerInsetSettings } from "../demos/drawer/inset-settings";
import { DrawerMenuExample } from "../demos/drawer/menu";
import { DrawerOrderDetails } from "../demos/drawer/order-details";
import { DrawerPanelExample } from "../demos/drawer/panel";
import { DrawerPinned } from "../demos/drawer/pinned";
import { DrawerPositions } from "../demos/drawer/positions";
import { DrawerPreview } from "../demos/drawer/preview";
import { DrawerSwipeAreaExample } from "../demos/drawer/swipe-area";
import { DrawerUsage } from "../demos/drawer/usage";
import { DrawerVariants } from "../demos/drawer/variants";
import { EmptyAction } from "../demos/empty/action";
import { EmptyInvoices } from "../demos/empty/invoices";
import { EmptyLoadError } from "../demos/empty/load-error";
import { EmptyMediaVariants } from "../demos/empty/media";
import { EmptyNotifications } from "../demos/empty/notifications";
import { EmptyPreview } from "../demos/empty/preview";
import { EmptySearch } from "../demos/empty/search";
import { EmptyUsage } from "../demos/empty/usage";
import { FieldCharacterCount } from "../demos/field/character-count";
import { FieldDisabled } from "../demos/field/disabled";
import { FieldErrorExample } from "../demos/field/error";
import { FieldItemExample } from "../demos/field/item";
import { FieldNotifications } from "../demos/field/notifications";
import { FieldPreview } from "../demos/field/preview";
import { FieldSettingsRow } from "../demos/field/settings-row";
import { FieldShippingAddress } from "../demos/field/shipping-address";
import { FieldSignUp } from "../demos/field/sign-up";
import { FieldUsage } from "../demos/field/usage";
import { FieldValidate } from "../demos/field/validate";
import { FieldValidityExample } from "../demos/field/validity";
import { FieldsetBillingAddress } from "../demos/fieldset/billing-address";
import { FieldsetCardDetails } from "../demos/fieldset/card-details";
import { FieldsetCheckboxes } from "../demos/fieldset/checkboxes";
import { FieldsetPreview } from "../demos/fieldset/preview";
import { FieldsetRadios } from "../demos/fieldset/radios";
import { FieldsetSameAsShipping } from "../demos/fieldset/same-as-shipping";
import { FieldsetUsage } from "../demos/fieldset/usage";
import { FolderBadgeDemo } from "../demos/folder/badge";
import { FolderCameraUploads } from "../demos/folder/camera-uploads";
import { FolderFilesApp } from "../demos/folder/files-app";
import { FolderItemsDemo } from "../demos/folder/items";
import { FolderPreview } from "../demos/folder/preview";
import { FolderShared } from "../demos/folder/shared";
import { FolderStickerDemo } from "../demos/folder/sticker";
import { FolderTones } from "../demos/folder/tones";
import { FolderUsage } from "../demos/folder/usage";
import { FormBillingContact } from "../demos/form/billing-contact";
import { FormErrors } from "../demos/form/errors";
import { FormPreview } from "../demos/form/preview";
import { FormSupportRequest } from "../demos/form/support-request";
import { FormUsage } from "../demos/form/usage";
import { FormWorkspaceUrl } from "../demos/form/workspace-url";
import { FrameForm } from "../demos/frame/form";
import { FrameNotifications } from "../demos/frame/notifications";
import { FramePanels } from "../demos/frame/panels";
import { FramePreview } from "../demos/frame/preview";
import { FrameStorage } from "../demos/frame/storage";
import { FrameUsage } from "../demos/frame/usage";
import { FrameWebhooks } from "../demos/frame/webhooks";

export const demosCToF = {
  "card-stack/add-card": CardStackAddCard,
  "card-stack/boarding-passes": CardStackBoardingPasses,
  "card-stack/chips": CardStackChips,
  "card-stack/preview": CardStackPreview,
  "card-stack/tones": CardStackTones,
  "card-stack/usage": CardStackUsage,
  "card-stack/wallet": CardStackWallet,
  "card/action": CardActionExample,
  "card/frame": CardFrameExample,
  "card/notifications": CardNotifications,
  "card/preview": CardPreview,
  "card/settings": CardSettings,
  "card/sign-in": CardSignIn,
  "card/stat": CardStat,
  "card/table": CardTableExample,
  "card/usage": CardUsage,
  "chat/delivery": ChatDelivery,
  "chat/direct-message": ChatDirectMessage,
  "chat/preview": ChatPreview,
  "chat/read-receipts": ChatReadReceipts,
  "chat/states": ChatStates,
  "chat/support-panel": ChatSupportPanel,
  "chat/team-drawer": ChatTeamDrawer,
  "chat/usage": ChatUsage,
  "checkbox-group/cookie-preferences": CheckboxGroupCookiePreferences,
  "checkbox-group/disabled": CheckboxGroupDisabled,
  "checkbox-group/export-columns": CheckboxGroupExportColumns,
  "checkbox-group/parent": CheckboxGroupParent,
  "checkbox-group/permissions": CheckboxGroupPermissions,
  "checkbox-group/preview": CheckboxGroupPreview,
  "checkbox-group/usage": CheckboxGroupUsage,
  "checkbox/add-ons": CheckboxAddOns,
  "checkbox/controlled": CheckboxControlled,
  "checkbox/disabled": CheckboxDisabled,
  "checkbox/error": CheckboxError,
  "checkbox/notifications": CheckboxNotifications,
  "checkbox/preview": CheckboxPreview,
  "checkbox/select-all": CheckboxSelectAll,
  "checkbox/states": CheckboxStates,
  "checkbox/terms": CheckboxTerms,
  "checkbox/usage": CheckboxUsage,
  "chip/icons": ChipIcons,
  "chip/job-post": ChipJobPost,
  "chip/preview": ChipPreview,
  "chip/profile": ChipProfile,
  "chip/repository": ChipRepository,
  "chip/snippet-tags": ChipSnippetTags,
  "chip/tones": ChipTones,
  "chip/usage": ChipUsage,
  "code-block/build-error": CodeBlockBuildError,
  "code-block/children": CodeBlockChildren,
  "code-block/file-tabs": CodeBlockFileTabs,
  "code-block/highlighted": CodeBlockHighlighted,
  "code-block/preview": CodeBlockPreview,
  "code-block/saved": CodeBlockSaved,
  "code-block/usage": CodeBlockUsage,
  "code-block/walkthrough": CodeBlockWalkthrough,
  "collapsible/advanced": CollapsibleAdvanced,
  "collapsible/faq": CollapsibleFaq,
  "collapsible/file-tree": CollapsibleFileTree,
  "collapsible/open": CollapsibleOpen,
  "collapsible/preview": CollapsiblePreview,
  "collapsible/show-more": CollapsibleShowMore,
  "collapsible/usage": CollapsibleUsage,
  "combobox/clear": ComboboxClear,
  "combobox/country": ComboboxCountry,
  "combobox/create-items": ComboboxCreateItems,
  "combobox/create-tag": ComboboxCreateTag,
  "combobox/custom-chip": ComboboxCustomChip,
  "combobox/disabled": ComboboxDisabled,
  "combobox/groups": ComboboxGroups,
  "combobox/multiple": ComboboxMultiple,
  "combobox/no-results": ComboboxNoResults,
  "combobox/people": ComboboxPeople,
  "combobox/preview": ComboboxPreview,
  "combobox/usage": ComboboxUsage,
  "command/assignee": CommandAssignee,
  "command/create-label": CommandCreateLabel,
  "command/groups": CommandGroups,
  "command/inline": CommandInline,
  "command/palette": CommandPalette,
  "command/preview": CommandPreview,
  "command/usage": CommandUsage,
  "composer/actions": ComposerWithActions,
  "composer/character-limit": ComposerCharacterLimit,
  "composer/comment-thread": ComposerCommentThread,
  "composer/disabled": ComposerDisabled,
  "composer/internal-note": ComposerInternalNote,
  "composer/preview": ComposerPreview,
  "composer/usage": ComposerUsage,
  "context-menu/canvas": ContextMenuCanvas,
  "context-menu/file-row": ContextMenuFileRow,
  "context-menu/message": ContextMenuMessage,
  "context-menu/options": ContextMenuOptions,
  "context-menu/preview": ContextMenuPreview,
  "context-menu/submenu": ContextMenuSubmenu,
  "context-menu/usage": ContextMenuUsage,
  "dialog/bare-footer": DialogBareFooter,
  "dialog/controlled": DialogControlled,
  "dialog/edit-profile": DialogEditProfile,
  "dialog/from-menu": DialogFromMenu,
  "dialog/invite-teammates": DialogInviteTeammates,
  "dialog/no-close-button": DialogNoCloseButton,
  "dialog/preview": DialogPreview,
  "dialog/responsive": DialogResponsive,
  "dialog/scrolling": DialogScrolling,
  "dialog/unsaved-changes": DialogUnsavedChanges,
  "dialog/usage": DialogUsage,
  "drawer/action-sheet": DrawerActionSheet,
  "drawer/chat-composer": DrawerChatComposer,
  "drawer/filters": DrawerFilters,
  "drawer/inset-settings": DrawerInsetSettings,
  "drawer/menu": DrawerMenuExample,
  "drawer/order-details": DrawerOrderDetails,
  "drawer/panel": DrawerPanelExample,
  "drawer/pinned": DrawerPinned,
  "drawer/positions": DrawerPositions,
  "drawer/preview": DrawerPreview,
  "drawer/swipe-area": DrawerSwipeAreaExample,
  "drawer/usage": DrawerUsage,
  "drawer/variants": DrawerVariants,
  "empty/action": EmptyAction,
  "empty/invoices": EmptyInvoices,
  "empty/load-error": EmptyLoadError,
  "empty/media": EmptyMediaVariants,
  "empty/notifications": EmptyNotifications,
  "empty/preview": EmptyPreview,
  "empty/search": EmptySearch,
  "empty/usage": EmptyUsage,
  "field/character-count": FieldCharacterCount,
  "field/disabled": FieldDisabled,
  "field/error": FieldErrorExample,
  "field/item": FieldItemExample,
  "field/notifications": FieldNotifications,
  "field/preview": FieldPreview,
  "field/settings-row": FieldSettingsRow,
  "field/shipping-address": FieldShippingAddress,
  "field/sign-up": FieldSignUp,
  "field/usage": FieldUsage,
  "field/validate": FieldValidate,
  "field/validity": FieldValidityExample,
  "fieldset/billing-address": FieldsetBillingAddress,
  "fieldset/card-details": FieldsetCardDetails,
  "fieldset/checkboxes": FieldsetCheckboxes,
  "fieldset/preview": FieldsetPreview,
  "fieldset/radios": FieldsetRadios,
  "fieldset/same-as-shipping": FieldsetSameAsShipping,
  "fieldset/usage": FieldsetUsage,
  "folder/badge": FolderBadgeDemo,
  "folder/camera-uploads": FolderCameraUploads,
  "folder/files-app": FolderFilesApp,
  "folder/items": FolderItemsDemo,
  "folder/preview": FolderPreview,
  "folder/shared": FolderShared,
  "folder/sticker": FolderStickerDemo,
  "folder/tones": FolderTones,
  "folder/usage": FolderUsage,
  "form/billing-contact": FormBillingContact,
  "form/errors": FormErrors,
  "form/preview": FormPreview,
  "form/support-request": FormSupportRequest,
  "form/usage": FormUsage,
  "form/workspace-url": FormWorkspaceUrl,
  "frame/form": FrameForm,
  "frame/notifications": FrameNotifications,
  "frame/panels": FramePanels,
  "frame/preview": FramePreview,
  "frame/storage": FrameStorage,
  "frame/usage": FrameUsage,
  "frame/webhooks": FrameWebhooks,
} satisfies Record<string, ComponentType>;
