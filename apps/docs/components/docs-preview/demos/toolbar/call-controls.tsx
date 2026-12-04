"use client";

import { Button } from "@cutecode/ui/components/button";
import { Toggle } from "@cutecode/ui/components/toggle";
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from "@cutecode/ui/components/toolbar";
import { EndCallIcon } from "@solar-icons/react/linear/end-call";
import { MicrophoneIcon } from "@solar-icons/react/linear/microphone";
import { MicrophoneOffIcon } from "@solar-icons/react/linear/microphone-off";
import { ScreenShareIcon } from "@solar-icons/react/linear/screen-share";
import { VideocameraIcon } from "@solar-icons/react/linear/videocamera";
import { VideocameraOffIcon } from "@solar-icons/react/linear/videocamera-off";
import { useState } from "react";
import type { ReactNode } from "react";

type CallToggleProps = {
  label: string;
  icon: ReactNode;
  pressedIcon: ReactNode;
};

function CallToggle({ label, icon, pressedIcon }: CallToggleProps) {
  const [pressed, setPressed] = useState(false);
  return (
    <ToolbarButton aria-label={label} render={<Toggle onPressedChange={setPressed} pressed={pressed} />}>
      {pressed ? pressedIcon : icon}
    </ToolbarButton>
  );
}

export function ToolbarCallControls() {
  return (
    <Toolbar aria-label="Call controls">
      <ToolbarGroup aria-label="Your audio and video">
        <CallToggle
          icon={<MicrophoneIcon aria-hidden="true" />}
          label="Mute"
          pressedIcon={<MicrophoneOffIcon aria-hidden="true" />}
        />
        <CallToggle
          icon={<VideocameraIcon aria-hidden="true" />}
          label="Turn off camera"
          pressedIcon={<VideocameraOffIcon aria-hidden="true" />}
        />
        <CallToggle
          icon={<ScreenShareIcon aria-hidden="true" />}
          label="Share screen"
          pressedIcon={<ScreenShareIcon aria-hidden="true" />}
        />
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarButton render={<Button variant="destructive" />}>
        <EndCallIcon aria-hidden="true" />
        Leave
      </ToolbarButton>
    </Toolbar>
  );
}
