import path from "node:path";
import { fileURLToPath } from "node:url";
import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

const repositoryRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), "../..");

const movedCalendarPages = {
  "resources-day": "resources",
  year: "heat",
  "heat-month": "heat",
  "time-zones-plugin": "time-zones",
  recurring: "repeat-rules",
  week: "views-and-layout#views",
  day: "views-and-layout#day",
  month: "views-and-layout#views",
  agenda: "views-and-layout#views",
  sidebar: "views-and-layout#sidebar",
  phone: "views-and-layout#phone-and-tablet",
  tablet: "views-and-layout#phone-and-tablet",
};

const movedPreviews = {
  week: "calendar-views",
  day: "calendar-views",
  month: "calendar-views",
  agenda: "calendar-views",
  sidebar: "calendar-sidebar",
  phone: "calendar-views",
  tablet: "calendar-views",
  "quick-event": "calendar-editor",
  year: "plugin-heat",
  "heat-month": "plugin-heat",
  "quick-add": "plugin-quick-add",
  recurring: "plugin-repeat-rules",
  "resources-day": "plugin-resources",
  "zone-banner": "plugin-time-zones",
  "zone-column": "plugin-time-zones",
};

function redirectsFor(moved, base) {
  return Object.entries(moved).map(([from, to]) => ({
    source: `${base}/${from}`,
    destination: `${base}/${to}`,
    permanent: true,
  }));
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  transpilePackages: ["@cutecode/ui", "@cutecode/calendar", "@cutecode/calendar-pro", "@cutecode/mcp"],
  outputFileTracingRoot: repositoryRoot,
  outputFileTracingIncludes: {
    "/docs/\\[\\[\\.\\.\\.slug\\]\\]": [
      "../../packages/calendar/src/**/*.{ts,tsx}",
      "../../packages/calendar-pro/src/**/*.{ts,tsx}",
      "./components/plugin-examples/**/*.{ts,tsx}",
      "./components/data-examples/**/*.{ts,tsx}",
      "./components/docs-preview/demos/**/*.tsx",
    ],
  },
  rewrites() {
    return [
      { source: "/docs.md", destination: "/llms.mdx/docs.md" },
      { source: "/docs/:path*.md", destination: "/llms.mdx/docs/:path*.md" },
    ];
  },
  redirects() {
    return [...redirectsFor(movedCalendarPages, "/docs/calendar"), ...redirectsFor(movedPreviews, "/preview")];
  },
};

export default withMDX(nextConfig);
