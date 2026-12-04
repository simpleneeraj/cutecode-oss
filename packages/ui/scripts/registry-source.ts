import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

import type { RegistryItem } from "shadcn/schema";

export const packageRoot = path.resolve(import.meta.dirname, "..");

const importPattern = /(\bfrom\s+|\bimport\s*\(\s*|\bimport\s+)(["'])([^"']+)\2/g;

const cssImportPattern = /^@import\s+["']\.\/([^"']+)["'];\n?/gm;

const sourceExtensions = [".tsx", ".ts", "/index.tsx", "/index.ts"];

const publishedFolders = [
  { source: "src/components/", published: "components/ui/" },
  { source: "src/tactile/", published: "components/tactile/" },
  { source: "src/blocks/", published: "components/" },
  { source: "src/lib/cn.ts", published: "lib/utils.ts" },
  { source: "src/lib/", published: "lib/" },
  { source: "src/hooks/", published: "hooks/" },
  { source: "src/tokens/motion.ts", published: "lib/motion-tokens.ts" },
  { source: "src/styles/globals.css", published: "styles/cutecode.css" },
];

export function readSource(sourcePath: string) {
  return readFileSync(path.join(packageRoot, sourcePath), "utf8");
}

export function readImports(source: string) {
  return Array.from(source.matchAll(importPattern), (match) => match[3] ?? "");
}

export function isRelative(specifier: string) {
  return specifier.startsWith(".");
}

export function readPackageName(specifier: string) {
  const segments = specifier.split("/");
  const isScoped = specifier.startsWith("@");
  return segments.slice(0, isScoped ? 2 : 1).join("/");
}

export function resolveRelativeImport(fromPath: string, specifier: string) {
  const base = path.posix.join(path.posix.dirname(fromPath), specifier);
  return sourceExtensions
    .map((extension) => `${base}${extension}`)
    .find((candidate) => existsSync(path.join(packageRoot, candidate)));
}

export function readPublishedPath(sourcePath: string) {
  const folder = publishedFolders.find(({ source }) => sourcePath.startsWith(source));
  if (!folder) {
    throw new Error(`No published path for ${sourcePath}`);
  }
  return `${folder.published}${sourcePath.slice(folder.source.length)}`;
}

function toAliasImport(publishedPath: string) {
  const withoutExtension = publishedPath.replace(/\.tsx?$/, "").replace(/\/index$/, "");
  return `@/${withoutExtension}`;
}

export function findOwner(items: RegistryItem[], sourcePath: string) {
  return items.find((item) => item.files?.some((file) => file.path === sourcePath));
}

export function rewriteImports(items: RegistryItem[], item: RegistryItem, sourcePath: string) {
  return readSource(sourcePath).replace(importPattern, (match, keyword: string, quote: string, specifier: string) => {
    const isPackageImport = !isRelative(specifier);
    if (isPackageImport) {
      return match;
    }
    const target = resolveRelativeImport(sourcePath, specifier);
    const isSameItem = target !== undefined && findOwner(items, target) === item;
    const keepsImport = target === undefined || isSameItem;
    if (keepsImport) {
      return match;
    }
    return `${keyword}${quote}${toAliasImport(readPublishedPath(target))}${quote}`;
  });
}

export function inlineCssImports(sourcePath: string): string {
  const directory = path.posix.dirname(sourcePath);
  return readSource(sourcePath).replace(
    cssImportPattern,
    (_match, file: string) => `${inlineCssImports(path.posix.join(directory, file))}\n`,
  );
}
