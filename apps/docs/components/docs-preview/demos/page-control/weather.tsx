"use client";

import { PageControl } from "@cutecode/ui/tactile/page-control";
import { CloudRainIcon } from "@solar-icons/react/linear/cloud-rain";
import { CloudSunIcon } from "@solar-icons/react/linear/cloud-sun";
import { SunIcon } from "@solar-icons/react/linear/sun";
import { MotionConfig, type PanInfo, motion } from "motion/react";
import { type KeyboardEvent, useState } from "react";

import { pageControlWeatherStyles } from "./weather.style";

const cities = [
  { name: "San Francisco", temperature: "17°", summary: "Partly cloudy, high of 19°", icon: CloudSunIcon },
  { name: "London", temperature: "11°", summary: "Light rain until 4 PM", icon: CloudRainIcon },
  { name: "Tokyo", temperature: "24°", summary: "Clear skies all day", icon: SunIcon },
];

const lastCity = cities.length - 1;

const swipe = {
  distance: 48,
  elastic: 0.3,
  constraints: { left: 0, right: 0 },
};

const keySteps: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1 };

const styles = pageControlWeatherStyles();

function clampCity(index: number) {
  return Math.min(Math.max(index, 0), lastCity);
}

function readSwipeStep(info: PanInfo) {
  if (info.offset.x <= -swipe.distance) {
    return 1;
  }
  if (info.offset.x >= swipe.distance) {
    return -1;
  }
  return 0;
}

export function PageControlWeather() {
  const [current, setCurrent] = useState(0);
  const city = cities[current];
  const CityIcon = city.icon;

  function moveBy(step: number) {
    setCurrent(clampCity(current + step));
  }

  function moveFromKey(event: KeyboardEvent<HTMLDivElement>) {
    const step = keySteps[event.key];
    if (step === undefined) {
      return;
    }
    event.preventDefault();
    moveBy(step);
  }

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        aria-label="Weather by city"
        className={styles.root()}
        drag="x"
        dragConstraints={swipe.constraints}
        dragElastic={swipe.elastic}
        onDragEnd={(_, info) => moveBy(readSwipeStep(info))}
        onKeyDown={moveFromKey}
        role="group"
        tabIndex={0}
      >
        <div aria-live="polite" className={styles.city()}>
          <span className={styles.name()}>{city.name}</span>
          <CityIcon aria-hidden="true" className={styles.icon()} />
          <span className={styles.temperature()}>{city.temperature}</span>
          <span className={styles.summary()}>{city.summary}</span>
        </div>
        <PageControl count={cities.length} current={current} />
      </motion.div>
    </MotionConfig>
  );
}
