const defaultPreviewLength = 500;

function findSplitIndex(text: string, limit: number) {
  const paragraphBreak = text.lastIndexOf("\n\n", limit);
  if (paragraphBreak > limit / 2) {
    return paragraphBreak;
  }
  const lastSpace = text.slice(0, limit + 1).search(/\s\S*$/u);
  return lastSpace > 0 ? lastSpace : limit;
}

function snapToGrapheme(text: string, index: number) {
  const segments = new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text);
  for (const { index: start, segment } of segments) {
    const crossesIndex = start + segment.length > index;
    if (crossesIndex) {
      return start || segment.length;
    }
  }
  return index;
}

export function splitChatMessagePreview(text: string, maxPreviewLength = defaultPreviewLength) {
  const limit = Math.max(1, Math.floor(maxPreviewLength));
  if (text.length <= limit) {
    return { preview: text, remainder: null };
  }
  const splitIndex = snapToGrapheme(text, findSplitIndex(text, limit));
  return {
    preview: text.slice(0, splitIndex).trimEnd(),
    remainder: text.slice(splitIndex).trimStart() || null,
  };
}
