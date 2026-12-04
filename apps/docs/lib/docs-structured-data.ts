import type { InferPageType } from "fumadocs-core/source";

import { absoluteUrl, site } from "./site";
import { docsImagePath, searchTitleOf, source } from "./source";

type DocsPage = InferPageType<typeof source>;

const componentPages = {
  folders: ["components/", "calendar/(family)/"],
  files: ["calendar/calendar.mdx"],
  excludedFiles: ["components/index.mdx"],
};

function findTrailPages(page: DocsPage) {
  const prefixLengths = Array.from({ length: page.slugs.length + 1 }, (_, length) => length);
  return prefixLengths
    .map((length) => source.getPage(page.slugs.slice(0, length)))
    .filter((trailPage) => trailPage !== undefined);
}

function createBreadcrumbList(page: DocsPage) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: findTrailPages(page).map((trailPage, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: trailPage.data.title,
      item: absoluteUrl(trailPage.url),
    })),
  };
}

function isComponentPage(page: DocsPage) {
  const isExcluded = componentPages.excludedFiles.includes(page.path);
  const isInFolder = componentPages.folders.some((folder) => page.path.startsWith(folder));
  const isListedFile = componentPages.files.includes(page.path);
  return !isExcluded && (isInFolder || isListedFile);
}

function createSourceCode(page: DocsPage) {
  return {
    "@type": "SoftwareSourceCode",
    name: page.data.title,
    description: page.data.description,
    url: absoluteUrl(page.url),
    programmingLanguage: "TypeScript",
    runtimePlatform: "React",
    isPartOf: { "@type": "WebSite", name: site.name, url: site.url },
  };
}

function createArticle(page: DocsPage) {
  return {
    "@type": "TechArticle",
    headline: searchTitleOf(page),
    description: page.data.description,
    url: absoluteUrl(page.url),
    image: absoluteUrl(docsImagePath(page)),
    inLanguage: "en",
    isPartOf: { "@type": "WebSite", name: site.name, url: site.url },
  };
}

export function createDocsStructuredData(page: DocsPage) {
  const article = createArticle(page);
  const breadcrumbs = createBreadcrumbList(page);
  if (!isComponentPage(page)) {
    return { "@graph": [article, breadcrumbs] };
  }
  return { "@graph": [{ ...article, about: createSourceCode(page) }, breadcrumbs] };
}
