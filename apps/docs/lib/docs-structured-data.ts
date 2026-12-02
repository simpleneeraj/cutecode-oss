import type { InferPageType } from "fumadocs-core/source";

import { absoluteUrl, site } from "./site";
import { docsImagePath, searchTitleOf, source } from "./source";

type DocsPage = InferPageType<typeof source>;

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

export function createDocsStructuredData(page: DocsPage) {
  return {
    "@graph": [
      {
        "@type": "TechArticle",
        headline: searchTitleOf(page),
        description: page.data.description,
        url: absoluteUrl(page.url),
        image: absoluteUrl(docsImagePath(page)),
        inLanguage: "en",
        isPartOf: { "@type": "WebSite", name: site.name, url: site.url },
      },
      createBreadcrumbList(page),
    ],
  };
}
