import type { SearchPage } from "@/components/site-search/search-tag";
import { source } from "@/lib/source";

export const dynamic = "force-static";

export function GET() {
  const pages: SearchPage[] = source.getPages().map((page) => ({
    url: page.url,
    title: page.data.title,
    description: page.data.description ?? "",
  }));
  return Response.json(pages);
}
