import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { type InferPageType, llms } from "fumadocs-core/source";

import { registryInstallCommand } from "./registry-install";
import { absoluteUrl, site } from "./site";
import { source } from "./source";

type DocsPage = InferPageType<typeof source>;

type LineState = {
  fence: string | undefined;
  isInCallout: boolean;
};

enum BlockTag {
  ComponentDemo = "ComponentDemo",
  ComponentSource = "ComponentSource",
  ComponentInstall = "ComponentInstall",
  CalendarDemo = "CalendarDemo",
  ExampleSource = "ExampleSource",
  ComponentsGallery = "ComponentsGallery",
}

const paths = {
  demoGroups: path.join(process.cwd(), "components/docs-preview/demo-groups"),
  demos: path.join(process.cwd(), "components/docs-preview/demos"),
};

const patterns = {
  fence: /^\s*(`{3,}|~{3,})/,
  blockTag: /^<([A-Z]\w*)\b(.*?)\/>$/,
  calloutOpen: /^<Callout\b([^>]*)>(.*)$/,
  calloutClose: "</Callout>",
  codeSpan: /(`+[^`]*`+)/,
  demoImport: /import \{ (\w+) \} from "\.\.\/demos\/([^"]+)";/g,
  demoEntry: /^\s+"?([\w/-]+)"?: (\w+),$/gm,
  keyGroup: /<KbdGroup>(.*?)<\/KbdGroup>/g,
  key: /<Kbd>(.*?)<\/Kbd>/g,
  proBadge: /<ProBadge\s*\/>/g,
  backticks: /`+/g,
  headingId: /^(#{1,6} .*?) \[#[^\]]+\]\s*$/,
  docsLink: /\]\((\/docs[^)#\s]*?)(#[^)\s]*)?\)/g,
  docsPath: /^\/docs(\/|$)/,
  fileExtension: /\.(md|txt)$/,
};

const componentsPrefix = "/docs/components/";

async function readDemoFiles() {
  const groupFiles = await readdir(paths.demoGroups);
  const groups = await Promise.all(groupFiles.map((file) => readFile(path.join(paths.demoGroups, file), "utf8")));
  const files = new Map<string, string>();
  for (const group of groups) {
    const importPaths = new Map(Array.from(group.matchAll(patterns.demoImport), ([, name, file]) => [name, file]));
    for (const [, demoName, componentName] of group.matchAll(patterns.demoEntry)) {
      const file = importPaths.get(componentName ?? "");
      if (demoName !== undefined && file !== undefined) {
        files.set(demoName, file);
      }
    }
  }
  return files;
}

function attributeOf(attributes: string, name: string) {
  return new RegExp(`${name}="([^"]*)"`).exec(attributes)?.[1] ?? "";
}

function namesOf(attributes: string) {
  const list = /names=\{(\[.*?\])\}/.exec(attributes)?.[1] ?? "[]";
  const parsed: unknown = JSON.parse(list);
  const items: unknown[] = Array.isArray(parsed) ? parsed : [];
  return items.filter((item) => typeof item === "string");
}

function fenced(code: string, language: string) {
  const longestRun = Math.max(2, ...Array.from(code.matchAll(patterns.backticks), ([run]) => run.length));
  const fence = "`".repeat(longestRun + 1);
  return `${fence}${language}\n${code.trimEnd()}\n${fence}`;
}

async function renderDemoSource(attributes: string) {
  const name = attributeOf(attributes, "name");
  const file = (await readDemoFiles()).get(name);
  const isMissing = file === undefined;
  if (isMissing) {
    throw new Error(`Unknown demo "${name}" in docs Markdown`);
  }
  const code = await readFile(path.join(paths.demos, `${file}.tsx`), "utf8");
  const styleFile = `${path.basename(file)}.style.ts`;
  const styleCode = await readFile(path.join(paths.demos, `${file}.style.ts`), "utf8").catch(() => undefined);
  if (styleCode === undefined) {
    return fenced(code, "tsx");
  }
  return [fenced(code, "tsx"), `\`${styleFile}\`:`, fenced(styleCode, "ts")].join("\n\n");
}

function renderInstall(attributes: string) {
  const item = attributeOf(attributes, "item");
  const from = attributeOf(attributes, "from");
  const notice = [
    "> **Registry not published yet**",
    ">",
    `> The ${site.name} registry and the \`@cutecode/ui\` package are not published yet. The command shows the planned shape and does not work today.`,
  ].join("\n");
  const command = fenced(registryInstallCommand(item), "bash");
  const importLine = fenced(`import { ${namesOf(attributes).join(", ")} } from "${from}";`, "tsx");
  return [notice, command, importLine].join("\n\n");
}

function renderCalendarDemo(attributes: string) {
  const id = attributeOf(attributes, "id");
  return `Live example: [${id}](${absoluteUrl(`/preview/${id}`)})`;
}

function renderExampleSource(page: DocsPage) {
  return `The code for this example is on the page: ${absoluteUrl(page.url)}`;
}

