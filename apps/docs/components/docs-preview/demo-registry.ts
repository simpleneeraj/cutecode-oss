import type { ComponentType } from "react";

import { ButtonDestructiveConfirm } from "./demos/button/destructive-confirm";
import { ButtonDisabled } from "./demos/button/disabled";
import { ButtonIcons } from "./demos/button/icons";
import { ButtonLink } from "./demos/button/link";
import { ButtonLoading } from "./demos/button/loading";
import { ButtonPreview } from "./demos/button/preview";
import { ButtonSignIn } from "./demos/button/sign-in";
import { ButtonSizes } from "./demos/button/sizes";
import { ButtonSplit } from "./demos/button/split";
import { ButtonToolbar } from "./demos/button/toolbar";
import { ButtonUsage } from "./demos/button/usage";
import { ButtonVariants } from "./demos/button/variants";
import { BrandIconPreview } from "./demos/brand-icon/preview";
import { BrandIconUsage } from "./demos/brand-icon/usage";
import { BrandIconBrands } from "./demos/brand-icon/brands";
import { BrandIconSizes } from "./demos/brand-icon/sizes";
import { TogglePreview } from "./demos/toggle/preview";
import { ToggleUsage } from "./demos/toggle/usage";
import { ToggleVariants } from "./demos/toggle/variants";
import { ToggleSizes } from "./demos/toggle/sizes";
import { TogglePressed } from "./demos/toggle/pressed";
import { ToggleIcons } from "./demos/toggle/icons";
import { ToggleDisabled } from "./demos/toggle/disabled";
import { FormPreview } from "./demos/form/preview";
import { FormUsage } from "./demos/form/usage";
import { FormErrors } from "./demos/form/errors";
import { TextareaPreview } from "./demos/textarea/preview";
import { TextareaUsage } from "./demos/textarea/usage";
import { TextareaSizes } from "./demos/textarea/sizes";
import { TextareaDisabled } from "./demos/textarea/disabled";
import { TextareaError } from "./demos/textarea/error";
import { TooltipPreview } from "./demos/tooltip/preview";
import { TooltipUsage } from "./demos/tooltip/usage";
import { TooltipSides } from "./demos/tooltip/sides";
import { ChipPreview } from "./demos/chip/preview";
import { ChipUsage } from "./demos/chip/usage";
import { ChipTones } from "./demos/chip/tones";
import { ChipIcons } from "./demos/chip/icons";
import { OrbitPreview } from "./demos/orbit/preview";
import { OrbitUsage } from "./demos/orbit/usage";
import { OrbitRings } from "./demos/orbit/rings";
import { OrbitTones } from "./demos/orbit/tones";
import { TicketPreview } from "./demos/ticket/preview";
import { TicketUsage } from "./demos/ticket/usage";
import { TicketTones } from "./demos/ticket/tones";
import { SpinnerPreview } from "./demos/spinner/preview";
import { SpinnerUsage } from "./demos/spinner/usage";
import { SpinnerSizes } from "./demos/spinner/sizes";
import { SpinnerPending } from "./demos/spinner/pending";
import { GroupPreview } from "./demos/group/preview";
import { GroupUsage } from "./demos/group/usage";
import { GroupVertical } from "./demos/group/vertical";
import { GroupAddons } from "./demos/group/addons";
import { GroupSeparators } from "./demos/group/separator";
import { ToolbarPreview } from "./demos/toolbar/preview";
import { ToolbarUsage } from "./demos/toolbar/usage";
import { ToolbarInputAndLink } from "./demos/toolbar/input-and-link";
import { ToolbarVertical } from "./demos/toolbar/vertical";
import { ToolbarDisabled } from "./demos/toolbar/disabled";
import { LabelPreview } from "./demos/label/preview";
import { LabelUsage } from "./demos/label/usage";
import { LabelInput } from "./demos/label/input";
import { LabelCheckbox } from "./demos/label/checkbox";
import { DialogPreview } from "./demos/dialog/preview";
import { DialogUsage } from "./demos/dialog/usage";
import { DialogBareFooter } from "./demos/dialog/bare-footer";
import { DialogScrolling } from "./demos/dialog/scrolling";
import { DialogNoCloseButton } from "./demos/dialog/no-close-button";
import { DialogControlled } from "./demos/dialog/controlled";
import { TabsPreview } from "./demos/tabs/preview";
import { TabsUsage } from "./demos/tabs/usage";
import { TabsUnderline } from "./demos/tabs/underline";
import { TabsVertical } from "./demos/tabs/vertical";
import { TabsDisabled } from "./demos/tabs/disabled";
import { TabsControlled } from "./demos/tabs/controlled";
import { FolderPreview } from "./demos/folder/preview";
import { FolderUsage } from "./demos/folder/usage";
import { FolderTones } from "./demos/folder/tones";
import { FolderItemsDemo } from "./demos/folder/items";
import { FolderStickerDemo } from "./demos/folder/sticker";
import { FolderBadgeDemo } from "./demos/folder/badge";
import { PocketCardPreview } from "./demos/pocket-card/preview";
import { PocketCardUsage } from "./demos/pocket-card/usage";
import { PocketCardTones } from "./demos/pocket-card/tones";
import { PocketCardChips } from "./demos/pocket-card/chips";
import { WindowPreview } from "./demos/window/preview";
import { WindowUsage } from "./demos/window/usage";
import { WindowContent } from "./demos/window/content";
import { CardPreview } from "./demos/card/preview";
import { CardUsage } from "./demos/card/usage";
import { CardActionExample } from "./demos/card/action";
import { CardFrameExample } from "./demos/card/frame";
import { ToggleGroupPreview } from "./demos/toggle-group/preview";
import { ToggleGroupUsage } from "./demos/toggle-group/usage";
import { ToggleGroupMultiple } from "./demos/toggle-group/multiple";
import { ToggleGroupSizes } from "./demos/toggle-group/sizes";
import { ToggleGroupVertical } from "./demos/toggle-group/vertical";
import { ToggleGroupSeparatorExample } from "./demos/toggle-group/separator";
import { ToggleGroupDisabled } from "./demos/toggle-group/disabled";
import { InputPreview } from "./demos/input/preview";
import { InputUsage } from "./demos/input/usage";
import { InputSizes } from "./demos/input/sizes";
import { InputTypes } from "./demos/input/types";
import { InputDisabled } from "./demos/input/disabled";
import { InputInvalid } from "./demos/input/invalid";
import { AlertDialogPreview } from "./demos/alert-dialog/preview";
import { AlertDialogUsage } from "./demos/alert-dialog/usage";
import { AlertDialogControlled } from "./demos/alert-dialog/controlled";
import { AlertDialogBare } from "./demos/alert-dialog/bare";
import { AccordionPreview } from "./demos/accordion/preview";
import { AccordionUsage } from "./demos/accordion/usage";
import { AccordionMultiple } from "./demos/accordion/multiple";
import { AccordionDisabled } from "./demos/accordion/disabled";
import { CodeBlockPreview } from "./demos/code-block/preview";
import { CodeBlockUsage } from "./demos/code-block/usage";
import { CodeBlockHighlighted } from "./demos/code-block/highlighted";
import { CodeBlockSaved } from "./demos/code-block/saved";
import { CodeBlockChildren } from "./demos/code-block/children";
import { PageControlPreview } from "./demos/page-control/preview";
import { PageControlUsage } from "./demos/page-control/usage";
import { PageControlInteractive } from "./demos/page-control/interactive";
import { SiteToolbarPreview } from "./demos/site-toolbar/preview";
import { SiteToolbarUsage } from "./demos/site-toolbar/usage";
import { SiteToolbarCurrent } from "./demos/site-toolbar/current";
import { SiteToolbarLink } from "./demos/site-toolbar/link";
import { ToastPreview } from "./demos/toast/preview";
import { ToastUsage } from "./demos/toast/usage";
import { ToastTypes } from "./demos/toast/types";
import { ToastAction } from "./demos/toast/action";
import { ToastPosition } from "./demos/toast/position";
import { ToastTimeout } from "./demos/toast/timeout";
import { AvatarPreview } from "./demos/avatar/preview";
import { AvatarUsage } from "./demos/avatar/usage";
import { AvatarFallbackDemo } from "./demos/avatar/fallback";
import { AvatarDelay } from "./demos/avatar/delay";
import { SeparatorPreview } from "./demos/separator/preview";
import { SeparatorUsage } from "./demos/separator/usage";
import { SeparatorVertical } from "./demos/separator/vertical";
import { ComboboxPreview } from "./demos/combobox/preview";
import { ComboboxUsage } from "./demos/combobox/usage";
import { ComboboxClear } from "./demos/combobox/clear";
import { ComboboxMultiple } from "./demos/combobox/multiple";
import { ComboboxGroups } from "./demos/combobox/groups";
import { ComboboxDisabled } from "./demos/combobox/disabled";
import { SelectPreview } from "./demos/select/preview";
import { SelectUsage } from "./demos/select/usage";
import { SelectSizes } from "./demos/select/sizes";
import { SelectGroups } from "./demos/select/groups";
import { SelectDisabled } from "./demos/select/disabled";
import { PopoverPreview } from "./demos/popover/preview";
import { PopoverUsage } from "./demos/popover/usage";
import { PopoverPlacement } from "./demos/popover/placement";
import { PopoverCloseDemo } from "./demos/popover/close";
import { PopoverTooltipStyle } from "./demos/popover/tooltip-style";
import { ButtonPairPreview } from "./demos/button-pair/preview";
import { ButtonPairUsage } from "./demos/button-pair/usage";
import { ButtonPairIcons } from "./demos/button-pair/icons";
import { NotificationPreview } from "./demos/notification/preview";
import { NotificationUsage } from "./demos/notification/usage";
import { NotificationTones } from "./demos/notification/tones";
import { StickyNotePreview } from "./demos/sticky-note/preview";
import { StickyNoteUsage } from "./demos/sticky-note/usage";
import { StickyNoteLongText } from "./demos/sticky-note/long-text";
import { MeterPreview } from "./demos/meter/preview";
import { MeterUsage } from "./demos/meter/usage";
import { MeterRange } from "./demos/meter/range";
import { MeterFormat } from "./demos/meter/format";
import { BadgePreview } from "./demos/badge/preview";
import { BadgeUsage } from "./demos/badge/usage";
import { BadgeVariants } from "./demos/badge/variants";
import { BadgeSizes } from "./demos/badge/sizes";
import { BadgeIcons } from "./demos/badge/icons";
import { BadgeLink } from "./demos/badge/link";
import { TablePreview } from "./demos/table/preview";
import { TableUsage } from "./demos/table/usage";
import { TableFooterExample } from "./demos/table/footer";
import { TableSelected } from "./demos/table/selected";
import { FieldPreview } from "./demos/field/preview";
import { FieldUsage } from "./demos/field/usage";
import { FieldErrorExample } from "./demos/field/error";
import { FieldValidate } from "./demos/field/validate";
import { FieldValidityExample } from "./demos/field/validity";
import { FieldItemExample } from "./demos/field/item";
import { FieldDisabled } from "./demos/field/disabled";
import { SwitchPreview } from "./demos/switch/preview";
import { SwitchUsage } from "./demos/switch/usage";
import { SwitchStates } from "./demos/switch/states";
import { SwitchControlled } from "./demos/switch/controlled";
import { SheetPreview } from "./demos/sheet/preview";
import { SheetUsage } from "./demos/sheet/usage";
import { SheetSides } from "./demos/sheet/sides";
import { SheetInset } from "./demos/sheet/inset";
import { SheetFooterExample } from "./demos/sheet/footer";
import { CardStackPreview } from "./demos/card-stack/preview";
import { CardStackUsage } from "./demos/card-stack/usage";
import { CardStackTones } from "./demos/card-stack/tones";
import { CardStackChips } from "./demos/card-stack/chips";
import { NotificationStackPreview } from "./demos/notification-stack/preview";
import { NotificationStackUsage } from "./demos/notification-stack/usage";
import { NotificationStackSingle } from "./demos/notification-stack/single";
import { TabBarPreview } from "./demos/tab-bar/preview";
import { TabBarUsage } from "./demos/tab-bar/usage";
import { TabBarLink } from "./demos/tab-bar/link";
import { SkeletonPreview } from "./demos/skeleton/preview";
import { SkeletonUsage } from "./demos/skeleton/usage";
import { SkeletonShapes } from "./demos/skeleton/shapes";
import { KbdPreview } from "./demos/kbd/preview";
import { KbdUsage } from "./demos/kbd/usage";
import { KbdGroupExample } from "./demos/kbd/group";
import { KbdIcon } from "./demos/kbd/icon";
import { KbdShortcut } from "./demos/kbd/shortcut";
import { AutocompletePreview } from "./demos/autocomplete/preview";
import { AutocompleteUsage } from "./demos/autocomplete/usage";
import { AutocompleteButtons } from "./demos/autocomplete/buttons";
import { AutocompleteSizes } from "./demos/autocomplete/sizes";
import { AutocompleteGroups } from "./demos/autocomplete/groups";
import { AutocompleteDisabled } from "./demos/autocomplete/disabled";
import { OTPFieldPreview } from "./demos/otp-field/preview";
import { OTPFieldUsage } from "./demos/otp-field/usage";
import { OTPFieldSizes } from "./demos/otp-field/sizes";
import { OTPFieldMasked } from "./demos/otp-field/masked";
import { OTPFieldLetters } from "./demos/otp-field/letters";
import { OTPFieldError } from "./demos/otp-field/error";
import { OTPFieldDisabled } from "./demos/otp-field/disabled";
import { DrawerPreview } from "./demos/drawer/preview";
import { DrawerUsage } from "./demos/drawer/usage";
import { DrawerPanelExample } from "./demos/drawer/panel";
import { DrawerPinned } from "./demos/drawer/pinned";
import { AppIconPreview } from "./demos/app-icon/preview";
import { AppIconUsage } from "./demos/app-icon/usage";
import { AppIconSizes } from "./demos/app-icon/sizes";
import { AppIconTones } from "./demos/app-icon/tones";
import { AppIconLabel } from "./demos/app-icon/label";
import { InstallCommandPreview } from "./demos/install-command/preview";
import { InstallCommandUsage } from "./demos/install-command/usage";
import { InstallCommandItems } from "./demos/install-command/items";
import { PriceCardPreview } from "./demos/price-card/preview";
import { PriceCardUsage } from "./demos/price-card/usage";
import { PriceCardFeatured } from "./demos/price-card/featured";
import { PriceCardLink } from "./demos/price-card/link";
import { AlertPreview } from "./demos/alert/preview";
import { AlertUsage } from "./demos/alert/usage";
import { AlertVariants } from "./demos/alert/variants";
import { AlertActionExample } from "./demos/alert/action";
import { AlertTitleOnly } from "./demos/alert/title-only";
import { ScrollAreaPreview } from "./demos/scroll-area/preview";
import { ScrollAreaUsage } from "./demos/scroll-area/usage";
import { ScrollAreaFade } from "./demos/scroll-area/fade";
import { ScrollAreaGutter } from "./demos/scroll-area/gutter";
import { CheckboxPreview } from "./demos/checkbox/preview";
import { CheckboxUsage } from "./demos/checkbox/usage";
import { CheckboxStates } from "./demos/checkbox/states";
import { CheckboxDisabled } from "./demos/checkbox/disabled";
import { CheckboxError } from "./demos/checkbox/error";
import { CheckboxControlled } from "./demos/checkbox/controlled";
import { RadioGroupPreview } from "./demos/radio-group/preview";
import { RadioGroupUsage } from "./demos/radio-group/usage";
import { RadioGroupDisabled } from "./demos/radio-group/disabled";
import { RadioGroupError } from "./demos/radio-group/error";
import { RadioGroupControlled } from "./demos/radio-group/controlled";
import { MenuPreview } from "./demos/menu/preview";
import { MenuUsage } from "./demos/menu/usage";
import { MenuGroups } from "./demos/menu/groups";
import { MenuCheckbox } from "./demos/menu/checkbox";
import { MenuRadio } from "./demos/menu/radio";
import { MenuSubmenu } from "./demos/menu/submenu";
import { MenuDisabled } from "./demos/menu/disabled";
import { AvatarStackPreview } from "./demos/avatar-stack/preview";
import { AvatarStackUsage } from "./demos/avatar-stack/usage";
import { AvatarStackTones } from "./demos/avatar-stack/tones";
import { AvatarStackSingle } from "./demos/avatar-stack/single";
import { ListGroupPreview } from "./demos/list-group/preview";
import { ListGroupUsage } from "./demos/list-group/usage";
import { ListGroupTones } from "./demos/list-group/tones";
import { ListGroupLinks } from "./demos/list-group/links";
import { StatusBadgePreview } from "./demos/status-badge/preview";
import { StatusBadgeUsage } from "./demos/status-badge/usage";
import { StatusBadgeTones } from "./demos/status-badge/tones";
import { StatusBadgeIcons } from "./demos/status-badge/icons";
import { EmptyPreview } from "./demos/empty/preview";
import { EmptyUsage } from "./demos/empty/usage";
import { EmptyMediaVariants } from "./demos/empty/media";
import { EmptyAction } from "./demos/empty/action";
import { FramePreview } from "./demos/frame/preview";
import { FrameUsage } from "./demos/frame/usage";
import { FramePanels } from "./demos/frame/panels";
import { FrameForm } from "./demos/frame/form";
import { CollapsiblePreview } from "./demos/collapsible/preview";
import { CollapsibleUsage } from "./demos/collapsible/usage";
import { CollapsibleOpen } from "./demos/collapsible/open";
import { CollapsibleAdvanced } from "./demos/collapsible/advanced";
import { BreadcrumbPreview } from "./demos/breadcrumb/preview";
import { BreadcrumbUsage } from "./demos/breadcrumb/usage";
import { BreadcrumbNextLink } from "./demos/breadcrumb/link";
import { FieldsetPreview } from "./demos/fieldset/preview";
import { FieldsetUsage } from "./demos/fieldset/usage";
import { FieldsetRadios } from "./demos/fieldset/radios";
import { FieldsetCheckboxes } from "./demos/fieldset/checkboxes";
import { CheckboxGroupPreview } from "./demos/checkbox-group/preview";
import { CheckboxGroupUsage } from "./demos/checkbox-group/usage";
import { CheckboxGroupParent } from "./demos/checkbox-group/parent";
import { CheckboxGroupDisabled } from "./demos/checkbox-group/disabled";
import { NumberFieldPreview } from "./demos/number-field/preview";
import { NumberFieldUsage } from "./demos/number-field/usage";
import { NumberFieldRange } from "./demos/number-field/range";
import { NumberFieldFormat } from "./demos/number-field/format";
import { SliderPreview } from "./demos/slider/preview";
import { SliderUsage } from "./demos/slider/usage";
import { SliderRange } from "./demos/slider/range";
import { SliderRtl } from "./demos/slider/rtl";
import { ProgressPreview } from "./demos/progress/preview";
import { ProgressUsage } from "./demos/progress/usage";
import { ProgressIndeterminate } from "./demos/progress/indeterminate";
import { ProgressFormat } from "./demos/progress/format";
import { BreadcrumbCollapsed } from "./demos/breadcrumb/collapsed";
import { SegmentedControlPreview } from "./demos/segmented-control/preview";
import { SegmentedControlUsage } from "./demos/segmented-control/usage";
import { SegmentedControlSizes } from "./demos/segmented-control/sizes";
import { SegmentedControlView } from "./demos/segmented-control/view";
import { SegmentedControlDisabled } from "./demos/segmented-control/disabled";
import { InputGroupPreview } from "./demos/input-group/preview";
import { InputGroupUsage } from "./demos/input-group/usage";
import { InputGroupTextAddon } from "./demos/input-group/text";
import { InputGroupCopyButton } from "./demos/input-group/button";
import { InputGroupTextareaFooter } from "./demos/input-group/textarea";
import { InputGroupDisabled } from "./demos/input-group/disabled";
import { PaginationPreview } from "./demos/pagination/preview";
import { PaginationUsage } from "./demos/pagination/usage";
import { PaginationNextLink } from "./demos/pagination/link";
import { PaginationEllipsisPages } from "./demos/pagination/ellipsis";
import { ContextMenuPreview } from "./demos/context-menu/preview";
import { ContextMenuUsage } from "./demos/context-menu/usage";
import { ContextMenuOptions } from "./demos/context-menu/options";
import { ContextMenuSubmenu } from "./demos/context-menu/submenu";
import { PreviewCardPreview } from "./demos/preview-card/preview";
import { PreviewCardUsage } from "./demos/preview-card/usage";
import { PreviewCardDelay } from "./demos/preview-card/delay";
import { PreviewCardPlacement } from "./demos/preview-card/placement";
import { CommandPreview } from "./demos/command/preview";
import { CommandUsage } from "./demos/command/usage";
import { CommandInline } from "./demos/command/inline";
import { CommandGroups } from "./demos/command/groups";
import { SidebarPreview } from "./demos/sidebar/preview";
import { SidebarUsage } from "./demos/sidebar/usage";
import { SidebarIcon } from "./demos/sidebar/icon";
import { SidebarSubmenu } from "./demos/sidebar/submenu";
import { AvatarGroupDemo } from "./demos/avatar/group";
import { LoaderPreview } from "./demos/loader/preview";
import { LoaderUsage } from "./demos/loader/usage";
import { LoaderSizes } from "./demos/loader/sizes";
import { LoaderPageLoad } from "./demos/loader/page-load";
import { LoaderSearch } from "./demos/loader/search";
import { LoaderTyping } from "./demos/loader/typing";
import { LoaderUpload } from "./demos/loader/upload";
import { LoaderGenerating } from "./demos/loader/generating";
import { LoaderRows } from "./demos/loader/rows";
import { ChatPreview } from "./demos/chat/preview";
import { ChatUsage } from "./demos/chat/usage";
import { ChatTeamDrawer } from "./demos/chat/team-drawer";
import { ChatSupportPanel } from "./demos/chat/support-panel";
import { ChatDirectMessage } from "./demos/chat/direct-message";
import { ChatStates } from "./demos/chat/states";
import { ChatDelivery } from "./demos/chat/delivery";
import { ComposerPreview } from "./demos/composer/preview";
import { ComposerUsage } from "./demos/composer/usage";
import { ComposerWithActions } from "./demos/composer/actions";
import { ComposerDisabled } from "./demos/composer/disabled";

