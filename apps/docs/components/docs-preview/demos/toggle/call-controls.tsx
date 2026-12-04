"use client";

import { Button } from "@cutecode/ui/components/button";
import { Toggle } from "@cutecode/ui/components/toggle";
import { HandIcon } from "@solar-icons/react/linear/hand";
import { MicrophoneIcon } from "@solar-icons/react/linear/microphone";
import { MicrophoneOffIcon } from "@solar-icons/react/linear/microphone-off";
import { SubtitlesIcon } from "@solar-icons/react/linear/subtitles";
import { VideocameraIcon } from "@solar-icons/react/linear/videocamera";
import { VideocameraOffIcon } from "@solar-icons/react/linear/videocamera-off";
import { useState } from "react";

import { toggleCallControlsStyles } from "./call-controls.style";

const styles = toggleCallControlsStyles();

export function ToggleCallControls() {
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(true);

  return (
    <div className={styles.bar()}>
      <div className={styles.controls()}>
        <Toggle aria-label="Mute" onPressedChange={setIsMuted} pressed={isMuted} size="lg" variant="outline">
          {isMuted ? <MicrophoneOffIcon aria-hidden="true" /> : <MicrophoneIcon aria-hidden="true" />}
        </Toggle>
        <Toggle
          aria-label="Camera off"
          onPressedChange={setIsCameraOff}
          pressed={isCameraOff}
          size="lg"
          variant="outline"
        >
          {isCameraOff ? <VideocameraOffIcon aria-hidden="true" /> : <VideocameraIcon aria-hidden="true" />}
        </Toggle>
        <Toggle aria-label="Captions" size="lg" variant="outline">
          <SubtitlesIcon aria-hidden="true" />
        </Toggle>
        <Toggle aria-label="Raise hand" size="lg" variant="outline">
          <HandIcon aria-hidden="true" />
        </Toggle>
      </div>
      <Button size="lg" variant="destructive">
        Leave call
      </Button>
    </div>
  );
}
