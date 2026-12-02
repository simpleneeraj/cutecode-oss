import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/site";
import { source } from "@/lib/source";

const sitePaths = ["/", "/themes"];

export default function sitemap(): MetadataRoute.Sitemap {
  const docsPaths = source.getPages().map((page) => page.url);
  return [...sitePaths, ...docsPaths].map((path) => ({ url: absoluteUrl(path) }));
}