export enum DemoName {
  GroupPreview = "group/preview",
  GroupUsage = "group/usage",
  GroupVertical = "group/vertical",
  GroupAddons = "group/addons",
  GroupSeparators = "group/separator",
  ToolbarPreview = "toolbar/preview",
  ToolbarUsage = "toolbar/usage",
  ToolbarInputAndLink = "toolbar/input-and-link",
  ToolbarVertical = "toolbar/vertical",
  ToolbarDisabled = "toolbar/disabled",
  LabelPreview = "label/preview",
  LabelUsage = "label/usage",
  LabelInput = "label/input",
  LabelCheckbox = "label/checkbox",
  DialogPreview = "dialog/preview",
  DialogUsage = "dialog/usage",
  DialogBareFooter = "dialog/bare-footer",
  DialogScrolling = "dialog/scrolling",
  DialogNoCloseButton = "dialog/no-close-button",
  DialogControlled = "dialog/controlled",
  TabsPreview = "tabs/preview",
  TabsUsage = "tabs/usage",
  TabsUnderline = "tabs/underline",
  TabsVertical = "tabs/vertical",
  TabsDisabled = "tabs/disabled",
  TabsControlled = "tabs/controlled",
  FolderPreview = "folder/preview",
  FolderUsage = "folder/usage",
  FolderTones = "folder/tones",
  FolderItemsDemo = "folder/items",
  FolderStickerDemo = "folder/sticker",
  FolderBadgeDemo = "folder/badge",
  PocketCardPreview = "pocket-card/preview",
  PocketCardUsage = "pocket-card/usage",
  PocketCardTones = "pocket-card/tones",
  PocketCardChips = "pocket-card/chips",
  WindowPreview = "window/preview",
  WindowUsage = "window/usage",
  WindowContent = "window/content",
  ButtonPreview = "button/preview",
  ButtonUsage = "button/usage",
  ButtonVariants = "button/variants",
  ButtonSizes = "button/sizes",
  ButtonIcons = "button/icons",
  ButtonDisabled = "button/disabled",
  ButtonLoading = "button/loading",
  ButtonDestructiveConfirm = "button/destructive-confirm",
  ButtonToolbar = "button/toolbar",
  ButtonSignIn = "button/sign-in",
  ButtonSplit = "button/split",
  ButtonLink = "button/link",
  BrandIconPreview = "brand-icon/preview",
  BrandIconUsage = "brand-icon/usage",
  BrandIconBrands = "brand-icon/brands",
  BrandIconSizes = "brand-icon/sizes",
  TogglePreview = "toggle/preview",
  ToggleUsage = "toggle/usage",
  ToggleVariants = "toggle/variants",
  ToggleSizes = "toggle/sizes",
  TogglePressed = "toggle/pressed",
  ToggleIcons = "toggle/icons",
  ToggleDisabled = "toggle/disabled",
  FormPreview = "form/preview",
  FormUsage = "form/usage",
  FormErrors = "form/errors",
  TextareaPreview = "textarea/preview",
  TextareaUsage = "textarea/usage",
  TextareaSizes = "textarea/sizes",
  TextareaDisabled = "textarea/disabled",
  TextareaError = "textarea/error",
  TooltipPreview = "tooltip/preview",
  TooltipUsage = "tooltip/usage",
  TooltipSides = "tooltip/sides",
  ChipPreview = "chip/preview",
  ChipUsage = "chip/usage",
  ChipTones = "chip/tones",
  ChipIcons = "chip/icons",
  OrbitPreview = "orbit/preview",
  OrbitUsage = "orbit/usage",
  OrbitRings = "orbit/rings",
  OrbitTones = "orbit/tones",
  TicketPreview = "ticket/preview",
  TicketUsage = "ticket/usage",
  TicketTones = "ticket/tones",
  SpinnerPreview = "spinner/preview",
  SpinnerUsage = "spinner/usage",
  SpinnerSizes = "spinner/sizes",
  SpinnerPending = "spinner/pending",
  CardPreview = "card/preview",
  CardUsage = "card/usage",
  CardAction = "card/action",
  CardFrame = "card/frame",
  ToggleGroupPreview = "toggle-group/preview",
  ToggleGroupUsage = "toggle-group/usage",
  ToggleGroupMultiple = "toggle-group/multiple",
  ToggleGroupSizes = "toggle-group/sizes",
  ToggleGroupVertical = "toggle-group/vertical",
  ToggleGroupSeparator = "toggle-group/separator",
  ToggleGroupDisabled = "toggle-group/disabled",
  InputPreview = "input/preview",
  InputUsage = "input/usage",
  InputSizes = "input/sizes",
  InputTypes = "input/types",
  InputDisabled = "input/disabled",
  InputInvalid = "input/invalid",
  AlertDialogPreview = "alert-dialog/preview",
  AlertDialogUsage = "alert-dialog/usage",
  AlertDialogControlled = "alert-dialog/controlled",
  AlertDialogBare = "alert-dialog/bare",
  AccordionPreview = "accordion/preview",
  AccordionUsage = "accordion/usage",
  AccordionMultiple = "accordion/multiple",
  AccordionDisabled = "accordion/disabled",
  CodeBlockPreview = "code-block/preview",
  CodeBlockUsage = "code-block/usage",
  CodeBlockHighlighted = "code-block/highlighted",
  CodeBlockSaved = "code-block/saved",
  CodeBlockChildren = "code-block/children",
  PageControlPreview = "page-control/preview",
  PageControlUsage = "page-control/usage",
  PageControlInteractive = "page-control/interactive",
  SiteToolbarPreview = "site-toolbar/preview",
  SiteToolbarUsage = "site-toolbar/usage",
  SiteToolbarCurrent = "site-toolbar/current",
  SiteToolbarLink = "site-toolbar/link",
  ToastPreview = "toast/preview",
  ToastUsage = "toast/usage",
  ToastTypes = "toast/types",
  ToastAction = "toast/action",
  ToastPosition = "toast/position",
  ToastTimeout = "toast/timeout",
  AvatarPreview = "avatar/preview",
  AvatarUsage = "avatar/usage",
  AvatarFallbackDemo = "avatar/fallback",
  AvatarDelay = "avatar/delay",
  SeparatorPreview = "separator/preview",
  SeparatorUsage = "separator/usage",
  SeparatorVertical = "separator/vertical",
  ComboboxPreview = "combobox/preview",
  ComboboxUsage = "combobox/usage",
  ComboboxClear = "combobox/clear",
  ComboboxMultiple = "combobox/multiple",
  ComboboxGroups = "combobox/groups",
  ComboboxDisabled = "combobox/disabled",
  SelectPreview = "select/preview",
  SelectUsage = "select/usage",
  SelectSizes = "select/sizes",
  SelectGroups = "select/groups",
  SelectDisabled = "select/disabled",
  PopoverPreview = "popover/preview",
  PopoverUsage = "popover/usage",
  PopoverPlacement = "popover/placement",
  PopoverCloseDemo = "popover/close",
  PopoverTooltipStyle = "popover/tooltip-style",
  ButtonPairPreview = "button-pair/preview",
  ButtonPairUsage = "button-pair/usage",
  ButtonPairIcons = "button-pair/icons",
  NotificationPreview = "notification/preview",
  NotificationUsage = "notification/usage",
  NotificationTones = "notification/tones",
  StickyNotePreview = "sticky-note/preview",
  StickyNoteUsage = "sticky-note/usage",
  StickyNoteLongText = "sticky-note/long-text",
  MeterPreview = "meter/preview",
  MeterUsage = "meter/usage",
  MeterRange = "meter/range",
  MeterFormat = "meter/format",
  BadgePreview = "badge/preview",
  BadgeUsage = "badge/usage",
  BadgeVariants = "badge/variants",
  BadgeSizes = "badge/sizes",
  BadgeIcons = "badge/icons",
  BadgeLink = "badge/link",
  TablePreview = "table/preview",
  TableUsage = "table/usage",
  TableFooter = "table/footer",
  TableSelected = "table/selected",
  FieldPreview = "field/preview",
  FieldUsage = "field/usage",
  FieldError = "field/error",
  FieldValidate = "field/validate",
  FieldValidity = "field/validity",
  FieldItem = "field/item",
  FieldDisabled = "field/disabled",
  SwitchPreview = "switch/preview",
  SwitchUsage = "switch/usage",
  SwitchStates = "switch/states",
  SwitchControlled = "switch/controlled",
  SheetPreview = "sheet/preview",
  SheetUsage = "sheet/usage",
  SheetSides = "sheet/sides",
  SheetInset = "sheet/inset",
  SheetFooter = "sheet/footer",
  CardStackPreview = "card-stack/preview",
  CardStackUsage = "card-stack/usage",
  CardStackTones = "card-stack/tones",
  CardStackChips = "card-stack/chips",
  NotificationStackPreview = "notification-stack/preview",
  NotificationStackUsage = "notification-stack/usage",
  NotificationStackSingle = "notification-stack/single",
  TabBarPreview = "tab-bar/preview",
  TabBarUsage = "tab-bar/usage",
  TabBarLink = "tab-bar/link",
  SkeletonPreview = "skeleton/preview",
  SkeletonUsage = "skeleton/usage",
  SkeletonShapes = "skeleton/shapes",
  KbdPreview = "kbd/preview",
  KbdUsage = "kbd/usage",
  KbdGroup = "kbd/group",
  KbdIcon = "kbd/icon",
  KbdShortcut = "kbd/shortcut",
  AutocompletePreview = "autocomplete/preview",
  AutocompleteUsage = "autocomplete/usage",
  AutocompleteButtons = "autocomplete/buttons",
  AutocompleteSizes = "autocomplete/sizes",
  AutocompleteGroups = "autocomplete/groups",
  AutocompleteDisabled = "autocomplete/disabled",
  OTPFieldPreview = "otp-field/preview",
  OTPFieldUsage = "otp-field/usage",
  OTPFieldSizes = "otp-field/sizes",
  OTPFieldMasked = "otp-field/masked",
  OTPFieldLetters = "otp-field/letters",
  OTPFieldError = "otp-field/error",
  OTPFieldDisabled = "otp-field/disabled",
  DrawerPreview = "drawer/preview",
  DrawerUsage = "drawer/usage",
  DrawerPanel = "drawer/panel",
  DrawerPinned = "drawer/pinned",
  AppIconPreview = "app-icon/preview",
  AppIconUsage = "app-icon/usage",
  AppIconSizes = "app-icon/sizes",
  AppIconTones = "app-icon/tones",
  AppIconLabel = "app-icon/label",
  InstallCommandPreview = "install-command/preview",
  InstallCommandUsage = "install-command/usage",
  InstallCommandItems = "install-command/items",
  PriceCardPreview = "price-card/preview",
  PriceCardUsage = "price-card/usage",
  PriceCardFeatured = "price-card/featured",
  PriceCardLink = "price-card/link",
  AlertPreview = "alert/preview",
  AlertUsage = "alert/usage",
  AlertVariants = "alert/variants",
  AlertAction = "alert/action",
  AlertTitleOnly = "alert/title-only",
  ScrollAreaPreview = "scroll-area/preview",
  ScrollAreaUsage = "scroll-area/usage",
  ScrollAreaFade = "scroll-area/fade",
  ScrollAreaGutter = "scroll-area/gutter",
  CheckboxPreview = "checkbox/preview",
  CheckboxUsage = "checkbox/usage",
  CheckboxStates = "checkbox/states",
  CheckboxDisabled = "checkbox/disabled",
  CheckboxError = "checkbox/error",
  CheckboxControlled = "checkbox/controlled",
  RadioGroupPreview = "radio-group/preview",
  RadioGroupUsage = "radio-group/usage",
  RadioGroupDisabled = "radio-group/disabled",
  RadioGroupError = "radio-group/error",
  RadioGroupControlled = "radio-group/controlled",
  MenuPreview = "menu/preview",
  MenuUsage = "menu/usage",
  MenuGroups = "menu/groups",
  MenuCheckbox = "menu/checkbox",
  MenuRadio = "menu/radio",
  MenuSubmenu = "menu/submenu",
  MenuDisabled = "menu/disabled",
  AvatarStackPreview = "avatar-stack/preview",
  AvatarStackUsage = "avatar-stack/usage",
  AvatarStackTones = "avatar-stack/tones",
  AvatarStackSingle = "avatar-stack/single",
  ListGroupPreview = "list-group/preview",
  ListGroupUsage = "list-group/usage",
  ListGroupTones = "list-group/tones",
  ListGroupLinks = "list-group/links",
  StatusBadgePreview = "status-badge/preview",
  StatusBadgeUsage = "status-badge/usage",
  StatusBadgeTones = "status-badge/tones",
  StatusBadgeIcons = "status-badge/icons",
  EmptyPreview = "empty/preview",
  EmptyUsage = "empty/usage",
  EmptyMedia = "empty/media",
  EmptyAction = "empty/action",
  FramePreview = "frame/preview",
  FrameUsage = "frame/usage",
  FramePanels = "frame/panels",
  FrameForm = "frame/form",
  CollapsiblePreview = "collapsible/preview",
  CollapsibleUsage = "collapsible/usage",
  CollapsibleOpen = "collapsible/open",
  CollapsibleAdvanced = "collapsible/advanced",
  BreadcrumbPreview = "breadcrumb/preview",
  BreadcrumbUsage = "breadcrumb/usage",
  BreadcrumbLink = "breadcrumb/link",
  BreadcrumbCollapsed = "breadcrumb/collapsed",
  FieldsetPreview = "fieldset/preview",
  FieldsetUsage = "fieldset/usage",
  FieldsetRadios = "fieldset/radios",
  FieldsetCheckboxes = "fieldset/checkboxes",
  CheckboxGroupPreview = "checkbox-group/preview",
  CheckboxGroupUsage = "checkbox-group/usage",
  CheckboxGroupParent = "checkbox-group/parent",
  CheckboxGroupDisabled = "checkbox-group/disabled",
  NumberFieldPreview = "number-field/preview",
  NumberFieldUsage = "number-field/usage",
  NumberFieldRange = "number-field/range",
  NumberFieldFormat = "number-field/format",
  SliderPreview = "slider/preview",
  SliderUsage = "slider/usage",
  SliderRange = "slider/range",
  SliderRtl = "slider/rtl",
  ProgressPreview = "progress/preview",
  ProgressUsage = "progress/usage",
  ProgressIndeterminate = "progress/indeterminate",
  ProgressFormat = "progress/format",
  SegmentedControlPreview = "segmented-control/preview",
  SegmentedControlUsage = "segmented-control/usage",
  SegmentedControlSizes = "segmented-control/sizes",
  SegmentedControlView = "segmented-control/view",
  SegmentedControlDisabled = "segmented-control/disabled",
  InputGroupPreview = "input-group/preview",
  InputGroupUsage = "input-group/usage",
  InputGroupText = "input-group/text",
  InputGroupButton = "input-group/button",
  InputGroupTextarea = "input-group/textarea",
  InputGroupDisabled = "input-group/disabled",
  PaginationPreview = "pagination/preview",
  PaginationUsage = "pagination/usage",
  PaginationLink = "pagination/link",
  PaginationEllipsis = "pagination/ellipsis",
  ContextMenuPreview = "context-menu/preview",
  ContextMenuUsage = "context-menu/usage",
  ContextMenuOptions = "context-menu/options",
  ContextMenuSubmenu = "context-menu/submenu",
  PreviewCardPreview = "preview-card/preview",
  PreviewCardUsage = "preview-card/usage",
  PreviewCardDelay = "preview-card/delay",
  PreviewCardPlacement = "preview-card/placement",
  CommandPreview = "command/preview",
  CommandUsage = "command/usage",
  CommandInline = "command/inline",
  CommandGroups = "command/groups",
  SidebarPreview = "sidebar/preview",
  SidebarUsage = "sidebar/usage",
  SidebarIcon = "sidebar/icon",
  SidebarSubmenu = "sidebar/submenu",
  AvatarGroup = "avatar/group",
  LoaderPreview = "loader/preview",
  LoaderUsage = "loader/usage",
  LoaderSizes = "loader/sizes",
  LoaderPageLoad = "loader/page-load",
  LoaderSearch = "loader/search",
  LoaderTyping = "loader/typing",
  LoaderUpload = "loader/upload",
  LoaderGenerating = "loader/generating",
  LoaderRows = "loader/rows",
  ChatPreview = "chat/preview",
  ChatUsage = "chat/usage",
  ChatTeamDrawer = "chat/team-drawer",
  ChatSupportPanel = "chat/support-panel",
  ChatDirectMessage = "chat/direct-message",
  ChatStates = "chat/states",
  ChatDelivery = "chat/delivery",
  ComposerPreview = "composer/preview",
  ComposerUsage = "composer/usage",
  ComposerActions = "composer/actions",
  ComposerDisabled = "composer/disabled",
}

