"use client";

import { TabBar, TabBarTab } from "@cutecode/ui/tactile/tab-bar";
import { LibraryIcon } from "@solar-icons/react/linear/library";
import { MusicLibraryIcon } from "@solar-icons/react/linear/music-library";
import { PlayCircleIcon } from "@solar-icons/react/linear/play-circle";
import { RadioIcon } from "@solar-icons/react/linear/radio";
import { useState } from "react";

enum Section {
  ListenNow = "listen-now",
  Browse = "browse",
  Radio = "radio",
  Library = "library",
}

const sections = [
  { value: Section.ListenNow, label: "Listen now", icon: PlayCircleIcon },
  { value: Section.Browse, label: "Browse", icon: MusicLibraryIcon },
  { value: Section.Radio, label: "Radio", icon: RadioIcon },
  { value: Section.Library, label: "Library", icon: LibraryIcon },
];

const screens = {
  [Section.ListenNow]: {
    heading: "Up next",
    rows: [
      { title: "Morning Run", detail: "Playlist, 24 songs" },
      { title: "Late Night Drive", detail: "Playlist, 18 songs" },
      { title: "Focus Flow", detail: "Mix, updated today" },
      { title: "Sunday Coffee", detail: "Playlist, 31 songs" },
    ],
  },
  [Section.Browse]: {
    heading: "New this week",
    rows: [
      { title: "Blue Hour", detail: "Album by Nora Vale" },
      { title: "Paper Planes", detail: "Single by The Low Tides" },
      { title: "City Lights Live", detail: "Album by Marco Reyes" },
      { title: "Slow Mornings", detail: "EP by Ada Quinn" },
    ],
  },
  [Section.Radio]: {
    heading: "Live now",
    rows: [
      { title: "Studio 4", detail: "Talk and new music until 10 PM" },
      { title: "Indie Hour", detail: "New releases with Sam Park" },
      { title: "Chill Station", detail: "Soft beats all day" },
      { title: "Jazz at Night", detail: "Classic sets until 2 AM" },
    ],
  },
  [Section.Library]: {
    heading: "Recently added",
    rows: [
      { title: "Golden Days", detail: "Album, added today" },
      { title: "Road Trip", detail: "Playlist, added yesterday" },
      { title: "Night Swim", detail: "Song, added Monday" },
      { title: "Rainy Window", detail: "Playlist, added last week" },
    ],
  },
};

export function TabBarPhoneApp() {
  const [current, setCurrent] = useState(Section.ListenNow);
  const screen = screens[current];

  return (
    <div className="relative flex h-120 w-full max-w-sm min-w-0 flex-col overflow-hidden rounded-density-overlay edge bg-background">
      <div className="flex min-w-0 flex-col gap-3 p-4 pb-24">
        <h3 className="text-density-headline font-semibold">{screen.heading}</h3>
        <ul className="flex flex-col gap-2">
          {screen.rows.map((row) => (
            <li className="flex min-w-0 flex-col gap-0.5 rounded-density-surface bg-muted px-4 py-3" key={row.title}>
              <span className="truncate text-density-body font-medium">{row.title}</span>
              <span className="truncate text-density-footnote text-muted-foreground">{row.detail}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="absolute inset-x-0 bottom-4 flex justify-center px-4">
        <TabBar label="Music">
          {sections.map((section) => (
            <TabBarTab
              icon={section.icon}
              isCurrent={current === section.value}
              key={section.value}
              render={<button onClick={() => setCurrent(section.value)} type="button" />}
            >
              {section.label}
            </TabBarTab>
          ))}
        </TabBar>
      </div>
    </div>
  );
}