function renderComponentsList() {
  return source
    .getPages()
    .filter((page) => page.url.startsWith(componentsPrefix))
    .sort((first, second) => first.data.title.localeCompare(second.data.title))
    .map((page) => `- [${page.data.title}](${markdownUrl(page.url)}): ${page.data.description ?? ""}`)
    .join("\n");
}

async function renderBlockTag(tag: BlockTag, attributes: string, page: DocsPage) {
  switch (tag) {
    case BlockTag.ComponentDemo:
    case BlockTag.ComponentSource:
      return renderDemoSource(attributes);
    case BlockTag.ComponentInstall:
      return renderInstall(attributes);
    case BlockTag.CalendarDemo:
      return renderCalendarDemo(attributes);
    case BlockTag.ExampleSource:
      return renderExampleSource(page);
    case BlockTag.ComponentsGallery:
      return renderComponentsList();
  }
}

function markdownUrl(url: string) {
  const isDocsPage = patterns.docsPath.test(url) && !patterns.fileExtension.test(url);
  return absoluteUrl(isDocsPage ? `${url}.md` : url);
}

function renderKeys(keys: string) {
  return Array.from(keys.matchAll(patterns.key), ([, key]) => key).join(" + ");
}

function renderInlineTags(line: string) {
  return line
    .split(patterns.codeSpan)
    .map((part, index) => {
      const isCode = index % 2 === 1;
      if (isCode) {
        return part;
      }
      return part
        .replace(patterns.keyGroup, (_, keys: string) => `\`${renderKeys(keys)}\``)
        .replace(patterns.key, (_, key: string) => `\`${key}\``)
        .replace(patterns.proBadge, "**Pro**")
        .replace(patterns.docsLink, (_, url: string, hash: string | undefined) => `](${markdownUrl(url)}${hash ?? ""})`);
    })
    .join("");
}

function quoted(line: string) {
  const text = renderInlineTags(line);
  return text.length > 0 ? `> ${text}` : ">";
}

function renderCalloutOpen(attributes: string, rest: string, state: LineState) {
  const title = attributeOf(attributes, "title");
  const lines = title.length > 0 ? [`> **${title}**`, ">"] : [];
  const isClosed = rest.includes(patterns.calloutClose);
  state.isInCallout = !isClosed;
  const text = rest.replace(patterns.calloutClose, "").trim();
  return text.length > 0 ? [...lines, quoted(text)] : lines;
}

function renderCalloutLine(line: string, state: LineState) {
  const isClosing = line.includes(patterns.calloutClose);
  if (isClosing) {
    state.isInCallout = false;
    const text = line.replace(patterns.calloutClose, "").trim();
    return text.length > 0 ? [quoted(text)] : [];
  }
  return [quoted(line.trim())];
}

function updateFence(line: string, state: LineState) {
  const marker = patterns.fence.exec(line)?.[1];
  if (marker === undefined) {
    return;
  }
  const isOpening = state.fence === undefined;
  if (isOpening) {
    state.fence = marker;
    return;
  }
  const closes = marker[0] === state.fence?.[0] && marker.length >= (state.fence?.length ?? 0);
  if (closes) {
    state.fence = undefined;
  }
}

async function renderLine(line: string, state: LineState, page: DocsPage) {
  const wasInFence = state.fence !== undefined;
  updateFence(line, state);
  if (wasInFence || state.fence !== undefined) {
    return [line];
  }
  if (state.isInCallout) {
    return renderCalloutLine(line, state);
  }
  const trimmed = line.trim();
  const calloutOpen = patterns.calloutOpen.exec(trimmed);
  if (calloutOpen !== null) {
    return renderCalloutOpen(calloutOpen[1] ?? "", calloutOpen[2] ?? "", state);
  }
  const blockTag = patterns.blockTag.exec(trimmed);
  const tag = Object.values(BlockTag).find((candidate) => candidate === blockTag?.[1]);
  if (tag !== undefined) {
    return [await renderBlockTag(tag, blockTag?.[2] ?? "", page)];
  }
  return [renderInlineTags(line.replace(patterns.headingId, "$1"))];
}

export async function renderPageMarkdown(markdown: string, page: DocsPage) {
  const state: LineState = { fence: undefined, isInCallout: false };
  const output: string[] = [];
  for (const line of markdown.split("\n")) {
    output.push(...(await renderLine(line, state, page)));
  }
  return output.join("\n");
}

export async function renderPage(page: DocsPage) {
  const body = await renderPageMarkdown(await page.data.getText("processed"), page);
  const description = page.data.description ? `> ${page.data.description}\n\n` : "";
  return `# ${page.data.title}\n\nURL: ${absoluteUrl(page.url)}\n\n${description}${body}`;
}

export const siteLlms = llms(source, {
  renderUrl: (item) => markdownUrl(item.url),
  renderPage,
});

export async function renderLlmsIndex() {
  const response = await siteLlms.serve("/llms.txt");
  const index = (await response?.text()) ?? "";
  const status = `> The ${site.name} registry and the \`@cutecode/ui\` package are not published yet. Install commands show the planned shape.`;
  return index.replace(/^# .*\n/, `# ${site.name}\n\n> ${site.description}\n>\n${status}\n`);
}
