"use client";

import { Button } from "@cutecode/ui/components/button";
import { AppIcon } from "@cutecode/ui/tactile/app-icon";
import { AppIconSize } from "@cutecode/ui/tactile/app-icon/style";
import { Orbit } from "@cutecode/ui/tactile/orbit";
import { OrbitRing } from "@cutecode/ui/tactile/orbit/style";
import { Tone } from "@cutecode/ui/tactile/tone";
import { CalendarIcon } from "@solar-icons/react/linear/calendar";
import { CardIcon } from "@solar-icons/react/linear/card";
import { ChatRoundDotsIcon } from "@solar-icons/react/linear/chat-round-dots";
import { CodeSquareIcon } from "@solar-icons/react/linear/code-square";
import { FolderIcon } from "@solar-icons/react/linear/folder";
import { LetterIcon } from "@solar-icons/react/linear/letter";
import { PaletteIcon } from "@solar-icons/react/linear/palette";
import { WidgetIcon } from "@solar-icons/react/linear/widget";

import { orbitIntegrationsStyles } from "./integrations.style";

const items = [
  { id: "calendar", icon: CalendarIcon, ring: OrbitRing.Inner, angle: 210, tone: Tone.Gray },
  { id: "mail", icon: LetterIcon, ring: OrbitRing.Inner, angle: 30, tone: Tone.Neutral },
  { id: "chat", icon: ChatRoundDotsIcon, ring: OrbitRing.Middle, angle: 120, tone: Tone.Neutral },
  { id: "files", icon: FolderIcon, ring: OrbitRing.Middle, angle: 300, tone: Tone.Gray },
  { id: "design", icon: PaletteIcon, ring: OrbitRing.Outer, angle: 145, tone: Tone.Neutral },
  { id: "code", icon: CodeSquareIcon, ring: OrbitRing.Outer, angle: 325, tone: Tone.Gray },
  { id: "payments", icon: CardIcon, ring: OrbitRing.Outer, angle: 75, tone: Tone.Neutral },
];

const styles = orbitIntegrationsStyles();

export function OrbitIntegrations() {
  return (
    <section className={styles.section()}>
      <div className={styles.orbit()}>
        <Orbit items={items}>
          <AppIcon icon={WidgetIcon} size={AppIconSize.Medium} tone={Tone.Accent} />
        </Orbit>
      </div>
      <div className={styles.text()}>
        <h3 className={styles.title()}>Works with the tools you already use</h3>
        <p className={styles.description()}>
          Bring your calendar, mail, chat and files into one inbox. Setup takes a minute.
        </p>
      </div>
      <Button>Browse integrations</Button>
    </section>
  );
}
