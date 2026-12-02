import type { Metadata } from "next";

import { site } from "./site";

export enum PageKind {
  Website = "website",
  Article = "article",
}

export enum TwitterCard {
  LargeImage = "summary_large_image",
}

type PageMetadataInput = {
  title: string;
  description: string | undefined;
  path: string;
  kind: PageKind;
  image?: string;
};

export function createPageMetadata({
  title,
  description,
  path,
  kind,
  image = site.imagePath,
}: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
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