export const demos: Record<DemoName, ComponentType> = {
  [DemoName.GroupPreview]: GroupPreview,
  [DemoName.GroupUsage]: GroupUsage,
  [DemoName.GroupVertical]: GroupVertical,
  [DemoName.GroupAddons]: GroupAddons,
  [DemoName.GroupSeparators]: GroupSeparators,
  [DemoName.ToolbarPreview]: ToolbarPreview,
  [DemoName.ToolbarUsage]: ToolbarUsage,
  [DemoName.ToolbarInputAndLink]: ToolbarInputAndLink,
  [DemoName.ToolbarVertical]: ToolbarVertical,
  [DemoName.ToolbarDisabled]: ToolbarDisabled,
  [DemoName.LabelPreview]: LabelPreview,
  [DemoName.LabelUsage]: LabelUsage,
  [DemoName.LabelInput]: LabelInput,
  [DemoName.LabelCheckbox]: LabelCheckbox,
  [DemoName.DialogPreview]: DialogPreview,
  [DemoName.DialogUsage]: DialogUsage,
  [DemoName.DialogBareFooter]: DialogBareFooter,
  [DemoName.DialogScrolling]: DialogScrolling,
  [DemoName.DialogNoCloseButton]: DialogNoCloseButton,
  [DemoName.DialogControlled]: DialogControlled,
  [DemoName.TabsPreview]: TabsPreview,
  [DemoName.TabsUsage]: TabsUsage,
  [DemoName.TabsUnderline]: TabsUnderline,
  [DemoName.TabsVertical]: TabsVertical,
  [DemoName.TabsDisabled]: TabsDisabled,
  [DemoName.TabsControlled]: TabsControlled,
  [DemoName.FolderPreview]: FolderPreview,
  [DemoName.FolderUsage]: FolderUsage,
  [DemoName.FolderTones]: FolderTones,
  [DemoName.FolderItemsDemo]: FolderItemsDemo,
  [DemoName.FolderStickerDemo]: FolderStickerDemo,
  [DemoName.FolderBadgeDemo]: FolderBadgeDemo,
  [DemoName.PocketCardPreview]: PocketCardPreview,
  [DemoName.PocketCardUsage]: PocketCardUsage,
  [DemoName.PocketCardTones]: PocketCardTones,
  [DemoName.PocketCardChips]: PocketCardChips,
  [DemoName.WindowPreview]: WindowPreview,
  [DemoName.WindowUsage]: WindowUsage,
  [DemoName.WindowContent]: WindowContent,
  [DemoName.ButtonPreview]: ButtonPreview,
  [DemoName.ButtonUsage]: ButtonUsage,
  [DemoName.ButtonVariants]: ButtonVariants,
  [DemoName.ButtonSizes]: ButtonSizes,
  [DemoName.ButtonIcons]: ButtonIcons,
  [DemoName.ButtonDisabled]: ButtonDisabled,
  [DemoName.ButtonLoading]: ButtonLoading,
  [DemoName.ButtonDestructiveConfirm]: ButtonDestructiveConfirm,
  [DemoName.ButtonToolbar]: ButtonToolbar,
  [DemoName.ButtonSignIn]: ButtonSignIn,
  [DemoName.ButtonSplit]: ButtonSplit,
  [DemoName.ButtonLink]: ButtonLink,
  [DemoName.BrandIconPreview]: BrandIconPreview,
  [DemoName.BrandIconUsage]: BrandIconUsage,
  [DemoName.BrandIconBrands]: BrandIconBrands,
  [DemoName.BrandIconSizes]: BrandIconSizes,
  [DemoName.TogglePreview]: TogglePreview,
  [DemoName.ToggleUsage]: ToggleUsage,
  [DemoName.ToggleVariants]: ToggleVariants,
  [DemoName.ToggleSizes]: ToggleSizes,
  [DemoName.TogglePressed]: TogglePressed,
  [DemoName.ToggleIcons]: ToggleIcons,
  [DemoName.ToggleDisabled]: ToggleDisabled,
  [DemoName.FormPreview]: FormPreview,
  [DemoName.FormUsage]: FormUsage,
  [DemoName.FormErrors]: FormErrors,
  [DemoName.TextareaPreview]: TextareaPreview,
  [DemoName.TextareaUsage]: TextareaUsage,
  [DemoName.TextareaSizes]: TextareaSizes,
  [DemoName.TextareaDisabled]: TextareaDisabled,
  [DemoName.TextareaError]: TextareaError,
  [DemoName.TooltipPreview]: TooltipPreview,
  [DemoName.TooltipUsage]: TooltipUsage,
  [DemoName.TooltipSides]: TooltipSides,
  [DemoName.ChipPreview]: ChipPreview,
  [DemoName.ChipUsage]: ChipUsage,
  [DemoName.ChipTones]: ChipTones,
  [DemoName.ChipIcons]: ChipIcons,
  [DemoName.OrbitPreview]: OrbitPreview,
  [DemoName.OrbitUsage]: OrbitUsage,
  [DemoName.OrbitRings]: OrbitRings,
  [DemoName.OrbitTones]: OrbitTones,
  [DemoName.TicketPreview]: TicketPreview,
  [DemoName.TicketUsage]: TicketUsage,
  [DemoName.TicketTones]: TicketTones,
  [DemoName.SpinnerPreview]: SpinnerPreview,
  [DemoName.SpinnerUsage]: SpinnerUsage,
  [DemoName.SpinnerSizes]: SpinnerSizes,
  [DemoName.SpinnerPending]: SpinnerPending,
  [DemoName.CardPreview]: CardPreview,
  [DemoName.CardUsage]: CardUsage,
  [DemoName.CardAction]: CardActionExample,
  [DemoName.CardFrame]: CardFrameExample,
  [DemoName.ToggleGroupPreview]: ToggleGroupPreview,
  [DemoName.ToggleGroupUsage]: ToggleGroupUsage,
  [DemoName.ToggleGroupMultiple]: ToggleGroupMultiple,
  [DemoName.ToggleGroupSizes]: ToggleGroupSizes,
  [DemoName.ToggleGroupVertical]: ToggleGroupVertical,
  [DemoName.ToggleGroupSeparator]: ToggleGroupSeparatorExample,
  [DemoName.ToggleGroupDisabled]: ToggleGroupDisabled,
  [DemoName.InputPreview]: InputPreview,
  [DemoName.InputUsage]: InputUsage,
  [DemoName.InputSizes]: InputSizes,
  [DemoName.InputTypes]: InputTypes,
  [DemoName.InputDisabled]: InputDisabled,
  [DemoName.InputInvalid]: InputInvalid,
  [DemoName.AlertDialogPreview]: AlertDialogPreview,
  [DemoName.AlertDialogUsage]: AlertDialogUsage,
  [DemoName.AlertDialogControlled]: AlertDialogControlled,
  [DemoName.AlertDialogBare]: AlertDialogBare,
  [DemoName.AccordionPreview]: AccordionPreview,
  [DemoName.AccordionUsage]: AccordionUsage,
  [DemoName.AccordionMultiple]: AccordionMultiple,
  [DemoName.AccordionDisabled]: AccordionDisabled,
  [DemoName.CodeBlockPreview]: CodeBlockPreview,
  [DemoName.CodeBlockUsage]: CodeBlockUsage,
  [DemoName.CodeBlockHighlighted]: CodeBlockHighlighted,
  [DemoName.CodeBlockSaved]: CodeBlockSaved,
  [DemoName.CodeBlockChildren]: CodeBlockChildren,
  [DemoName.PageControlPreview]: PageControlPreview,
  [DemoName.PageControlUsage]: PageControlUsage,
  [DemoName.PageControlInteractive]: PageControlInteractive,
  [DemoName.SiteToolbarPreview]: SiteToolbarPreview,
  [DemoName.SiteToolbarUsage]: SiteToolbarUsage,
  [DemoName.SiteToolbarCurrent]: SiteToolbarCurrent,
  [DemoName.SiteToolbarLink]: SiteToolbarLink,
  [DemoName.ToastPreview]: ToastPreview,
  [DemoName.ToastUsage]: ToastUsage,
  [DemoName.ToastTypes]: ToastTypes,
  [DemoName.ToastAction]: ToastAction,
  [DemoName.ToastPosition]: ToastPosition,
  [DemoName.ToastTimeout]: ToastTimeout,
  [DemoName.AvatarPreview]: AvatarPreview,
  [DemoName.AvatarUsage]: AvatarUsage,
  [DemoName.AvatarFallbackDemo]: AvatarFallbackDemo,
  [DemoName.AvatarDelay]: AvatarDelay,
  [DemoName.SeparatorPreview]: SeparatorPreview,
  [DemoName.SeparatorUsage]: SeparatorUsage,
  [DemoName.SeparatorVertical]: SeparatorVertical,
  [DemoName.ComboboxPreview]: ComboboxPreview,
  [DemoName.ComboboxUsage]: ComboboxUsage,
  [DemoName.ComboboxClear]: ComboboxClear,
  [DemoName.ComboboxMultiple]: ComboboxMultiple,
  [DemoName.ComboboxGroups]: ComboboxGroups,
  [DemoName.ComboboxDisabled]: ComboboxDisabled,
  [DemoName.SelectPreview]: SelectPreview,
  [DemoName.SelectUsage]: SelectUsage,
  [DemoName.SelectSizes]: SelectSizes,
  [DemoName.SelectGroups]: SelectGroups,
  [DemoName.SelectDisabled]: SelectDisabled,
  [DemoName.PopoverPreview]: PopoverPreview,
  [DemoName.PopoverUsage]: PopoverUsage,
  [DemoName.PopoverPlacement]: PopoverPlacement,
  [DemoName.PopoverCloseDemo]: PopoverCloseDemo,
  [DemoName.PopoverTooltipStyle]: PopoverTooltipStyle,
  [DemoName.ButtonPairPreview]: ButtonPairPreview,
  [DemoName.ButtonPairUsage]: ButtonPairUsage,
  [DemoName.ButtonPairIcons]: ButtonPairIcons,
  [DemoName.NotificationPreview]: NotificationPreview,
  [DemoName.NotificationUsage]: NotificationUsage,
  [DemoName.NotificationTones]: NotificationTones,
  [DemoName.StickyNotePreview]: StickyNotePreview,
  [DemoName.StickyNoteUsage]: StickyNoteUsage,
  [DemoName.StickyNoteLongText]: StickyNoteLongText,
  [DemoName.MeterPreview]: MeterPreview,
  [DemoName.MeterUsage]: MeterUsage,
  [DemoName.MeterRange]: MeterRange,
  [DemoName.MeterFormat]: MeterFormat,
  [DemoName.BadgePreview]: BadgePreview,
  [DemoName.BadgeUsage]: BadgeUsage,
  [DemoName.BadgeVariants]: BadgeVariants,
  [DemoName.BadgeSizes]: BadgeSizes,
  [DemoName.BadgeIcons]: BadgeIcons,
  [DemoName.BadgeLink]: BadgeLink,
  [DemoName.TablePreview]: TablePreview,
  [DemoName.TableUsage]: TableUsage,
  [DemoName.TableFooter]: TableFooterExample,
  [DemoName.TableSelected]: TableSelected,
  [DemoName.FieldPreview]: FieldPreview,
  [DemoName.FieldUsage]: FieldUsage,
  [DemoName.FieldError]: FieldErrorExample,
  [DemoName.FieldValidate]: FieldValidate,
  [DemoName.FieldValidity]: FieldValidityExample,
  [DemoName.FieldItem]: FieldItemExample,
  [DemoName.FieldDisabled]: FieldDisabled,
  [DemoName.SwitchPreview]: SwitchPreview,
  [DemoName.SwitchUsage]: SwitchUsage,
  [DemoName.SwitchStates]: SwitchStates,
  [DemoName.SwitchControlled]: SwitchControlled,
  [DemoName.SheetPreview]: SheetPreview,
  [DemoName.SheetUsage]: SheetUsage,
  [DemoName.SheetSides]: SheetSides,
  [DemoName.SheetInset]: SheetInset,
  [DemoName.SheetFooter]: SheetFooterExample,
  [DemoName.CardStackPreview]: CardStackPreview,
  [DemoName.CardStackUsage]: CardStackUsage,
  [DemoName.CardStackTones]: CardStackTones,
  [DemoName.CardStackChips]: CardStackChips,
  [DemoName.NotificationStackPreview]: NotificationStackPreview,
  [DemoName.NotificationStackUsage]: NotificationStackUsage,
  [DemoName.NotificationStackSingle]: NotificationStackSingle,
  [DemoName.TabBarPreview]: TabBarPreview,
  [DemoName.TabBarUsage]: TabBarUsage,
  [DemoName.TabBarLink]: TabBarLink,
  [DemoName.SkeletonPreview]: SkeletonPreview,
  [DemoName.SkeletonUsage]: SkeletonUsage,
  [DemoName.SkeletonShapes]: SkeletonShapes,
  [DemoName.KbdPreview]: KbdPreview,
  [DemoName.KbdUsage]: KbdUsage,
  [DemoName.KbdGroup]: KbdGroupExample,
  [DemoName.KbdIcon]: KbdIcon,
  [DemoName.KbdShortcut]: KbdShortcut,
  [DemoName.AutocompletePreview]: AutocompletePreview,
  [DemoName.AutocompleteUsage]: AutocompleteUsage,
  [DemoName.AutocompleteButtons]: AutocompleteButtons,
  [DemoName.AutocompleteSizes]: AutocompleteSizes,
  [DemoName.AutocompleteGroups]: AutocompleteGroups,
  [DemoName.AutocompleteDisabled]: AutocompleteDisabled,
  [DemoName.OTPFieldPreview]: OTPFieldPreview,
  [DemoName.OTPFieldUsage]: OTPFieldUsage,
  [DemoName.OTPFieldSizes]: OTPFieldSizes,
  [DemoName.OTPFieldMasked]: OTPFieldMasked,
  [DemoName.OTPFieldLetters]: OTPFieldLetters,
  [DemoName.OTPFieldError]: OTPFieldError,
  [DemoName.OTPFieldDisabled]: OTPFieldDisabled,
  [DemoName.DrawerPreview]: DrawerPreview,
  [DemoName.DrawerUsage]: DrawerUsage,
  [DemoName.DrawerPanel]: DrawerPanelExample,
  [DemoName.DrawerPinned]: DrawerPinned,
  [DemoName.AppIconPreview]: AppIconPreview,
  [DemoName.AppIconUsage]: AppIconUsage,
  [DemoName.AppIconSizes]: AppIconSizes,
  [DemoName.AppIconTones]: AppIconTones,
  [DemoName.AppIconLabel]: AppIconLabel,
  [DemoName.InstallCommandPreview]: InstallCommandPreview,
  [DemoName.InstallCommandUsage]: InstallCommandUsage,
  [DemoName.InstallCommandItems]: InstallCommandItems,
  [DemoName.PriceCardPreview]: PriceCardPreview,
  [DemoName.PriceCardUsage]: PriceCardUsage,
  [DemoName.PriceCardFeatured]: PriceCardFeatured,
  [DemoName.PriceCardLink]: PriceCardLink,
  [DemoName.AlertPreview]: AlertPreview,
  [DemoName.AlertUsage]: AlertUsage,
  [DemoName.AlertVariants]: AlertVariants,
  [DemoName.AlertAction]: AlertActionExample,
  [DemoName.AlertTitleOnly]: AlertTitleOnly,
  [DemoName.ScrollAreaPreview]: ScrollAreaPreview,
  [DemoName.ScrollAreaUsage]: ScrollAreaUsage,
  [DemoName.ScrollAreaFade]: ScrollAreaFade,
  [DemoName.ScrollAreaGutter]: ScrollAreaGutter,
  [DemoName.CheckboxPreview]: CheckboxPreview,
  [DemoName.CheckboxUsage]: CheckboxUsage,
  [DemoName.CheckboxStates]: CheckboxStates,
  [DemoName.CheckboxDisabled]: CheckboxDisabled,
  [DemoName.CheckboxError]: CheckboxError,
  [DemoName.CheckboxControlled]: CheckboxControlled,
  [DemoName.RadioGroupPreview]: RadioGroupPreview,
  [DemoName.RadioGroupUsage]: RadioGroupUsage,
  [DemoName.RadioGroupDisabled]: RadioGroupDisabled,
  [DemoName.RadioGroupError]: RadioGroupError,
  [DemoName.RadioGroupControlled]: RadioGroupControlled,
  [DemoName.MenuPreview]: MenuPreview,
  [DemoName.MenuUsage]: MenuUsage,
  [DemoName.MenuGroups]: MenuGroups,
  [DemoName.MenuCheckbox]: MenuCheckbox,
  [DemoName.MenuRadio]: MenuRadio,
  [DemoName.MenuSubmenu]: MenuSubmenu,
  [DemoName.MenuDisabled]: MenuDisabled,
  [DemoName.AvatarStackPreview]: AvatarStackPreview,
  [DemoName.AvatarStackUsage]: AvatarStackUsage,
  [DemoName.AvatarStackTones]: AvatarStackTones,
  [DemoName.AvatarStackSingle]: AvatarStackSingle,
  [DemoName.ListGroupPreview]: ListGroupPreview,
  [DemoName.ListGroupUsage]: ListGroupUsage,
  [DemoName.ListGroupTones]: ListGroupTones,
  [DemoName.ListGroupLinks]: ListGroupLinks,
  [DemoName.StatusBadgePreview]: StatusBadgePreview,
  [DemoName.StatusBadgeUsage]: StatusBadgeUsage,
  [DemoName.StatusBadgeTones]: StatusBadgeTones,
  [DemoName.StatusBadgeIcons]: StatusBadgeIcons,
  [DemoName.EmptyPreview]: EmptyPreview,
  [DemoName.EmptyUsage]: EmptyUsage,
  [DemoName.EmptyMedia]: EmptyMediaVariants,
  [DemoName.EmptyAction]: EmptyAction,
  [DemoName.FramePreview]: FramePreview,
  [DemoName.FrameUsage]: FrameUsage,
  [DemoName.FramePanels]: FramePanels,
  [DemoName.FrameForm]: FrameForm,
  [DemoName.CollapsiblePreview]: CollapsiblePreview,
  [DemoName.CollapsibleUsage]: CollapsibleUsage,
  [DemoName.CollapsibleOpen]: CollapsibleOpen,
  [DemoName.CollapsibleAdvanced]: CollapsibleAdvanced,
  [DemoName.BreadcrumbPreview]: BreadcrumbPreview,
  [DemoName.BreadcrumbUsage]: BreadcrumbUsage,
  [DemoName.BreadcrumbLink]: BreadcrumbNextLink,
  [DemoName.BreadcrumbCollapsed]: BreadcrumbCollapsed,
  [DemoName.FieldsetPreview]: FieldsetPreview,
  [DemoName.FieldsetUsage]: FieldsetUsage,
  [DemoName.FieldsetRadios]: FieldsetRadios,
  [DemoName.FieldsetCheckboxes]: FieldsetCheckboxes,
  [DemoName.CheckboxGroupPreview]: CheckboxGroupPreview,
  [DemoName.CheckboxGroupUsage]: CheckboxGroupUsage,
  [DemoName.CheckboxGroupParent]: CheckboxGroupParent,
  [DemoName.CheckboxGroupDisabled]: CheckboxGroupDisabled,
  [DemoName.NumberFieldPreview]: NumberFieldPreview,
  [DemoName.NumberFieldUsage]: NumberFieldUsage,
  [DemoName.NumberFieldRange]: NumberFieldRange,
  [DemoName.NumberFieldFormat]: NumberFieldFormat,
  [DemoName.SliderPreview]: SliderPreview,
  [DemoName.SliderUsage]: SliderUsage,
  [DemoName.SliderRange]: SliderRange,
  [DemoName.SliderRtl]: SliderRtl,
  [DemoName.ProgressPreview]: ProgressPreview,
  [DemoName.ProgressUsage]: ProgressUsage,
  [DemoName.ProgressIndeterminate]: ProgressIndeterminate,
  [DemoName.ProgressFormat]: ProgressFormat,
  [DemoName.SegmentedControlPreview]: SegmentedControlPreview,
  [DemoName.SegmentedControlUsage]: SegmentedControlUsage,
  [DemoName.SegmentedControlSizes]: SegmentedControlSizes,
  [DemoName.SegmentedControlView]: SegmentedControlView,
  [DemoName.SegmentedControlDisabled]: SegmentedControlDisabled,
  [DemoName.InputGroupPreview]: InputGroupPreview,
  [DemoName.InputGroupUsage]: InputGroupUsage,
  [DemoName.InputGroupText]: InputGroupTextAddon,
  [DemoName.InputGroupButton]: InputGroupCopyButton,
  [DemoName.InputGroupTextarea]: InputGroupTextareaFooter,
  [DemoName.InputGroupDisabled]: InputGroupDisabled,
  [DemoName.PaginationPreview]: PaginationPreview,
  [DemoName.PaginationUsage]: PaginationUsage,
  [DemoName.PaginationLink]: PaginationNextLink,
  [DemoName.PaginationEllipsis]: PaginationEllipsisPages,
  [DemoName.ContextMenuPreview]: ContextMenuPreview,
  [DemoName.ContextMenuUsage]: ContextMenuUsage,
  [DemoName.ContextMenuOptions]: ContextMenuOptions,
  [DemoName.ContextMenuSubmenu]: ContextMenuSubmenu,
  [DemoName.PreviewCardPreview]: PreviewCardPreview,
  [DemoName.PreviewCardUsage]: PreviewCardUsage,
  [DemoName.PreviewCardDelay]: PreviewCardDelay,
  [DemoName.PreviewCardPlacement]: PreviewCardPlacement,
  [DemoName.CommandPreview]: CommandPreview,
  [DemoName.CommandUsage]: CommandUsage,
  [DemoName.CommandInline]: CommandInline,
  [DemoName.CommandGroups]: CommandGroups,
  [DemoName.SidebarPreview]: SidebarPreview,
  [DemoName.SidebarUsage]: SidebarUsage,
  [DemoName.SidebarIcon]: SidebarIcon,
  [DemoName.SidebarSubmenu]: SidebarSubmenu,
  [DemoName.AvatarGroup]: AvatarGroupDemo,
  [DemoName.LoaderPreview]: LoaderPreview,
  [DemoName.LoaderUsage]: LoaderUsage,
  [DemoName.LoaderSizes]: LoaderSizes,
  [DemoName.LoaderPageLoad]: LoaderPageLoad,
  [DemoName.LoaderSearch]: LoaderSearch,
  [DemoName.LoaderTyping]: LoaderTyping,
  [DemoName.LoaderUpload]: LoaderUpload,
  [DemoName.LoaderGenerating]: LoaderGenerating,
  [DemoName.LoaderRows]: LoaderRows,
  [DemoName.ChatPreview]: ChatPreview,
  [DemoName.ChatUsage]: ChatUsage,
  [DemoName.ChatTeamDrawer]: ChatTeamDrawer,
  [DemoName.ChatSupportPanel]: ChatSupportPanel,
  [DemoName.ChatDirectMessage]: ChatDirectMessage,
  [DemoName.ChatStates]: ChatStates,
  [DemoName.ChatDelivery]: ChatDelivery,
  [DemoName.ComposerPreview]: ComposerPreview,
  [DemoName.ComposerUsage]: ComposerUsage,
  [DemoName.ComposerActions]: ComposerWithActions,
  [DemoName.ComposerDisabled]: ComposerDisabled,
};
