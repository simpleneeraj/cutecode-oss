import { readdirSync } from "node:fs";
import path from "node:path";

import type { RegistryItem } from "shadcn/schema";
import { describe, expect, it } from "vitest";

import { registry } from "../registry";
import {
  findOwner,
  isRelative,
  packageRoot,
  readImports,
  readPackageName,
  readSource,
  resolveRelativeImport,
} from "./registry-source";

const peerPackages = new Set(["react", "react-dom"]);

const publishedFolders = ["src/components", "src/tactile", "src/blocks"];

const maximumDescriptionWords = 15;

function readScriptFiles(item: RegistryItem) {
  return (item.files ?? []).map((file) => file.path).filter((filePath) => !filePath.endsWith(".css"));
}

function readImportProblems(item: RegistryItem) {
  const registryDependencies = new Set(item.registryDependencies ?? []);
  const dependencies = new Set(item.dependencies ?? []);
  return readScriptFiles(item).flatMap((filePath) =>
    readImports(readSource(filePath)).flatMap((specifier) => {
      const isPackageImport = !isRelative(specifier);
      if (isPackageImport) {
        const packageName = readPackageName(specifier);
        const isListed = peerPackages.has(packageName) || dependencies.has(packageName);
        return isListed ? [] : [`${filePath}: npm package ${packageName} missing from dependencies`];
      }
      const target = resolveRelativeImport(filePath, specifier);
      const owner = target ? findOwner(registry.items, target) : undefined;
      if (!owner) {
        return [`${filePath}: ${specifier} is in no registry item`];
      }
      const isCovered = owner === item || registryDependencies.has(`@cutecode/${owner.name}`);
      return isCovered ? [] : [`${filePath}: ${specifier} needs @cutecode/${owner.name}`];
    }),
  );
}

function listSourceFiles(folder: string): string[] {
  return readdirSync(path.join(packageRoot, folder), { withFileTypes: true }).flatMap((entry) => {
    const entryPath = `${folder}/${entry.name}`;
    if (entry.isDirectory()) {
      return listSourceFiles(entryPath);
    }
    return entry.name.includes(".test.") ? [] : [entryPath];
  });
}

describe("registry", () => {
  it("lists every import of each item as a file, registry dependency or npm dependency", () => {
    expect(registry.items.flatMap(readImportProblems)).toEqual([]);
  });

  it("lists the utils item only where a file imports the cn helper", () => {
    const unused = registry.items.filter(
      (item) =>
        (item.registryDependencies ?? []).includes("@cutecode/utils") &&
        !readScriptFiles(item).some((filePath) =>
          readImports(readSource(filePath)).some(
            (specifier) => isRelative(specifier) && resolveRelativeImport(filePath, specifier) === "src/lib/cn.ts",
          ),
        ),
    );
    expect(unused.map((item) => item.name)).toEqual([]);
  });

  it("publishes every component and tactile source file", () => {
    const missing = publishedFolders.flatMap(listSourceFiles).filter((file) => !findOwner(registry.items, file));
    expect(missing).toEqual([]);
  });

  it("points every registry dependency at an item in this registry", () => {
    const names = new Set(registry.items.map((item) => `@cutecode/${item.name}`));
    const unknown = registry.items.flatMap((item) =>
      (item.registryDependencies ?? []).filter((name) => !names.has(name)),
    );
    expect(unknown).toEqual([]);
  });

  it("keeps names unique and descriptions short", () => {
    const names = registry.items.map((item) => item.name);
    const longDescriptions = registry.items.filter(
      (item) => (item.description ?? "").split(/\s+/).length > maximumDescriptionWords,
    );
    expect(new Set(names).size).toBe(names.length);
    expect(longDescriptions.map((item) => item.name)).toEqual([]);
  });
});
