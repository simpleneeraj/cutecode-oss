import type { CalendarEvent } from "../../../types";

export type VideoLink = {
  href: string;
  host: string;
};

const videoHosts = [
  "zoom.us",
  "meet.google.com",
  "teams.microsoft.com",
  "teams.live.com",
  "webex.com",
  "whereby.com",
  "meet.jit.si",
  "facetime.apple.com",
];

const linkPattern = /https?:\/\/[^\s<>"']+/i;

const leadingWww = /^www\./;

function linkIn(text: string | undefined): URL | undefined {
  const match = text?.match(linkPattern)?.[0];
  if (match === undefined) {
    return undefined;
  }
  return URL.canParse(match) ? new URL(match) : undefined;
}

function hostOf(url: URL): string {
  return url.hostname.replace(leadingWww, "");
}

function isVideoHost(host: string): boolean {
  return videoHosts.some((videoHost) => host === videoHost || host.endsWith(`.${videoHost}`));
}

export function videoLinkOf(event: CalendarEvent): VideoLink | undefined {
  const links = [linkIn(event.location), linkIn(event.notes)].filter((url) => url !== undefined);
  const video = links.find((url) => isVideoHost(hostOf(url)));
  return video === undefined ? undefined : { href: video.href, host: hostOf(video) };
}

export function placeOf(event: CalendarEvent): string | undefined {
  const link = linkIn(event.location);
  if (link === undefined) {
    return event.location;
  }
  return hostOf(link);
}
