import { Button } from "@cutecode/ui/components/button";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from "@cutecode/ui/components/dialog";

const terms = [
  "Use the snippets as you like.",
  "Keep your own copy of anything you rely on.",
  "Share links only with people you trust.",
  "Delete a snippet to remove its link.",
  "Changes apply to new visitors at once.",
  "Ask us if anything here is unclear.",
  "These terms may change with notice.",
  "Thanks for using the app.",
];

export function DialogScrolling() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Read terms</DialogTrigger>
      <DialogPopup>
        <DialogHeader>
          <DialogTitle>Terms</DialogTitle>
          <DialogDescription>Scroll to read them all.</DialogDescription>
        </DialogHeader>
        <DialogPanel>
          {terms.map((term) => (
            <p key={term}>{term}</p>
          ))}
        </DialogPanel>
        <DialogFooter>
          <DialogClose render={<Button />}>Accept</DialogClose>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  );
}
