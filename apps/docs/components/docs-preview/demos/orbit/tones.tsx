"use client";

import { AppIcon } from "@cutecode/ui/tactile/app-icon";
import { AppIconSize } from "@cutecode/ui/tactile/app-icon/style";
import { Orbit } from "@cutecode/ui/tactile/orbit";
import { OrbitRing } from "@cutecode/ui/tactile/orbit/style";
import { Tone } from "@cutecode/ui/tactile/tone";
import { CloudIcon } from "@solar-icons/react/linear/cloud";
import { HomeSmileIcon } from "@solar-icons/react/linear/home-smile";
import { StarIcon } from "@solar-icons/react/linear/star";
import { SunIcon } from "@solar-icons/react/linear/sun";

const items = [
  { id: "neutral", icon: StarIcon, ring: OrbitRing.Outer, angle: 30, tone: Tone.Neutral },
  { id: "gray", icon: SunIcon, ring: OrbitRing.Outer, angle: 150, tone: Tone.Gray },
  { id: "accent", icon: CloudIcon, ring: OrbitRing.Outer, angle: 270, tone: Tone.Accent, size: AppIconSize.Medium },
];

export function OrbitTones() {
  return (
    <Orbit items={items}>
      <AppIcon icon={HomeSmileIcon} tone={Tone.Neutral} />
    </Orbit>
  );
}
