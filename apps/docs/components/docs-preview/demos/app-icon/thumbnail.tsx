"use client";

import { AppIcon } from "@cutecode/ui/tactile/app-icon";
import { AppIconSize } from "@cutecode/ui/tactile/app-icon/style";
import { Tone } from "@cutecode/ui/tactile/tone";
import { CameraIcon } from "@solar-icons/react/linear/camera";
import { ChatRoundIcon } from "@solar-icons/react/linear/chat-round";
import { MusicNoteIcon } from "@solar-icons/react/linear/music-note";
import { StarIcon } from "@solar-icons/react/linear/star";
import { Fragment } from "react";

export function AppIconThumbnail() {
  return (
    <Fragment>
      <AppIcon icon={CameraIcon} size={AppIconSize.Small} tone={Tone.Gray} />
      <AppIcon icon={MusicNoteIcon} size={AppIconSize.Medium} tone={Tone.Neutral} />
      <AppIcon icon={ChatRoundIcon} size={AppIconSize.Large} tone={Tone.Neutral} />
      <AppIcon icon={StarIcon} size={AppIconSize.Medium} tone={Tone.Accent} />
    </Fragment>
  );
}
