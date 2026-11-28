type Version = [number, number, number];

type Comparator = {
  operator: string;
  version: Version;
};

const comparatorPattern = /^(>=|<=|>|<|=|\^|~)?v?(\d+|x|\*)(?:\.(\d+|x|\*))?(?:\.(\d+|x|\*))?$/;

const wildcards = ["x", "*"];

function partOf(text: string | undefined): number | null {
  if (text === undefined || wildcards.includes(text)) {
    return null;
  }
  return Number(text);
}

export function parseVersion(text: string): Version | null {
  const match = /^v?(\d+)\.(\d+)\.(\d+)/.exec(text.trim());
  if (match === null) {
    return null;
  }
  return [Number(match[1]), Number(match[2]), Number(match[3])];
}

function compare(first: Version, second: Version): number {
  return first[0] - second[0] || first[1] - second[1] || first[2] - second[2];
}

function bumped(parts: (number | null)[], index: number): Version {
  const kept = parts.map((part, position) => (position < index ? (part ?? 0) : 0));
  kept[index] = (parts[index] ?? 0) + 1;
  return [kept[0] ?? 0, kept[1] ?? 0, kept[2] ?? 0];
}

function caretIndex(parts: (number | null)[]): number {
  for (let index = 0; index < 2; index += 1) {
    const isLeading = parts[index] !== 0 || parts[index + 1] === null;
    if (isLeading) {
      return index;
    }
  }
  return 2;
}

function partialComparators(operator: string, parts: (number | null)[]): Comparator[] {
  const firstWildcard = parts.findIndex((part) => part === null);
  const floor: Version = [parts[0] ?? 0, parts[1] ?? 0, parts[2] ?? 0];
  const isPartial = firstWildcard !== -1;
  const isExact = operator === "" || operator === "=";
  if (operator === "^") {
    return [{ operator: ">=", version: floor }, { operator: "<", version: bumped(parts, caretIndex(parts)) }];
  }
  if (operator === "~") {
    const index = firstWildcard === 1 ? 0 : 1;
    return [{ operator: ">=", version: floor }, { operator: "<", version: bumped(parts, index) }];
  }
  if (isPartial && isExact) {
    const upper = { operator: "<", version: bumped(parts, firstWildcard - 1) };
    return firstWildcard === 0 ? [] : [{ operator: ">=", version: floor }, upper];
  }
  return [{ operator: isExact ? "=" : operator, version: floor }];
}

function comparatorsOf(token: string): Comparator[] | null {
  const match = comparatorPattern.exec(token);
  if (match === null) {
    return null;
  }
  return partialComparators(match[1] ?? "", [partOf(match[2]), partOf(match[3]), partOf(match[4])]);
}

function passes(version: Version, comparator: Comparator): boolean {
  const order = compare(version, comparator.version);
  const checks: Record<string, boolean> = {
    ">=": order >= 0,
    "<=": order <= 0,
    ">": order > 0,
    "<": order < 0,
    "=": order === 0,
  };
  return checks[comparator.operator] ?? false;
}

function satisfiesSet(version: Version, set: string): boolean {
  const tokens = set.trim().split(/\s+/).filter((token) => token !== "");
  const comparators = tokens.map(comparatorsOf);
  const isValid = comparators.every((comparator) => comparator !== null);
  return isValid && comparators.flat().every((comparator) => comparator !== null && passes(version, comparator));
}

export function satisfiesRange(versionText: string, range: string): boolean {
  const version = parseVersion(versionText);
  if (version === null) {
    return false;
  }
  return range.split("||").some((set) => satisfiesSet(version, set));
}
