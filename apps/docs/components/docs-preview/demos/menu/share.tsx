import { Button } from "@cutecode/ui/components/button";
import {
  Menu,
  MenuItem,
  MenuLinkItem,
  MenuPopup,
  MenuSeparator,
  MenuSub,
  MenuSubPopup,
  MenuSubTrigger,
  MenuTrigger,
} from "@cutecode/ui/components/menu";
import { LetterIcon } from "@solar-icons/react/linear/letter";
import { LinkIcon } from "@solar-icons/react/linear/link";
import { ShareIcon } from "@solar-icons/react/linear/share";

const postLink = encodeURIComponent("https://cuteui.dev");

const shareLinks = [
  { label: "X", href: `https://x.com/intent/post?url=${postLink}` },
  { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${postLink}` },
  { label: "Bluesky", href: `https://bsky.app/intent/compose?text=${postLink}` },
];

export function MenuShare() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="outline" />}>
        <ShareIcon aria-hidden="true" />
        Share
      </MenuTrigger>
      <MenuPopup>
        <MenuItem>
          <LinkIcon aria-hidden="true" />
          Copy link
        </MenuItem>
        <MenuItem>
          <LetterIcon aria-hidden="true" />
          Send by email
        </MenuItem>
        <MenuSeparator />
        <MenuSub>
          <MenuSubTrigger>Post to</MenuSubTrigger>
          <MenuSubPopup>
            {shareLinks.map((shareLink) => (
              <MenuLinkItem href={shareLink.href} key={shareLink.label} rel="noreferrer" target="_blank">
                {shareLink.label}
              </MenuLinkItem>
            ))}
          </MenuSubPopup>
        </MenuSub>
      </MenuPopup>
    </Menu>
  );
}
