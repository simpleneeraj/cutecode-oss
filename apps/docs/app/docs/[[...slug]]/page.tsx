import { DocsBody, DocsDescription, DocsTitle } from "fumadocs-ui/layouts/docs/page";
import { createRelativeLink } from "fumadocs-ui/mdx";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMDXComponents } from "@/components/mdx";
import { createDocsStructuredData } from "@/lib/docs-structured-data";
import { JsonLd } from "@/lib/json-ld";
import { renderPage } from "@/lib/llms";
import { createPageMetadata, PageKind } from "@/lib/metadata";
import { docsImagePath, searchTitleOf, source } from "@/lib/source";

import { CopyPageButton } from "../_chrome/copy-page-button";
import { DocsPageShell } from "../_chrome/docs-page-shell";
import { OpenInMenu } from "../_chrome/open-in-menu";
import { chromeStyles } from "../_chrome/style";

type DocsPageProps = {
  params: Promise<{ slug?: string[] }>;
};

const styles = chromeStyles();

export default async function Page({ params }: DocsPageProps) {
  const { slug } = await params;
  const page = source.getPage(slug);
  const isMissing = page === undefined;
  if (isMissing) {
    notFound();
  }

  const Content = page.data.body;
  const markdown = await renderPage(page);

  return (
    <DocsPageShell isFull={page.data.full ?? false} toc={page.data.toc}>
      <JsonLd data={createDocsStructuredData(page)} />
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <div className={styles.links()}>
        <CopyPageButton markdown={markdown} />
        <OpenInMenu pagePath={page.url} />
      </div>
      <DocsBody>
        <Content components={getMDXComponents({ a: createRelativeLink(source, page) })} />
      </DocsBody>
    </DocsPageShell>
  );
}

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata({ params }: DocsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = source.getPage(slug);
  const isMissing = page === undefined;
  if (isMissing) {
    notFound();
  }

  return createPageMetadata({
    title: searchTitleOf(page),
    description: page.data.description,
    path: page.url,
    kind: PageKind.Article,
    image: docsImagePath(page),
    markdownPath: `${page.url}.md`,
  });
}
