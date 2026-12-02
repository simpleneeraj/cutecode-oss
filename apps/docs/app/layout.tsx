import "./globals.css";

import { readStyleSettings, styleSettingsCookie } from "@cutecode/ui/provider";
import { RootProvider } from "fumadocs-ui/provider/next";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import type { ReactNode } from "react";
import { LazySiteSearchDialog } from "@/components/site-search/lazy-search-dialog";
import { codeFontClass, fontPairingCss } from "@/lib/fonts";
import { PageKind, TwitterCard } from "@/lib/metadata";
import { site } from "@/lib/site";

type RootLayoutProps = {
  children: ReactNode;
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: { type: PageKind.Website, siteName: site.name, locale: site.locale, images: site.imagePath },
  twitter: { card: TwitterCard.LargeImage, images: site.imagePath },
};

export default async function RootLayout({ children }: RootLayoutProps) {
  const cookieStore = await cookies();
  const settings = readStyleSettings(cookieStore.get(styleSettingsCookie.name)?.value);

  return (
    <html
      data-font={settings.font}
      data-palette={settings.palette}
      data-style={settings.style}
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <style href="font-pairings" precedence="default">
          {fontPairingCss}
        </style>
      </head>
      <body className={`flex min-h-dvh flex-col ${codeFontClass}`}>
        <RootProvider search={{ SearchDialog: LazySiteSearchDialog }}>{children}</RootProvider>
      </body>
    </html>
  );
}
