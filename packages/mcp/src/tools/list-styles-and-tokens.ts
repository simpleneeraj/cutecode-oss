import { z } from "zod";
import { fetchJson, siteUrl, type Site } from "../site.js";

const stylePath = "/r/style.json";
const utilityPattern = /^@utility\s+([^\s{]+)/gm;

const styleSchema = z.object({
  description: z.string().optional(),
  css: z.record(z.string(), z.record(z.string(), z.unknown())).default({}),
  files: z.array(z.object({ path: z.string(), content: z.string().default("") })).default([]),
});

type Style = z.output<typeof styleSchema>;

function tokenLines(rules: Record<string, unknown>) {
  return Object.entries(rules).flatMap(([name, value]) =>
    name.startsWith("--") && typeof value === "string" ? [`${name}: ${value}`] : [],
  );
}

function tokenSections(style: Style) {
  return Object.entries(style.css).flatMap(([selector, rules]) => {
    const lines = tokenLines(rules);
    return lines.length > 0 ? [`## Tokens in \`${selector}\` (${lines.length})`, lines.join("\n"), ""] : [];
  });
}

function utilityNames(style: Style) {
  const names = style.files.flatMap((file) =>
    [...file.content.matchAll(utilityPattern)].map((match) => match[1] ?? ""),
  );
  return [...new Set(names)].filter(Boolean).sort();
}

export async function listStylesAndTokens(site: Site) {
  const parsed = styleSchema.safeParse(await fetchJson(site, stylePath));
  if (!parsed.success) {
    throw new Error(`${siteUrl(site, stylePath)} has an unexpected shape:\n${z.prettifyError(parsed.error)}`);
  }
  const style = parsed.data;
  const utilities = utilityNames(style);
  return [
    "# CuteUI styles and tokens",
    style.description ?? "",
    `Registry item: ${siteUrl(site, stylePath)}. Use the tokens as Tailwind theme colors, such as bg-background or text-muted-foreground.`,
    "",
    ...tokenSections(style),
    `## Utilities (${utilities.length})`,
    utilities.join(", ") || "none",
  ].join("\n");
}
