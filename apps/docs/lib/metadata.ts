import type { Metadata } from "next";

import { site } from "./site";

export enum PageKind {
  Website = "website",
  Article = "article",
}

export enum TwitterCard {
  LargeImage = "summary_large_image",
}

export enum AlternateType {
  Markdown = "text/markdown",
}

type PageMetadataInput = {
  title: string;
  description: string | undefined;
  path: string;
  kind: PageKind;
  image?: string;
  markdownPath?: string;
};

function createAlternates(path: string, markdownPath: string | undefined) {
  if (markdownPath === undefined) {
    return { canonical: path };
  }
  return { canonical: path, types: { [AlternateType.Markdown]: markdownPath } };
}

function createDocumentTitle(title: string) {
  const hasSiteName = title.includes(site.name);
  if (hasSiteName) {
    return { absolute: title };
  }
  return title;
}

export function createPageMetadata({
  title,
  description,
  path,
  kind,
  image = site.imagePath,
  markdownPath,
}: PageMetadataInput): Metadata {
  return {
    title: createDocumentTitle(title),
    description,
    alternates: createAlternates(path, markdownPath),
    openGraph: {
      type: kind,
      siteName: site.name,
      locale: site.locale,
      url: path,
      title,
      description,
      images: image,
    },
    twitter: { card: TwitterCard.LargeImage, title, description, images: image },
  };
}
