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
  "You own the snippets you make. Sharing one gives viewers the right to read and copy it, nothing more.",
  "A shared link stays live until you delete the snippet or turn the link off.",
  "Private snippets are only visible to you and the people you invite by email.",
  "Do not share code, keys or passwords you are not allowed to share.",
  "Snippets that hold malware or someone else’s private data are removed without notice.",
  "Exports are yours to use in any project, paid or free.",
  "Keep your own copy of any snippet you rely on.",
  "These terms may change. The date at the top shows the last update.",
];

export function DialogScrolling() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Read terms of use</DialogTrigger>
      <DialogPopup>
        <DialogHeader>
          <DialogTitle>Terms of use</DialogTitle>
          <DialogDescription>Last updated 1 December 2026. Read them before you share a snippet.</DialogDescription>
        </DialogHeader>
        <DialogPanel>
          {terms.map((term) => (
            <p key={term}>{term}</p>
          ))}
        </DialogPanel>
        <DialogFooter>
          <DialogClose render={<Button />}>Accept terms</DialogClose>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  );
}
