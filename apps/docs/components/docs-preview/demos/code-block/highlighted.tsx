import { CodeBlock } from "@cutecode/ui/tactile/code-block";

const lines = ["const total = 2 + 2;", "console.log(total);", "export default total;"];

export function CodeBlockHighlighted() {
  return <CodeBlock highlightedLine={2} lines={lines} />;
}
