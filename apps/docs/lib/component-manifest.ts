import { catalog, type CatalogEntry, hrefOf } from "@/components/docs-preview/catalog";
import registry from "@/public/r/registry.json";

import { registryInstallCommand, registryItemName } from "./registry-install";
import { absoluteUrl, site } from "./site";

export type ManifestPage = {
  url: string;
  description?: string;
  raw: string;
};

type RegistryItem = (typeof registry.items)[number];

type ManifestRegistry = {
  name: string;
  url: string;
  installCommand: string;
  dependencies: string[];
  registryDependencies: string[];
};

type ManifestPart = {
  name: string;
  from: string;
};

type ManifestExample = {
  title: string;
  demo: string | null;
};

type ManifestProp = {
  name: string;
  type: string;
  default: string;
  notes: string;
};

type ManifestPropTable = {
  part: string;
  props: ManifestProp[];
};

export type ManifestEntry = {
  name: string;
  slug: string;
  group: string;
  description: string;
  docsUrl: string;
  markdownUrl: string;
  registry: ManifestRegistry | null;
  parts: ManifestPart[];
  examples: ManifestExample[];
  props: ManifestPropTable[];
};

export type ComponentManifest = {
  name: string;
  homepage: string;
  notice: string;
  components: ManifestEntry[];
};

type Section = {
  title: string;
  lines: string[];
};

const manifestNotice =
  "The registry and the npm packages are not published yet. Install commands and import paths show the planned shape.";

const headingPatterns = {
  section: /^##\s+(.+)$/,
  subsection: /^###\s+(.+)$/,
};

const sourcePatterns = {
  install: /<ComponentInstall\b[^>]*\/>/,
  installNames: /names=\{\[([^\]]*)\]\}/,
  quoted: /"([^"]+)"/g,
  importStatement: /import\s*\{([^}]*)\}\s*from\s*"(@cutecode\/[^"]+)"/g,
  demo: /<(?:ComponentDemo|ComponentSource)\s+name="(?<demo>[^"]+)"|<CalendarDemo\s+id="(?<calendar>[^"]+)"/,
  cellSeparator: /(?<!\\)\|/,
  bullet: /^-\s+(?:(?<title>[^:]+):\s)?(?<text>.+)$/,
};

const sectionTitles = {
  examples: ["Examples"],
  props: ["API reference", "Props"],
};

function attributeOf(tag: string, attribute: string) {
  return tag.match(new RegExp(`${attribute}="([^"]+)"`))?.[1] ?? null;
}

function quotedValuesOf(text: string) {
  return Array.from(text.matchAll(sourcePatterns.quoted), (match) => match[1] ?? "");
}

function installTagOf(raw: string) {
  return raw.match(sourcePatterns.install)?.[0] ?? null;
}

function registryNameOf(raw: string) {
  const tag = installTagOf(raw);
  if (tag === null) {
    return null;
  }
  return attributeOf(tag, "item");
}

function installPartsOf(raw: string): ManifestPart[] {
  const tag = installTagOf(raw);
  const from = tag === null ? null : attributeOf(tag, "from");
  if (tag === null || from === null) {
    return [];
  }
  const names = tag.match(sourcePatterns.installNames)?.[1] ?? "";
  return quotedValuesOf(names).map((name) => ({ name, from }));
}

function importedPartsOf(raw: string): ManifestPart[] {
  return Array.from(raw.matchAll(sourcePatterns.importStatement)).flatMap((match) =>
    (match[1] ?? "")
      .split(",")
      .map((name) => name.trim())
      .filter((name) => name.length > 0 && !name.startsWith("type "))
      .map((name) => ({ name, from: match[2] ?? "" })),
  );
}

function partsOf(raw: string) {
  const parts = [...installPartsOf(raw), ...importedPartsOf(raw)];
  return [...new Map(parts.map((part) => [`${part.from}#${part.name}`, part])).values()];
}

function splitByHeading(lines: string[], pattern: RegExp, leadTitle: string) {
  const sections: Section[] = [{ title: leadTitle, lines: [] }];
  for (const line of lines) {
    const title = line.match(pattern)?.[1]?.trim();
    if (title === undefined) {
      sections.at(-1)?.lines.push(line);
      continue;
    }
    sections.push({ title, lines: [] });
  }
  return sections;
}

function sectionLinesOf(raw: string, titles: string[]) {
  const sections = splitByHeading(raw.split("\n"), headingPatterns.section, "");
  return sections.find((section) => titles.includes(section.title))?.lines ?? [];
}

function demoOf(lines: string[]) {
  const match = lines.join("\n").match(sourcePatterns.demo);
  return match?.groups?.demo ?? match?.groups?.calendar ?? null;
}

function bulletExamplesOf(lines: string[]): ManifestExample[] {
  return lines.flatMap((line) => {
    const groups = line.trim().match(sourcePatterns.bullet)?.groups;
    const title = groups?.title ?? groups?.text;
    return title === undefined ? [] : [{ title: title.trim(), demo: null }];
  });
}

function examplesOf(raw: string): ManifestExample[] {
  const lines = sectionLinesOf(raw, sectionTitles.examples);
  const subsections = splitByHeading(lines, headingPatterns.subsection, "").filter(
    (section) => section.title.length > 0,
  );
  if (subsections.length === 0) {
    return bulletExamplesOf(lines);
  }
  return subsections.map((section) => ({ title: section.title, demo: demoOf(section.lines) }));
}

function cellsOf(line: string) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split(sourcePatterns.cellSeparator)
    .map((cell) => cell.trim().replaceAll("\\|", "|"));
}

