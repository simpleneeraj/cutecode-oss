import { createComponentManifest } from "@/lib/component-manifest";
import { source } from "@/lib/source";

export const dynamic = "force-static";

async function readPages() {
  return Promise.all(
    source.getPages().map(async (page) => ({
      url: page.url,
      description: page.data.description,
      raw: await page.data.getText("raw"),
    })),
  );
}

export async function GET() {
  return Response.json(createComponentManifest(await readPages()));
}
