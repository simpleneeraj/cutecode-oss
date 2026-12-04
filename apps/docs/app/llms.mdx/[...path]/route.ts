import { siteLlms } from "@/lib/llms";

export const revalidate = false;
export const dynamicParams = false;

const indexFiles = /^\/llms(-full)?\.txt$/;

export async function GET(_request: Request, { params }: RouteContext<"/llms.mdx/[...path]">) {
  const { path } = await params;
  return (await siteLlms.serve(`/${path.join("/")}`)) ?? new Response(null, { status: 404 });
}

export async function generateStaticParams() {
  const files = await siteLlms.files();
  return files.filter((file) => !indexFiles.test(file)).map((file) => ({ path: decodeURI(file).slice(1).split("/") }));
}
