import type { ComponentType } from "react";

import { GroupAddons } from "../demos/group/addons";
import { GroupIssueSearch } from "../demos/group/issue-search";
import { GroupPreview } from "../demos/group/preview";
import { GroupPrice } from "../demos/group/price";
import { GroupSeparators } from "../demos/group/separator";
import { GroupStarCount } from "../demos/group/star-count";
import { GroupUsage } from "../demos/group/usage";
import { GroupVertical } from "../demos/group/vertical";
import { GroupWeekNavigation } from "../demos/group/week-navigation";
import { InputGroupCopyButton } from "../demos/input-group/button";
import { InputGroupDisabled } from "../demos/input-group/disabled";
import { InputGroupPassword } from "../demos/input-group/password";
import { InputGroupPreview } from "../demos/input-group/preview";
import { InputGroupSearchClear } from "../demos/input-group/search-clear";
import { InputGroupTextAddon } from "../demos/input-group/text";
import { InputGroupTextareaFooter } from "../demos/input-group/textarea";
import { InputGroupUsage } from "../demos/input-group/usage";
import { InputAmount } from "../demos/input/amount";
import { InputDisabled } from "../demos/input/disabled";
import { InputInvalid } from "../demos/input/invalid";
import { InputPreview } from "../demos/input/preview";
import { InputSizes } from "../demos/input/sizes";
import { InputTypes } from "../demos/input/types";
import { InputUsage } from "../demos/input/usage";
import { InstallCommandItems } from "../demos/install-command/items";
import { InstallCommandPreview } from "../demos/install-command/preview";
import { InstallCommandUsage } from "../demos/install-command/usage";
import { KbdButtonHint } from "../demos/kbd/button-hint";
import { KbdGroupExample } from "../demos/kbd/group";
import { KbdIcon } from "../demos/kbd/icon";
import { KbdPreview } from "../demos/kbd/preview";
import { KbdSearchField } from "../demos/kbd/search-field";
import { KbdShortcut } from "../demos/kbd/shortcut";
import { KbdShortcutSheet } from "../demos/kbd/shortcut-sheet";
import { KbdTooltipHint } from "../demos/kbd/tooltip-hint";
import { KbdUsage } from "../demos/kbd/usage";
import { LabelCheckbox } from "../demos/label/checkbox";
import { LabelInput } from "../demos/label/input";
import { LabelPlan } from "../demos/label/plan";
import { LabelPreview } from "../demos/label/preview";
import { LabelRequired } from "../demos/label/required";
import { LabelSettingsRow } from "../demos/label/settings-row";
import { LabelUsage } from "../demos/label/usage";
import { ListGroupLinks } from "../demos/list-group/links";
import { ListGroupPreview } from "../demos/list-group/preview";
import { ListGroupTones } from "../demos/list-group/tones";
import { ListGroupUsage } from "../demos/list-group/usage";
import { LoaderGenerating } from "../demos/loader/generating";
import { LoaderPageLoad } from "../demos/loader/page-load";
import { LoaderPreview } from "../demos/loader/preview";
import { LoaderRows } from "../demos/loader/rows";
import { LoaderSearch } from "../demos/loader/search";
import { LoaderSizes } from "../demos/loader/sizes";
import { LoaderTyping } from "../demos/loader/typing";
import { LoaderUpload } from "../demos/loader/upload";
import { LoaderUsage } from "../demos/loader/usage";
import { MenuAccount } from "../demos/menu/account";
import { MenuCheckbox } from "../demos/menu/checkbox";
import { MenuDisabled } from "../demos/menu/disabled";
import { MenuGroups } from "../demos/menu/groups";
import { MenuLinks } from "../demos/menu/links";
import { MenuPreview } from "../demos/menu/preview";
import { MenuRadio } from "../demos/menu/radio";
import { MenuRowActions } from "../demos/menu/row-actions";
import { MenuShare } from "../demos/menu/share";
import { MenuShortcuts } from "../demos/menu/shortcuts";
import { MenuSubmenu } from "../demos/menu/submenu";
import { MenuUsage } from "../demos/menu/usage";
import { MenuViewOptions } from "../demos/menu/view-options";
import { MeterFormat } from "../demos/meter/format";
import { MeterPasswordStrength } from "../demos/meter/password-strength";
import { MeterPlanLimits } from "../demos/meter/plan-limits";
import { MeterPreview } from "../demos/meter/preview";
import { MeterRange } from "../demos/meter/range";
import { MeterStorage } from "../demos/meter/storage";
import { MeterUsage } from "../demos/meter/usage";
import { NotificationStackPreview } from "../demos/notification-stack/preview";
import { NotificationStackSingle } from "../demos/notification-stack/single";
import { NotificationStackUsage } from "../demos/notification-stack/usage";
import { NotificationPreview } from "../demos/notification/preview";
import { NotificationTones } from "../demos/notification/tones";
import { NotificationUsage } from "../demos/notification/usage";
import { NumberFieldFormat } from "../demos/number-field/format";
import { NumberFieldPercentage } from "../demos/number-field/percentage";
import { NumberFieldPreview } from "../demos/number-field/preview";
import { NumberFieldQuantity } from "../demos/number-field/quantity";
import { NumberFieldRange } from "../demos/number-field/range";
import { NumberFieldSeats } from "../demos/number-field/seats";
import { NumberFieldSizes } from "../demos/number-field/sizes";
import { NumberFieldUsage } from "../demos/number-field/usage";
import { OrbitPreview } from "../demos/orbit/preview";
import { OrbitRings } from "../demos/orbit/rings";
import { OrbitTones } from "../demos/orbit/tones";
import { OrbitUsage } from "../demos/orbit/usage";
import { OTPFieldAppPin } from "../demos/otp-field/app-pin";
import { OTPFieldDisabled } from "../demos/otp-field/disabled";
import { OTPFieldEmailVerification } from "../demos/otp-field/email-verification";
import { OTPFieldError } from "../demos/otp-field/error";
import { OTPFieldInviteCode } from "../demos/otp-field/invite-code";
import { OTPFieldLetters } from "../demos/otp-field/letters";
import { OTPFieldMasked } from "../demos/otp-field/masked";
import { OTPFieldPreview } from "../demos/otp-field/preview";
import { OTPFieldSizes } from "../demos/otp-field/sizes";
import { OTPFieldTwoFactor } from "../demos/otp-field/two-factor";
import { OTPFieldUsage } from "../demos/otp-field/usage";

