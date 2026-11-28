import type { CalendarEvent } from "../../types";

export type MeetingLink = {
  url: string;
  provider: string;
};

const meetingHosts = [
  { host: "zoom.us", provider: "Zoom" },
  { host: "meet.google.com", provider: "Google Meet" },
  { host: "teams.microsoft.com", provider: "Teams" },
  { host: "teams.live.com", provider: "Teams" },
  { host: "webex.com", provider: "Webex" },
  { host: "whereby.com", provider: "Whereby" },
  { host: "meet.jit.si", provider: "Jitsi" },
  { host: "facetime.apple.com", provider: "FaceTime" },
];

const urlPattern = /https?:\/\/[^\s<>"')]+/gi;

function hostOf(url: string): string | null {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return null;
  }
}

function providerOf(url: string): string | null {
  const host = hostOf(url);
  if (host === null) {
    return null;
  }
  const match = meetingHosts.find((entry) => host === entry.host || host.endsWith(`.${entry.host}`));
  return match?.provider ?? null;
}

export function meetingLinkOf(event: CalendarEvent): MeetingLink | null {
  const text = [event.location, event.notes].filter((part) => part !== undefined).join(" ");
  for (const url of text.match(urlPattern) ?? []) {
    const provider = providerOf(url);
    if (provider !== null) {
      return { url, provider };
    }
  }
  return null;
}

export function placeOf(event: CalendarEvent, meeting: MeetingLink | null): string | null {
  const location = event.location?.trim() ?? "";
  const isLinkOnly = meeting !== null && location.includes(meeting.url);
  if (location === "" || isLinkOnly) {
    return null;
  }
  return location;
}