function tablesOf(lines: string[]) {
  const tables: string[][][] = [];
  let previousIsTable = false;
  for (const line of lines) {
    const isTable = line.trimStart().startsWith("|");
    if (isTable && !previousIsTable) {
      tables.push([]);
    }
    if (isTable) {
      tables.at(-1)?.push(cellsOf(line));
    }
    previousIsTable = isTable;
  }
  return tables;
}

function withoutCode(cell: string | undefined) {
  return (cell ?? "").replaceAll("`", "");
}

function propsOfTable(table: string[][]): ManifestProp[] {
  const [header = [], , ...rows] = table;
  const columns = header.map((cell) => cell.toLowerCase());
  const isPropTable = columns.includes("prop");
  if (!isPropTable) {
    return [];
  }
  return rows.map((row) => ({
    name: withoutCode(row[columns.indexOf("prop")]),
    type: withoutCode(row[columns.indexOf("type")]),
    default: withoutCode(row[columns.indexOf("default")]),
    notes: row[columns.indexOf("notes")] ?? "",
  }));
}

function propsOf(raw: string, componentName: string): ManifestPropTable[] {
  const lines = sectionLinesOf(raw, sectionTitles.props);
  return splitByHeading(lines, headingPatterns.subsection, componentName)
    .map((section) => ({ part: section.title, props: tablesOf(section.lines).flatMap(propsOfTable) }))
    .filter((table) => table.props.length > 0);
}

function dependenciesOf(item: RegistryItem): string[] {
  return "dependencies" in item ? (item.dependencies ?? []) : [];
}

function registryDependenciesOf(item: RegistryItem): string[] {
  return "registryDependencies" in item ? (item.registryDependencies ?? []) : [];
}

function manifestRegistryOf(raw: string): ManifestRegistry | null {
  const name = registryNameOf(raw);
  const item = registry.items.find((registryItem) => registryItem.name === name);
  if (name === null || item === undefined) {
    return null;
  }
  return {
    name: registryItemName(name),
    url: absoluteUrl(`/r/${name}.json`),
    installCommand: registryInstallCommand(name),
    dependencies: dependenciesOf(item),
    registryDependencies: registryDependenciesOf(item),
  };
}

function manifestEntryOf(entry: CatalogEntry, page: ManifestPage | undefined): ManifestEntry {
  const href = hrefOf(entry);
  const raw = page?.raw ?? "";
  return {
    name: entry.name,
    slug: entry.slug,
    group: entry.group,
    description: page?.description || entry.description,
    docsUrl: absoluteUrl(href),
    markdownUrl: absoluteUrl(`${href}.md`),
    registry: manifestRegistryOf(raw),
    parts: partsOf(raw),
    examples: examplesOf(raw),
    props: propsOf(raw, entry.name),
  };
}

export function createComponentManifest(pages: ManifestPage[]): ComponentManifest {
  return {
    name: site.name,
    homepage: site.url,
    notice: manifestNotice,
    components: catalog.map((entry) =>
      manifestEntryOf(
        entry,
        pages.find((page) => page.url === hrefOf(entry)),
      ),
    ),
  };
}
