import { notFound } from "next/navigation";

import { renderOgImage } from "@/lib/og-image";
import { docsImageFile, searchTitleOf, source } from "@/lib/source";

export const dynamic = "force-static";

export const dynamicParams = false;

type DocsOgImageProps = {
  params: Promise<{ slug: string[] }>;
};

export async function GET(_request: Request, { params }: DocsOgImageProps) {
  const { slug } = await params;
  const isImageFile = slug.at(-1) === docsImageFile;
  const page = source.getPage(slug.slice(0, -1));
  const isMissing = !isImageFile || page === undefined;
  if (isMissing) {
    notFound();
  }

  return renderOgImage({ title: searchTitleOf(page), description: page.data.description ?? "" });
}

export function generateStaticParams() {
  return source.getPages().map((page) => ({ slug: [...page.slugs, docsImageFile] }));
}