export const demosGToO = {
  "group/addons": GroupAddons,
  "group/issue-search": GroupIssueSearch,
  "group/preview": GroupPreview,
  "group/price": GroupPrice,
  "group/separator": GroupSeparators,
  "group/star-count": GroupStarCount,
  "group/usage": GroupUsage,
  "group/vertical": GroupVertical,
  "group/week-navigation": GroupWeekNavigation,
  "input-group/button": InputGroupCopyButton,
  "input-group/disabled": InputGroupDisabled,
  "input-group/password": InputGroupPassword,
  "input-group/preview": InputGroupPreview,
  "input-group/search-clear": InputGroupSearchClear,
  "input-group/text": InputGroupTextAddon,
  "input-group/textarea": InputGroupTextareaFooter,
  "input-group/usage": InputGroupUsage,
  "input/amount": InputAmount,
  "input/disabled": InputDisabled,
  "input/invalid": InputInvalid,
  "input/preview": InputPreview,
  "input/sizes": InputSizes,
  "input/types": InputTypes,
  "input/usage": InputUsage,
  "install-command/items": InstallCommandItems,
  "install-command/preview": InstallCommandPreview,
  "install-command/usage": InstallCommandUsage,
  "kbd/button-hint": KbdButtonHint,
  "kbd/group": KbdGroupExample,
  "kbd/icon": KbdIcon,
  "kbd/preview": KbdPreview,
  "kbd/search-field": KbdSearchField,
  "kbd/shortcut": KbdShortcut,
  "kbd/shortcut-sheet": KbdShortcutSheet,
  "kbd/tooltip-hint": KbdTooltipHint,
  "kbd/usage": KbdUsage,
  "label/checkbox": LabelCheckbox,
  "label/input": LabelInput,
  "label/plan": LabelPlan,
  "label/preview": LabelPreview,
  "label/required": LabelRequired,
  "label/settings-row": LabelSettingsRow,
  "label/usage": LabelUsage,
  "list-group/links": ListGroupLinks,
  "list-group/preview": ListGroupPreview,
  "list-group/tones": ListGroupTones,
  "list-group/usage": ListGroupUsage,
  "loader/generating": LoaderGenerating,
  "loader/page-load": LoaderPageLoad,
  "loader/preview": LoaderPreview,
  "loader/rows": LoaderRows,
  "loader/search": LoaderSearch,
  "loader/sizes": LoaderSizes,
  "loader/typing": LoaderTyping,
  "loader/upload": LoaderUpload,
  "loader/usage": LoaderUsage,
  "menu/account": MenuAccount,
  "menu/checkbox": MenuCheckbox,
  "menu/disabled": MenuDisabled,
  "menu/groups": MenuGroups,
  "menu/links": MenuLinks,
  "menu/preview": MenuPreview,
  "menu/radio": MenuRadio,
  "menu/row-actions": MenuRowActions,
  "menu/share": MenuShare,
  "menu/shortcuts": MenuShortcuts,
  "menu/submenu": MenuSubmenu,
  "menu/usage": MenuUsage,
  "menu/view-options": MenuViewOptions,
  "meter/format": MeterFormat,
  "meter/password-strength": MeterPasswordStrength,
  "meter/plan-limits": MeterPlanLimits,
  "meter/preview": MeterPreview,
  "meter/range": MeterRange,
  "meter/storage": MeterStorage,
  "meter/usage": MeterUsage,
  "notification-stack/preview": NotificationStackPreview,
  "notification-stack/single": NotificationStackSingle,
  "notification-stack/usage": NotificationStackUsage,
  "notification/preview": NotificationPreview,
  "notification/tones": NotificationTones,
  "notification/usage": NotificationUsage,
  "number-field/format": NumberFieldFormat,
  "number-field/percentage": NumberFieldPercentage,
  "number-field/preview": NumberFieldPreview,
  "number-field/quantity": NumberFieldQuantity,
  "number-field/range": NumberFieldRange,
  "number-field/seats": NumberFieldSeats,
  "number-field/sizes": NumberFieldSizes,
  "number-field/usage": NumberFieldUsage,
  "orbit/preview": OrbitPreview,
  "orbit/rings": OrbitRings,
  "orbit/tones": OrbitTones,
  "orbit/usage": OrbitUsage,
  "otp-field/app-pin": OTPFieldAppPin,
  "otp-field/disabled": OTPFieldDisabled,
  "otp-field/email-verification": OTPFieldEmailVerification,
  "otp-field/error": OTPFieldError,
  "otp-field/invite-code": OTPFieldInviteCode,
  "otp-field/letters": OTPFieldLetters,
  "otp-field/masked": OTPFieldMasked,
  "otp-field/preview": OTPFieldPreview,
  "otp-field/sizes": OTPFieldSizes,
  "otp-field/two-factor": OTPFieldTwoFactor,
  "otp-field/usage": OTPFieldUsage,
} satisfies Record<string, ComponentType>;
