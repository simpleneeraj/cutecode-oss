"use client";

import { Button } from "@cutecode/ui/components/button";
import {
  Drawer,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerMenu,
  DrawerMenuCheckboxItem,
  DrawerMenuGroup,
  DrawerMenuGroupLabel,
  DrawerMenuRadioGroup,
  DrawerMenuRadioItem,
  DrawerMenuSeparator,
  DrawerPanel,
  DrawerPopup,
  DrawerPrimitive,
  DrawerTitle,
  DrawerVariant,
} from "@cutecode/ui/components/drawer";
import { BellIcon } from "@solar-icons/react/linear/bell";
import { useState } from "react";

enum DigestFrequency {
  Daily = "daily",
  Weekly = "weekly",
  Never = "never",
}

const digestOptions = [
  { value: DigestFrequency.Daily, label: "Every morning" },
  { value: DigestFrequency.Weekly, label: "Every Monday" },
  { value: DigestFrequency.Never, label: "Never" },
];

function readDigestFrequency(value: unknown) {
  return digestOptions.find((option) => option.value === value)?.value ?? DigestFrequency.Daily;
}

export function DrawerInsetSettings() {
  const [isPushOn, setIsPushOn] = useState(true);
  const [isMentionsOnly, setIsMentionsOnly] = useState(false);
  const [isSoundOn, setIsSoundOn] = useState(true);
  const [digest, setDigest] = useState(DigestFrequency.Daily);

  return (
    <Drawer>
      <DrawerPrimitive.Trigger render={<Button variant="gray" />}>
        <BellIcon aria-hidden="true" />
        Notifications
      </DrawerPrimitive.Trigger>
      <DrawerPopup variant={DrawerVariant.Inset}>
        <DrawerHeader>
          <DrawerTitle>Notifications</DrawerTitle>
          <DrawerDescription>Choose what reaches you and when.</DrawerDescription>
        </DrawerHeader>
        <DrawerPanel>
          <DrawerMenu>
            <DrawerMenuGroup>
              <DrawerMenuGroupLabel>On this phone</DrawerMenuGroupLabel>
              <DrawerMenuCheckboxItem checked={isPushOn} onCheckedChange={setIsPushOn} variant="switch">
                Push notifications
              </DrawerMenuCheckboxItem>
              <DrawerMenuCheckboxItem
                checked={isMentionsOnly}
                disabled={!isPushOn}
                onCheckedChange={setIsMentionsOnly}
                variant="switch"
              >
                Only mentions and replies
              </DrawerMenuCheckboxItem>
              <DrawerMenuCheckboxItem
                checked={isSoundOn}
                disabled={!isPushOn}
                onCheckedChange={setIsSoundOn}
                variant="switch"
              >
                Play a sound
              </DrawerMenuCheckboxItem>
            </DrawerMenuGroup>
            <DrawerMenuSeparator />
            <DrawerMenuGroup>
              <DrawerMenuGroupLabel>Email summary</DrawerMenuGroupLabel>
              <DrawerMenuRadioGroup onValueChange={(value) => setDigest(readDigestFrequency(value))} value={digest}>
                {digestOptions.map((option) => (
                  <DrawerMenuRadioItem key={option.value} value={option.value}>
                    {option.label}
                  </DrawerMenuRadioItem>
                ))}
              </DrawerMenuRadioGroup>
            </DrawerMenuGroup>
          </DrawerMenu>
        </DrawerPanel>
        <DrawerFooter>
          <DrawerPrimitive.Close render={<Button />}>Done</DrawerPrimitive.Close>
        </DrawerFooter>
      </DrawerPopup>
    </Drawer>
  );
}
