import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

const movedCalendarPages = {
  "resources-day": "resources",
  year: "heat",
  "heat-month": "heat",
  "time-zones": "time-zones-plugin",
  recurring: "repeat-rules",
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  transpilePackages: ["@cutecode/ui", "@cutecode/calendar", "@cutecode/calendar-pro"],
  redirects() {
    return Object.entries(movedCalendarPages).map(([from, to]) => ({
      source: `/docs/calendar/${from}`,
      destination: `/docs/calendar/${to}`,
      permanent: true,
    }));
  },
};

export default withMDX(nextConfig);
