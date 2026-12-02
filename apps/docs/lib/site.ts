export const site = {
  name: "CuteUI",
  url: "https://cutecode.app",
  title: "CuteUI: React components that feel like real objects",
  description:
    "React components that feel like real objects. Folders open, cards fan out, glass catches the light. Built on Base UI with Solar icons.",
  locale: "en_US",
  imagePath: "/og/image.png",
};

export function absoluteUrl(path: string) {
  return new URL(path, site.url).toString();
}
