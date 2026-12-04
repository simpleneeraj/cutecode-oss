"use client";

import { Field, FieldLabel } from "@cutecode/ui/components/field";
import { Switch } from "@cutecode/ui/components/switch";
import { AppIcon } from "@cutecode/ui/tactile/app-icon";
import { AppIconSize } from "@cutecode/ui/tactile/app-icon/style";
import { Orbit } from "@cutecode/ui/tactile/orbit";
import { OrbitRing } from "@cutecode/ui/tactile/orbit/style";
import { Tone } from "@cutecode/ui/tactile/tone";
import { CloudIcon } from "@solar-icons/react/linear/cloud";
import { LaptopIcon } from "@solar-icons/react/linear/laptop";
import { MonitorIcon } from "@solar-icons/react/linear/monitor";
import { SmartphoneIcon } from "@solar-icons/react/linear/smartphone";
import { TabletIcon } from "@solar-icons/react/linear/tablet";
import { useState } from "react";

import { orbitDeviceSyncStyles } from "./device-sync.style";

enum Device {
  Laptop = "laptop",
  Phone = "phone",
  Tablet = "tablet",
  Desktop = "desktop",
}

const devices = [
  { id: Device.Laptop, icon: LaptopIcon, label: "Work laptop", ring: OrbitRing.Middle, angle: 200 },
  { id: Device.Phone, icon: SmartphoneIcon, label: "Phone", ring: OrbitRing.Middle, angle: 330 },
  { id: Device.Tablet, icon: TabletIcon, label: "Tablet", ring: OrbitRing.Outer, angle: 110 },
  { id: Device.Desktop, icon: MonitorIcon, label: "Studio desktop", ring: OrbitRing.Outer, angle: 250 },
];

const initialDevices: Record<Device, boolean> = {
  [Device.Laptop]: true,
  [Device.Phone]: true,
  [Device.Tablet]: false,
  [Device.Desktop]: true,
};

const styles = orbitDeviceSyncStyles();

function describeSync(count: number) {
  if (count === 0) {
    return "Sync is off on every device";
  }
  if (count === 1) {
    return "Syncing to 1 device";
  }
  return `Syncing to ${count} devices`;
}

export function OrbitDeviceSync() {
  const [enabledDevices, setEnabledDevices] = useState(initialDevices);
  const syncedDevices = devices.filter((device) => enabledDevices[device.id]);
  const orbitItems = syncedDevices.map((device) => ({ ...device, tone: Tone.Gray }));

  function setDevice(device: Device, isOn: boolean) {
    setEnabledDevices((current) => ({ ...current, [device]: isOn }));
  }

  return (
    <div className={styles.card()}>
      <div className={styles.header()}>
        <div className={styles.orbit()}>
          <Orbit items={orbitItems}>
            <AppIcon icon={CloudIcon} size={AppIconSize.Medium} tone={Tone.Accent} />
          </Orbit>
        </div>
        <p className={styles.title()}>Notes sync</p>
        <p aria-live="polite" className={styles.status()}>
          {describeSync(syncedDevices.length)}
        </p>
      </div>
      {devices.map((device) => (
        <Field className={styles.row()} key={device.id}>
          <device.icon aria-hidden="true" className={styles.icon()} />
          <FieldLabel className={styles.label()}>{device.label}</FieldLabel>
          <Switch checked={enabledDevices[device.id]} onCheckedChange={(isOn) => setDevice(device.id, isOn)} />
        </Field>
      ))}
    </div>
  );
}
