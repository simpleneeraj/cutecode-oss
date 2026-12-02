import { Orbit } from "@cutecode/ui/tactile/orbit";
import { OrbitRing } from "@cutecode/ui/tactile/orbit/style";
import { CloudIcon } from "@solar-icons/react/linear/cloud";
import { StarIcon } from "@solar-icons/react/linear/star";
import { SunIcon } from "@solar-icons/react/linear/sun";

const items = [
  { id: "inner", icon: StarIcon, ring: OrbitRing.Inner, angle: 200 },
  { id: "middle", icon: SunIcon, ring: OrbitRing.Middle, angle: 320 },
  { id: "outer", icon: CloudIcon, ring: OrbitRing.Outer, angle: 90 },
];

export function OrbitRings() {
  return <Orbit items={items}>Hub</Orbit>;
}
