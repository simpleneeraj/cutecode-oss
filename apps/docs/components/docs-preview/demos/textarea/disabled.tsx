import { Textarea } from "@cutecode/ui/components/textarea";

export function TextareaDisabled() {
  return <Textarea aria-label="Note" defaultValue="Locked note" disabled />;
}
