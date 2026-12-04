import type { ComponentType } from "react";

import { AccordionDisabled } from "../demos/accordion/disabled";
import { AccordionFaq } from "../demos/accordion/faq";
import { AccordionMultiple } from "../demos/accordion/multiple";
import { AccordionPreview } from "../demos/accordion/preview";
import { AccordionReleaseNotes } from "../demos/accordion/release-notes";
import { AccordionSettings } from "../demos/accordion/settings";
import { AccordionUsage } from "../demos/accordion/usage";
import { AlertDialogBare } from "../demos/alert-dialog/bare";
import { AlertDialogControlled } from "../demos/alert-dialog/controlled";
import { AlertDialogDeleteProject } from "../demos/alert-dialog/delete-project";
import { AlertDialogFromMenu } from "../demos/alert-dialog/from-menu";
import { AlertDialogPreview } from "../demos/alert-dialog/preview";
import { AlertDialogRevokeKey } from "../demos/alert-dialog/revoke-key";
import { AlertDialogUsage } from "../demos/alert-dialog/usage";
import { AlertActionExample } from "../demos/alert/action";
import { AlertBillingIssue } from "../demos/alert/billing-issue";
import { AlertDismissible } from "../demos/alert/dismissible";
import { AlertFormErrors } from "../demos/alert/form-errors";
import { AlertPreview } from "../demos/alert/preview";
import { AlertTitleOnly } from "../demos/alert/title-only";
import { AlertUsage } from "../demos/alert/usage";
import { AlertVariants } from "../demos/alert/variants";
import { AppIconHomeScreen } from "../demos/app-icon/home-screen";
import { AppIconLabel } from "../demos/app-icon/label";
import { AppIconNotificationSettings } from "../demos/app-icon/notification-settings";
import { AppIconPreview } from "../demos/app-icon/preview";
import { AppIconShareSheet } from "../demos/app-icon/share-sheet";
import { AppIconSizes } from "../demos/app-icon/sizes";
import { AppIconTones } from "../demos/app-icon/tones";
import { AppIconUsage } from "../demos/app-icon/usage";
import { AutocompleteAddress } from "../demos/autocomplete/address";
import { AutocompleteButtons } from "../demos/autocomplete/buttons";
import { AutocompleteDisabled } from "../demos/autocomplete/disabled";
import { AutocompleteGroups } from "../demos/autocomplete/groups";
import { AutocompleteHelpSearch } from "../demos/autocomplete/help-search";
import { AutocompletePreview } from "../demos/autocomplete/preview";
import { AutocompleteRecipient } from "../demos/autocomplete/recipient";
import { AutocompleteSizes } from "../demos/autocomplete/sizes";
import { AutocompleteTimezone } from "../demos/autocomplete/timezone";
import { AutocompleteUsage } from "../demos/autocomplete/usage";
import { AvatarStackEventAttendees } from "../demos/avatar-stack/event-attendees";
import { AvatarStackPreview } from "../demos/avatar-stack/preview";
import { AvatarStackProjectList } from "../demos/avatar-stack/project-list";
import { AvatarStackSharedDocument } from "../demos/avatar-stack/shared-document";
import { AvatarStackSingle } from "../demos/avatar-stack/single";
import { AvatarStackTones } from "../demos/avatar-stack/tones";
import { AvatarStackUsage } from "../demos/avatar-stack/usage";
import { AvatarComment } from "../demos/avatar/comment";
import { AvatarDelay } from "../demos/avatar/delay";
import { AvatarFallbackDemo } from "../demos/avatar/fallback";
import { AvatarGroupDemo } from "../demos/avatar/group";
import { AvatarImageFallback } from "../demos/avatar/image-fallback";
import { AvatarPreview } from "../demos/avatar/preview";
import { AvatarSizes } from "../demos/avatar/sizes";
import { AvatarStatus } from "../demos/avatar/status";
import { AvatarUsage } from "../demos/avatar/usage";
import { BadgeHeadingLabel } from "../demos/badge/heading-label";
import { BadgeIcons } from "../demos/badge/icons";
import { BadgeInvoiceStatus } from "../demos/badge/invoice-status";
import { BadgeLink } from "../demos/badge/link";
import { BadgePreview } from "../demos/badge/preview";
import { BadgeSizes } from "../demos/badge/sizes";
import { BadgeTabCount } from "../demos/badge/tab-count";
import { BadgeUsage } from "../demos/badge/usage";
import { BadgeVariants } from "../demos/badge/variants";
import { BadgeVerified } from "../demos/badge/verified";
import { BrandIconBrands } from "../demos/brand-icon/brands";
import { BrandIconConnectedAccounts } from "../demos/brand-icon/connected-accounts";
import { BrandIconFooter } from "../demos/brand-icon/footer";
import { BrandIconPreview } from "../demos/brand-icon/preview";
import { BrandIconShare } from "../demos/brand-icon/share";
import { BrandIconSignIn } from "../demos/brand-icon/sign-in";
import { BrandIconSizes } from "../demos/brand-icon/sizes";
import { BrandIconUsage } from "../demos/brand-icon/usage";
import { BreadcrumbCollapsed } from "../demos/breadcrumb/collapsed";
import { BreadcrumbIcons } from "../demos/breadcrumb/icons";
import { BreadcrumbNextLink } from "../demos/breadcrumb/link";
import { BreadcrumbPageHeader } from "../demos/breadcrumb/page-header";
import { BreadcrumbPreview } from "../demos/breadcrumb/preview";
import { BreadcrumbSlashSeparator } from "../demos/breadcrumb/slash-separator";
import { BreadcrumbUsage } from "../demos/breadcrumb/usage";
import { ButtonPairAppUpdate } from "../demos/button-pair/app-update";
import { ButtonPairCookieConsent } from "../demos/button-pair/cookie-consent";
import { ButtonPairIcons } from "../demos/button-pair/icons";
import { ButtonPairPreview } from "../demos/button-pair/preview";
import { ButtonPairTeamInvite } from "../demos/button-pair/team-invite";
import { ButtonPairUnsavedChanges } from "../demos/button-pair/unsaved-changes";
import { ButtonPairUsage } from "../demos/button-pair/usage";
import { ButtonDestructiveConfirm } from "../demos/button/destructive-confirm";
import { ButtonDisabled } from "../demos/button/disabled";
import { ButtonIcons } from "../demos/button/icons";
import { ButtonLink } from "../demos/button/link";
import { ButtonLoading } from "../demos/button/loading";
import { ButtonPreview } from "../demos/button/preview";
import { ButtonSignIn } from "../demos/button/sign-in";
import { ButtonSizes } from "../demos/button/sizes";
import { ButtonSplit } from "../demos/button/split";
import { ButtonToolbar } from "../demos/button/toolbar";
import { ButtonUsage } from "../demos/button/usage";
import { ButtonVariants } from "../demos/button/variants";

