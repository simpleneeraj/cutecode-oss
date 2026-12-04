"use client";

import { Button } from "@cutecode/ui/components/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@cutecode/ui/components/empty";
import { AppIcon } from "@cutecode/ui/tactile/app-icon";
import { AppIconSize } from "@cutecode/ui/tactile/app-icon/style";
import { Orbit } from "@cutecode/ui/tactile/orbit";
import { OrbitRing } from "@cutecode/ui/tactile/orbit/style";
import { Tone } from "@cutecode/ui/tactile/tone";
import { CalendarIcon } from "@solar-icons/react/linear/calendar";
import { FolderIcon } from "@solar-icons/react/linear/folder";
import { LetterIcon } from "@solar-icons/react/linear/letter";
import { PlugCircleIcon } from "@solar-icons/react/linear/plug-circle";

import { orbitEmptyStateStyles } from "./empty-state.style";

const items = [
  {
    id: "calendar",
    icon: CalendarIcon,
    ring: OrbitRing.Middle,
    angle: 200,
    tone: Tone.Gray,
    size: AppIconSize.ExtraSmall,
  },
  { id: "mail", icon: LetterIcon, ring: OrbitRing.Outer, angle: 320, tone: Tone.Gray, size: AppIconSize.ExtraSmall },
  { id: "files", icon: FolderIcon, ring: OrbitRing.Outer, angle: 60, tone: Tone.Gray, size: AppIconSize.ExtraSmall },
];

const styles = orbitEmptyStateStyles();

export function OrbitEmptyState() {
  return (
    <Empty>
      <EmptyHeader>
        <div className={styles.orbit()}>
          <Orbit items={items}>
            <AppIcon icon={PlugCircleIcon} size={AppIconSize.Medium} tone={Tone.Neutral} />
          </Orbit>
        </div>
        <EmptyTitle>No apps connected</EmptyTitle>
        <EmptyDescription>Connect your calendar, mail and files to see your week in one place.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>Connect an app</Button>
      </EmptyContent>
    </Empty>
  );
}
