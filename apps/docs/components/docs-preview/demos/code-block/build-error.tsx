import { Alert, AlertDescription, AlertTitle } from "@cutecode/ui/components/alert";
import { CodeBlock } from "@cutecode/ui/tactile/code-block";
import { DangerCircleIcon } from "@solar-icons/react/linear/danger-circle";

import { codeBlockBuildErrorStyles } from "./build-error.style";

const lines = [
  "export const uploadQueue = createQueue({",
  '  name: "uploads",',
  "  concurrency: 3,",
  '  retries: "3",',
  "  timeout: 30_000,",
  "});",
];

const styles = codeBlockBuildErrorStyles();

export function CodeBlockBuildError() {
  return (
    <div className={styles.root()}>
      <Alert variant="error">
        <DangerCircleIcon aria-hidden="true" />
        <AlertTitle>Build failed</AlertTitle>
        <AlertDescription>
          Line 4 of src/upload/queue.ts passes “retries” as text. Change it to the number 3 and deploy again.
        </AlertDescription>
      </Alert>
      <CodeBlock highlightedLine={4} lines={lines} />
    </div>
  );
}