export const demosAToB = {
  "accordion/disabled": AccordionDisabled,
  "accordion/faq": AccordionFaq,
  "accordion/multiple": AccordionMultiple,
  "accordion/preview": AccordionPreview,
  "accordion/release-notes": AccordionReleaseNotes,
  "accordion/settings": AccordionSettings,
  "accordion/usage": AccordionUsage,
  "alert-dialog/bare": AlertDialogBare,
  "alert-dialog/controlled": AlertDialogControlled,
  "alert-dialog/delete-project": AlertDialogDeleteProject,
  "alert-dialog/from-menu": AlertDialogFromMenu,
  "alert-dialog/preview": AlertDialogPreview,
  "alert-dialog/revoke-key": AlertDialogRevokeKey,
  "alert-dialog/usage": AlertDialogUsage,
  "alert/action": AlertActionExample,
  "alert/billing-issue": AlertBillingIssue,
  "alert/dismissible": AlertDismissible,
  "alert/form-errors": AlertFormErrors,
  "alert/preview": AlertPreview,
  "alert/title-only": AlertTitleOnly,
  "alert/usage": AlertUsage,
  "alert/variants": AlertVariants,
  "app-icon/home-screen": AppIconHomeScreen,
  "app-icon/label": AppIconLabel,
  "app-icon/notification-settings": AppIconNotificationSettings,
  "app-icon/preview": AppIconPreview,
  "app-icon/share-sheet": AppIconShareSheet,
  "app-icon/sizes": AppIconSizes,
  "app-icon/tones": AppIconTones,
  "app-icon/usage": AppIconUsage,
  "autocomplete/address": AutocompleteAddress,
  "autocomplete/buttons": AutocompleteButtons,
  "autocomplete/disabled": AutocompleteDisabled,
  "autocomplete/groups": AutocompleteGroups,
  "autocomplete/help-search": AutocompleteHelpSearch,
  "autocomplete/preview": AutocompletePreview,
  "autocomplete/recipient": AutocompleteRecipient,
  "autocomplete/sizes": AutocompleteSizes,
  "autocomplete/timezone": AutocompleteTimezone,
  "autocomplete/usage": AutocompleteUsage,
  "avatar-stack/event-attendees": AvatarStackEventAttendees,
  "avatar-stack/preview": AvatarStackPreview,
  "avatar-stack/project-list": AvatarStackProjectList,
  "avatar-stack/shared-document": AvatarStackSharedDocument,
  "avatar-stack/single": AvatarStackSingle,
  "avatar-stack/tones": AvatarStackTones,
  "avatar-stack/usage": AvatarStackUsage,
  "avatar/comment": AvatarComment,
  "avatar/delay": AvatarDelay,
  "avatar/fallback": AvatarFallbackDemo,
  "avatar/group": AvatarGroupDemo,
  "avatar/image-fallback": AvatarImageFallback,
  "avatar/preview": AvatarPreview,
  "avatar/sizes": AvatarSizes,
  "avatar/status": AvatarStatus,
  "avatar/usage": AvatarUsage,
  "badge/heading-label": BadgeHeadingLabel,
  "badge/icons": BadgeIcons,
  "badge/invoice-status": BadgeInvoiceStatus,
  "badge/link": BadgeLink,
  "badge/preview": BadgePreview,
  "badge/sizes": BadgeSizes,
  "badge/tab-count": BadgeTabCount,
  "badge/usage": BadgeUsage,
  "badge/variants": BadgeVariants,
  "badge/verified": BadgeVerified,
  "brand-icon/brands": BrandIconBrands,
  "brand-icon/connected-accounts": BrandIconConnectedAccounts,
  "brand-icon/footer": BrandIconFooter,
  "brand-icon/preview": BrandIconPreview,
  "brand-icon/share": BrandIconShare,
  "brand-icon/sign-in": BrandIconSignIn,
  "brand-icon/sizes": BrandIconSizes,
  "brand-icon/usage": BrandIconUsage,
  "breadcrumb/collapsed": BreadcrumbCollapsed,
  "breadcrumb/icons": BreadcrumbIcons,
  "breadcrumb/link": BreadcrumbNextLink,
  "breadcrumb/page-header": BreadcrumbPageHeader,
  "breadcrumb/preview": BreadcrumbPreview,
  "breadcrumb/slash-separator": BreadcrumbSlashSeparator,
  "breadcrumb/usage": BreadcrumbUsage,
  "button-pair/app-update": ButtonPairAppUpdate,
  "button-pair/cookie-consent": ButtonPairCookieConsent,
  "button-pair/icons": ButtonPairIcons,
  "button-pair/preview": ButtonPairPreview,
  "button-pair/team-invite": ButtonPairTeamInvite,
  "button-pair/unsaved-changes": ButtonPairUnsavedChanges,
  "button-pair/usage": ButtonPairUsage,
  "button/destructive-confirm": ButtonDestructiveConfirm,
  "button/disabled": ButtonDisabled,
  "button/icons": ButtonIcons,
  "button/link": ButtonLink,
  "button/loading": ButtonLoading,
  "button/preview": ButtonPreview,
  "button/sign-in": ButtonSignIn,
  "button/sizes": ButtonSizes,
  "button/split": ButtonSplit,
  "button/toolbar": ButtonToolbar,
  "button/usage": ButtonUsage,
  "button/variants": ButtonVariants,
} satisfies Record<string, ComponentType>;
