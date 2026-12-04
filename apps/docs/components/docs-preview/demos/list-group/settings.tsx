"use client";

import { Switch } from "@cutecode/ui/components/switch";
import {
  ListGroup,
  ListGroupChevron,
  ListGroupFooter,
  ListGroupHeader,
  ListGroupRow,
  ListGroupRows,
  ListGroupTitle,
  ListGroupValue,
} from "@cutecode/ui/tactile/list-group";
import { Tone } from "@cutecode/ui/tactile/tone";
import { AirplaneIcon } from "@solar-icons/react/linear/airplane";
import { BluetoothIcon } from "@solar-icons/react/linear/bluetooth";
import { WiFiRouterIcon } from "@solar-icons/react/linear/wi-fi-router";
import { useState } from "react";

export function ListGroupSettings() {
  const [airplaneMode, setAirplaneMode] = useState(false);
  const wifiNetwork = airplaneMode ? "Off" : "Studio 5G";
  const bluetoothState = airplaneMode ? "Off" : "On";

  return (
    <ListGroup>
      <ListGroupHeader>Connections</ListGroupHeader>
      <ListGroupRows>
        <ListGroupRow icon={AirplaneIcon} render={<label />} tone={Tone.Accent}>
          <ListGroupTitle>Airplane mode</ListGroupTitle>
          <Switch checked={airplaneMode} onCheckedChange={setAirplaneMode} />
        </ListGroupRow>
        <ListGroupRow icon={WiFiRouterIcon} render={<button className="text-start" type="button" />}>
          <ListGroupTitle>Wi-Fi</ListGroupTitle>
          <ListGroupValue>{wifiNetwork}</ListGroupValue>
          <ListGroupChevron />
        </ListGroupRow>
        <ListGroupRow icon={BluetoothIcon} render={<button className="text-start" type="button" />}>
          <ListGroupTitle>Bluetooth</ListGroupTitle>
          <ListGroupValue>{bluetoothState}</ListGroupValue>
          <ListGroupChevron />
        </ListGroupRow>
      </ListGroupRows>
      <ListGroupFooter>Airplane mode turns off Wi-Fi and Bluetooth.</ListGroupFooter>
    </ListGroup>
  );
}
