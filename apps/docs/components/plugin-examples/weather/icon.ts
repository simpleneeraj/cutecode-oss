import { CloudIcon } from "@solar-icons/react/linear/cloud";
import { CloudRainIcon } from "@solar-icons/react/linear/cloud-rain";
import { CloudSunIcon } from "@solar-icons/react/linear/cloud-sun";
import { SunIcon } from "@solar-icons/react/linear/sun";
import type { Icon } from "@solar-icons/react/lib/types";

import { Sky } from "./store";

export const skyIcons: Record<Sky, Icon> = {
  [Sky.Sun]: SunIcon,
  [Sky.Mixed]: CloudSunIcon,
  [Sky.Cloud]: CloudIcon,
  [Sky.Rain]: CloudRainIcon,
};
