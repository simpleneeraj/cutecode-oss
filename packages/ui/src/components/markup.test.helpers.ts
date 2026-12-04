export function slotsIn(markup: string) {
  return [...markup.matchAll(/data-slot="([a-z-]+)"/g)].map((match) => match[1]);
}

export function classesOf(markup: string, slot: string) {
  const match = markup.match(new RegExp(`class="([^"]*)" data-slot="${slot}"`));
  return new Set(match?.[1].split(" "));
}
