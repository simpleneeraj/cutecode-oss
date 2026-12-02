export const site = {
  name: "CuteUI",
  url: "https://cuteui.dev",
  title: "CuteUI: an agentic UI library for premium interfaces",
  description:
    "Agentic React components for premium interfaces. Install from a shadcn registry, read llms.txt, and build on Base UI with Solar icons.",
  locale: "en_US",
  imagePath: "/og/image.png",
};

export function absoluteUrl(path: string) {
  return new URL(path, site.url).toString();
}
