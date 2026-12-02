import { CodeBlock } from "@cutecode/ui/tactile/code-block";

const lines = ["function greet(name) {", "  return `Hello, ${name}`;", "}"];

export function CodeBlockThumbnail() {
  return <CodeBlock highlightedLine={2} isSaved lines={lines} />;
}
