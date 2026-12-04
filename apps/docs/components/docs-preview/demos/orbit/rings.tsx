"use client";

import { AppIcon } from "@cutecode/ui/tactile/app-icon";
import { Orbit } from "@cutecode/ui/tactile/orbit";
import { OrbitRing } from "@cutecode/ui/tactile/orbit/style";
import { Tone } from "@cutecode/ui/tactile/tone";
import { CloudIcon } from "@solar-icons/react/linear/cloud";
import { HomeSmileIcon } from "@solar-icons/react/linear/home-smile";
import { StarIcon } from "@solar-icons/react/linear/star";
import { SunIcon } from "@solar-icons/react/linear/sun";

const items = [
  { id: "inner", icon: StarIcon, ring: OrbitRing.Inner, angle: 200 },
  { id: "middle", icon: SunIcon, ring: OrbitRing.Middle, angle: 320 },
  { id: "outer", icon: CloudIcon, ring: OrbitRing.Outer, angle: 90 },
];

export function OrbitRings() {
  return (
    <Orbit items={items}>
      <AppIcon icon={HomeSmileIcon} tone={Tone.Accent} />
    </Orbit>
  );
}
