"use client";

import { Badge } from "@cutecode/ui/components/badge";
import { AppIcon } from "@cutecode/ui/tactile/app-icon";
import { Tone } from "@cutecode/ui/tactile/tone";
import type { Icon } from "@solar-icons/react/lib/types";
import { CalendarIcon } from "@solar-icons/react/linear/calendar";
import { CameraIcon } from "@solar-icons/react/linear/camera";
import { ChatRoundIcon } from "@solar-icons/react/linear/chat-round";
import { CloudSunIcon } from "@solar-icons/react/linear/cloud-sun";
import { GalleryIcon } from "@solar-icons/react/linear/gallery";
import { HeartPulseIcon } from "@solar-icons/react/linear/heart-pulse";
import { LetterIcon } from "@solar-icons/react/linear/letter";
import { MapPointIcon } from "@solar-icons/react/linear/map-point";
import { MusicNoteIcon } from "@solar-icons/react/linear/music-note";
import { NotesIcon } from "@solar-icons/react/linear/notes";
import { PhoneIcon } from "@solar-icons/react/linear/phone";
import { SettingsIcon } from "@solar-icons/react/linear/settings";
import { useState } from "react";

import { appIconHomeScreenStyles } from "./home-screen.style";

type HomeApp = {
  name: string;
  icon: Icon;
  tone: Tone;
  unread: number;
};

const homeApps: HomeApp[] = [
  { name: "Mail", icon: LetterIcon, tone: Tone.Accent, unread: 3 },
  { name: "Calendar", icon: CalendarIcon, tone: Tone.Neutral, unread: 0 },
  { name: "Photos", icon: GalleryIcon, tone: Tone.Neutral, unread: 0 },
  { name: "Maps", icon: MapPointIcon, tone: Tone.Neutral, unread: 0 },
  { name: "Notes", icon: NotesIcon, tone: Tone.Neutral, unread: 0 },
  { name: "Weather", icon: CloudSunIcon, tone: Tone.Neutral, unread: 0 },
  { name: "Health", icon: HeartPulseIcon, tone: Tone.Neutral, unread: 0 },
  { name: "Music", icon: MusicNoteIcon, tone: Tone.Neutral, unread: 0 },
];

const dockApps: HomeApp[] = [
  { name: "Phone", icon: PhoneIcon, tone: Tone.Neutral, unread: 1 },
  { name: "Messages", icon: ChatRoundIcon, tone: Tone.Accent, unread: 12 },
  { name: "Camera", icon: CameraIcon, tone: Tone.Gray, unread: 0 },
  { name: "Settings", icon: SettingsIcon, tone: Tone.Gray, unread: 0 },
];

const styles = appIconHomeScreenStyles();

type HomeAppButtonProps = {
  app: HomeApp;
  unread: number;
  onOpen: (name: string) => void;
};

function HomeAppButton({ app, unread, onOpen }: HomeAppButtonProps) {
  const hasUnread = unread > 0;

  return (
    <button className={styles.app()} onClick={() => onOpen(app.name)} type="button">
      <span className={styles.tile()}>
        <AppIcon icon={app.icon} tone={app.tone} />
        {hasUnread ? (
          <Badge className={styles.badge()} variant="destructive">
            {unread}
            <span className={styles.hiddenText()}> new</span>
          </Badge>
        ) : null}
      </span>
      <span className={styles.name()}>{app.name}</span>
    </button>
  );
}

export function AppIconHomeScreen() {
  const [openedApps, setOpenedApps] = useState<string[]>([]);

  function openApp(name: string) {
    setOpenedApps((current) => (current.includes(name) ? current : [...current, name]));
  }

  function renderApp(app: HomeApp) {
    const unread = openedApps.includes(app.name) ? 0 : app.unread;
    return <HomeAppButton app={app} key={app.name} onOpen={openApp} unread={unread} />;
  }

  return (
    <div className={styles.root()}>
      <div className={styles.grid()}>{homeApps.map(renderApp)}</div>
      <div className={styles.dock()}>{dockApps.map(renderApp)}</div>
    </div>
  );
}
