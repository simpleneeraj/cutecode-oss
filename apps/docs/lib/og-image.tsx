import { ImageResponse } from "next/og";

import { site } from "./site";

const ogImageSize = { width: 1200, height: 630 };

const ogColors = {
  background: "#111113",
  title: "#f5f5f7",
  text: "#a1a1a6",
  rule: "#2c2c30",
};

type OgImageInput = {
  title: string;
  description: string;
};

export function renderOgImage({ title, description }: OgImageInput) {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 80,
        background: ogColors.background,
      }}
    >
      <div style={{ display: "flex", fontSize: 32, color: ogColors.text }}>{site.name}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <div style={{ display: "flex", fontSize: 68, lineHeight: 1.1, color: ogColors.title, letterSpacing: -2 }}>
          {title}
        </div>
        <div style={{ display: "flex", fontSize: 30, lineHeight: 1.4, color: ogColors.text }}>{description}</div>
      </div>
      <div
        style={{
          display: "flex",
          paddingTop: 28,
          borderTop: `2px solid ${ogColors.rule}`,
          fontSize: 26,
          color: ogColors.text,
        }}
      >
        {new URL(site.url).host}
      </div>
    </div>,
    ogImageSize,
  );
}
