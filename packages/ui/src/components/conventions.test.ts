import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const sourceRoot = fileURLToPath(new URL("..", import.meta.url));
const componentsRoot = fileURLToPath(new URL(".", import.meta.url));

const patterns = {
  parentHover: /\bgroup-hover\b/g,
  stackSpacing: /\bspace-[xy]-/g,
  numericIconSize: /\bsize=\{\d/g,
  physicalDirection: /(?<![\w-])-?(?:ml|mr|pl|pr)-[\w.]|\btext-(?:left|right)\b|\b(?:rounded|border)-[lr]\b/g,
  untypedPrimitive: /^const [A-Z]\w* = \w+Primitive\.\w+;$/gm,
  clientHook:
    /\buse(?:State|Effect|LayoutEffect|Ref|Context|Memo|Callback|Reducer|ReducedMotion|SyncExternalStore)\b|\bcreateContext\b/,
};

function listFiles(root: string) {
  return readdirSync(root, { recursive: true, encoding: "utf8" }).filter(
    (path) => /\.tsx?$/.test(path) && !path.includes(".test."),
  );
}

function readSource(root: string, path: string) {
  return readFileSync(`${root}${path}`, "utf8");
}

function findMatches(pattern: RegExp) {
  return listFiles(sourceRoot).flatMap((path) =>
    (readSource(sourceRoot, path).match(pattern) ?? []).map((match) => `${path}: ${match}`),
  );
}

function listComponentFiles() {
  return listFiles(componentsRoot).filter((path) => path.endsWith(".tsx"));
}

describe("component conventions", () => {
  it("gives every component a data-slot", () => {
    const missing = listComponentFiles().filter((path) => !readSource(componentsRoot, path).includes("data-slot"));
    expect(missing).toEqual([]);
  });

  it("marks files that use client hooks with use client", () => {
    const missing = listComponentFiles().filter((path) => {
      const source = readSource(componentsRoot, path);
      return patterns.clientHook.test(source) && !source.startsWith('"use client";');
    });
    expect(missing).toEqual([]);
  });

  it("types Base UI re-exports explicitly", () => {
    const untyped = listComponentFiles().flatMap(
      (path) => readSource(componentsRoot, path).match(patterns.untypedPrimitive) ?? [],
    );
    expect(untyped).toEqual([]);
  });

  it("styles hover from the parent slot instead of group-hover", () => {
    expect(findMatches(patterns.parentHover)).toEqual([]);
  });

  it("spaces children with gap instead of space-x or space-y", () => {
    expect(findMatches(patterns.stackSpacing)).toEqual([]);
  });

  it("sizes icons with size classes instead of a numeric size prop", () => {
    expect(findMatches(patterns.numericIconSize)).toEqual([]);
  });

  it("uses logical directions so layouts flip for right-to-left text", () => {
    expect(findMatches(patterns.physicalDirection)).toEqual([]);
  });
});
