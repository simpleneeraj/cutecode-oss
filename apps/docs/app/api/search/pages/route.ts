import type { SearchPage } from "@/components/site-search/search-tag";
import { searchTagOf } from "@/lib/search-index";
import { source } from "@/lib/source";

export const dynamic = "force-static";

export function GET() {
  const pages: SearchPage[] = source.getPages().map((page) => ({
    url: page.url,
    title: page.data.title,
    description: page.data.description ?? "",
    tag: searchTagOf(page),
  }));
  return Response.json(pages);
}
