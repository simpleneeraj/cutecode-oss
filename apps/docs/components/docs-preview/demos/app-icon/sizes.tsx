"use client";

import { AppIcon } from "@cutecode/ui/tactile/app-icon";
import { AppIconSize } from "@cutecode/ui/tactile/app-icon/style";
import { StarIcon } from "@solar-icons/react/linear/star";
import { Fragment } from "react";

export function AppIconSizes() {
  return (
    <Fragment>
      <AppIcon icon={StarIcon} size={AppIconSize.ExtraSmall} />
      <AppIcon icon={StarIcon} size={AppIconSize.Small} />
      <AppIcon icon={StarIcon} size={AppIconSize.Medium} />
      <AppIcon icon={StarIcon} size={AppIconSize.Large} />
      <AppIcon icon={StarIcon} size={AppIconSize.ExtraLarge} />
    </Fragment>
  );
}
