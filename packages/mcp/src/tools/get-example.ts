import { z } from "zod";
import { findComponent, loadManifest, type Component } from "../manifest.ts";
import { fetchText, type Site } from "../site.ts";

export const getExampleInput = z.object({
  component: z.string().min(1).describe("Component name, slug or registry name, such as button."),
  example: z
    .string()
    .min(1)
    .describe("Example title or demo id from get_component, such as Loading or button/loading."),
});

const headingPattern = /^#{2,6}\s+(.+?)(?:\s+\[#[^\]]*\])?\s*$/;
const fence = "```";

function simplified(text: string) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function findExample(component: Component, wanted: string) {
  const key = simplified(wanted);
  const example = component.examples.find((item) =>
    [item.title, item.demo ?? "", item.demo?.split("/").pop() ?? ""].some((value) => simplified(value) === key),
  );
  if (example) {
    return example;
  }
  const titles = component.examples.map((item) => item.title).join(", ") || "none";
  throw new Error(`${component.name} has no example named "${wanted}". Examples: ${titles}.`);
}

function headingIndex(lines: string[], title: string) {
  const key = simplified(title);
  return lines.findIndex((line) => {
    const heading = headingPattern.exec(line)?.[1];
    return heading !== undefined && simplified(heading) === key;
  });
}

export function codeAfterHeading(markdown: string, title: string) {
  const lines = markdown.split("\n");
  const start = headingIndex(lines, title);
  if (start === -1) {
    return undefined;
  }
  const rest = lines.slice(start + 1);
  const open = rest.findIndex((line) => line.startsWith(fence) || headingPattern.test(line));
  if (open === -1 || !rest[open]?.startsWith(fence)) {
    return undefined;
  }
  const close = rest.findIndex((line, index) => index > open && line.startsWith(fence));
  return rest.slice(open, close === -1 ? undefined : close + 1).join("\n");
}

export async function getExample(site: Site, input: z.output<typeof getExampleInput>) {
  const component = findComponent(await loadManifest(site), input.component);
  const example = findExample(component, input.example);
  const code = codeAfterHeading(await fetchText(site, component.markdownUrl), example.title);
  if (!code) {
    throw new Error(
      `Could not find the code for "${example.title}" in ${component.docsUrl}. Read it with get_component.`,
    );
  }
  return [`# ${component.name}: ${example.title}`, "", code].join("\n");
}
