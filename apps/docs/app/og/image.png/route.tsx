import { renderOgImage } from "@/lib/og-image";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  return renderOgImage({ title: site.title, description: site.description });
}
