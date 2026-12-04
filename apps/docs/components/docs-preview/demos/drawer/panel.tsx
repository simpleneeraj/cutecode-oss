"use client";

import { Button } from "@cutecode/ui/components/button";
import {
  Drawer,
  DrawerDescription,
  DrawerHeader,
  DrawerPanel,
  DrawerPopup,
  DrawerPrimitive,
  DrawerTitle,
} from "@cutecode/ui/components/drawer";

import { drawerPanelStyles } from "./panel.style";

const styles = drawerPanelStyles();

const rules = [
  { id: "check-in", text: "Check-in is from 3 pm to 10 pm. Message the host if you arrive later." },
  { id: "check-out", text: "Check-out is by 11 am. Leave the keys in the lockbox by the door." },
  { id: "guests", text: "Up to 4 guests can stay. Visitors leave by 10 pm." },
  { id: "quiet", text: "Quiet hours run from 10 pm to 8 am, as the building has families." },
  { id: "smoking", text: "No smoking inside, on the balcony or in the stairwell." },
  { id: "pets", text: "Pets are welcome with notice. One pet per stay." },
  { id: "parties", text: "No parties or events." },
  { id: "trash", text: "Sort the trash into the bins under the sink. Collection is every Tuesday." },
  { id: "heating", text: "Turn off the heating and air conditioning when you go out." },
  { id: "damage", text: "Report anything broken in the app, so it is fixed before the next guest." },
  { id: "cancel", text: "Cancel up to 5 days before check-in for a full refund." },
  { id: "deposit", text: "A $200 hold is placed on your card at check-in and released 3 days after you leave." },
];

export function DrawerPanelExample() {
  return (
    <Drawer>
      <DrawerPrimitive.Trigger render={<Button variant="gray" />}>House rules</DrawerPrimitive.Trigger>
      <DrawerPopup>
        <DrawerHeader>
          <DrawerTitle>House rules</DrawerTitle>
          <DrawerDescription>Alfama loft, Lisbon</DrawerDescription>
        </DrawerHeader>
        <DrawerPanel className={styles.body()}>
          {rules.map((rule) => (
            <p key={rule.id}>{rule.text}</p>
          ))}
        </DrawerPanel>
      </DrawerPopup>
    </Drawer>
  );
}
