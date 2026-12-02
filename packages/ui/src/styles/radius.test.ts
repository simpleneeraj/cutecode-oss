import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { expect, it } from "vitest";

const sourceRoot = fileURLToPath(new URL("..", import.meta.url));

const rawRadiusPattern = /\brounded(?:-[a-z]{1,2})?-(?:(?:xs|sm|md|lg|xl|2xl|3xl)\b|\[)/g;

function listSourceFiles() {
  return readdirSync(sourceRoot, { recursive: true, encoding: "utf8" }).filter(
    (path) => /\.tsx?$/.test(path) && !path.includes(".test."),
  );
}

function findRawRadii(path: string) {
  const source = readFileSync(`${sourceRoot}${path}`, "utf8");
  return (source.match(rawRadiusPattern) ?? []).map((match) => `${path}: ${match}`);
}

it("uses radius tokens instead of raw or bracket radii", () => {
  const sourceFiles = listSourceFiles();
  expect(sourceFiles.length).toBeGreaterThan(0);
  expect(sourceFiles.flatMap(findRawRadii)).toEqual([]);
});
