import { Menu, MenuLinkItem, MenuPopup, MenuTrigger } from "@cutecode/ui/components/menu";
import { AltArrowDownIcon } from "@solar-icons/react/linear/alt-arrow-down";
import { ChatRoundLineIcon } from "@solar-icons/react/linear/chat-round-line";
import { SquareArrowRightUpIcon } from "@solar-icons/react/linear/square-arrow-right-up";

import { absoluteUrl } from "@/lib/site";

import { chromeStyles } from "./style";

type OpenInMenuProps = {
  pagePath: string;
};

const styles = chromeStyles();

const assistants = [
  {
    name: "ChatGPT",
    createUrl: (prompt: string) => `https://chatgpt.com/?${new URLSearchParams({ prompt, hints: "search" })}`,
  },
  {
    name: "Claude",
    createUrl: (prompt: string) => `https://claude.ai/new?${new URLSearchParams({ q: prompt })}`,
  },
];

export function OpenInMenu({ pagePath }: OpenInMenuProps) {
  const prompt = `Read ${absoluteUrl(`${pagePath}.md`)}. I want to ask questions about it.`;

  return (
    <Menu>
      <MenuTrigger className={styles.link()}>
        <ChatRoundLineIcon aria-hidden="true" className={styles.linkIcon()} />
        Open in
        <AltArrowDownIcon aria-hidden="true" className={styles.linkIcon()} />
      </MenuTrigger>
      <MenuPopup align="start">
        {assistants.map((assistant) => (
          <MenuLinkItem
            className={styles.menuItem()}
            href={assistant.createUrl(prompt)}
            key={assistant.name}
            rel="noopener noreferrer"
            target="_blank"
          >
            Open in {assistant.name}
            <SquareArrowRightUpIcon aria-hidden="true" className={styles.menuItemIcon()} />
          </MenuLinkItem>
        ))}
      </MenuPopup>
    </Menu>
  );
}
