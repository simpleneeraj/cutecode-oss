import { siteLlms } from "@/lib/llms";

export const revalidate = false;

export async function GET() {
  return new Response(await siteLlms.full(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
