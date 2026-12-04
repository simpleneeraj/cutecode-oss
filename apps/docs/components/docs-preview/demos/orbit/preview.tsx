"use client";

import { AppIcon } from "@cutecode/ui/tactile/app-icon";
import { AppIconSize } from "@cutecode/ui/tactile/app-icon/style";
import { Orbit } from "@cutecode/ui/tactile/orbit";
import { OrbitRing } from "@cutecode/ui/tactile/orbit/style";
import { Tone } from "@cutecode/ui/tactile/tone";
import { CameraIcon } from "@solar-icons/react/linear/camera";
import { CloudIcon } from "@solar-icons/react/linear/cloud";
import { CodeIcon } from "@solar-icons/react/linear/code";
import { MusicNoteIcon } from "@solar-icons/react/linear/music-note";
import { StarIcon } from "@solar-icons/react/linear/star";

const items = [
  { id: "camera", icon: CameraIcon, ring: OrbitRing.Inner, angle: 30, tone: Tone.Gray },
  { id: "music", icon: MusicNoteIcon, ring: OrbitRing.Middle, angle: 150, tone: Tone.Neutral },
  { id: "cloud", icon: CloudIcon, ring: OrbitRing.Outer, angle: 260, tone: Tone.Neutral },
  { id: "star", icon: StarIcon, ring: OrbitRing.Outer, angle: 20, tone: Tone.Gray },
];

export function OrbitPreview() {
  return (
    <Orbit items={items}>
      <AppIcon icon={CodeIcon} size={AppIconSize.Medium} tone={Tone.Accent} />
    </Orbit>
  );
}
