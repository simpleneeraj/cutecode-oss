import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";

const contentRoot = path.join(process.cwd(), "content/docs");

const patterns = {
  frontmatter: /^---\n([\s\S]*?)\n---\n/,
  fence: /^\s*(`{3,}|~{3,})/,
  codeSpan: /`+[^`]*`+/g,
  jsxTag: /<\/?[A-Z][\w.]*/,
  headingId: / \[#[\w-]+\]$/,
  linkUrl: /\]\(([^)]+)\)/g,
};

function frontmatterValue(frontmatter: string, key: string) {
  const value = new RegExp(`^${key}:\\s*(.*)$`, "m").exec(frontmatter)?.[1] ?? "";
  return value.replace(/^["']|["']$/g, "");
}

async function readContentFile(file: string) {
  const text = await readFile(path.join(contentRoot, file), "utf8");
  if (file.endsWith(".json")) {
    return { type: "meta", path: file, data: JSON.parse(text) };
  }
  const frontmatter = patterns.frontmatter.exec(text)?.[1] ?? "";
  const body = text.replace(patterns.frontmatter, "");
  const data = {
    title: frontmatterValue(frontmatter, "title"),
    description: frontmatterValue(frontmatter, "description"),
    getText: async () => body,
  };
  return { type: "page", path: file, data };
}

async function readContentFiles() {
  const entries = await readdir(contentRoot, { recursive: true });
  const files = entries.filter((file) => file.endsWith(".mdx") || file.endsWith("meta.json"));
  return Promise.all(files.map(readContentFile));
}

vi.mock("collections/server", async () => {
  const files = await readContentFiles();
  return { docs: { toFumadocsSource: () => ({ files }) } };
});

const { renderLlmsIndex, renderPageMarkdown, siteLlms } = await import("./llms");
const { source } = await import("./source");
const { absoluteUrl } = await import("./site");

function markdownUrl(url: string) {
  return absoluteUrl(`${url}.md`);
}

function linksOf(markdown: string) {
  return Array.from(markdown.matchAll(patterns.linkUrl), ([, url]) => url ?? "");
}

function isInvalidLine(line: string) {
  return patterns.jsxTag.test(line.replace(patterns.codeSpan, "")) || patterns.headingId.test(line);
}

function invalidLinesOutsideCode(markdown: string) {
  let fence: string | undefined;
  const found: string[] = [];
  for (const line of markdown.split("\n")) {
    const marker = patterns.fence.exec(line)?.[1];
    if (marker !== undefined) {
      fence = fence === undefined ? marker : undefined;
      continue;
    }
    if (fence === undefined && isInvalidLine(line)) {
      found.push(line);
    }
  }
  return found;
}

async function problemsOf(page: ReturnType<typeof source.getPages>[number]) {
  try {
    const markdown = await siteLlms.page(page);
    return invalidLinesOutsideCode(markdown).map((line) => `${page.url}: ${line}`);
  } catch (error) {
    return [`${page.url}: ${String(error)}`];
  }
}

describe("llms.txt", () => {
  it("lists every docs page with its Markdown URL", async () => {
    const index = await renderLlmsIndex();
    const missing = source.getPages().filter((page) => !index.includes(`(${markdownUrl(page.url)})`));
    expect(missing.map((page) => page.url)).toEqual([]);
  });

  it("links every docs entry to a Markdown file", async () => {
    const docsLinks = linksOf(await renderLlmsIndex()).filter((url) => url.startsWith(absoluteUrl("/docs")));
    expect(docsLinks.filter((url) => !url.endsWith(".md"))).toEqual([]);
  });

  it("says the registry is not published yet", async () => {
    expect(await renderLlmsIndex()).toContain("not published yet");
  });
});

describe("page Markdown", () => {
  it("drops heading ids and links docs pages to Markdown", async () => {
    const page = source.getPages()[0];
    if (page === undefined) {
      throw new Error("No docs pages");
    }
    const markdown = await renderPageMarkdown(
      ["## Usage [#usage]", "See [Toggle](/docs/components/toggle#props) and `[Code](/docs/x)`."].join("\n"),
      page,
    );
    expect(markdown).toBe(
      ["## Usage", `See [Toggle](${absoluteUrl("/docs/components/toggle.md")}#props) and \`[Code](/docs/x)\`.`].join("\n"),
    );
  });

  it("leaves no JSX tag or heading id outside code", async () => {
    const problems = await Promise.all(source.getPages().map(problemsOf));
    expect(problems.flat()).toEqual([]);
  });
});
