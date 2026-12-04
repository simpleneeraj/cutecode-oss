"use client";

import { Orbit } from "@cutecode/ui/tactile/orbit";
import { OrbitRing } from "@cutecode/ui/tactile/orbit/style";
import { StarIcon } from "@solar-icons/react/linear/star";

const items = [{ id: "star", icon: StarIcon, ring: OrbitRing.Outer, angle: 45 }];

export function OrbitUsage() {
  return <Orbit items={items}>Hub</Orbit>;
}
