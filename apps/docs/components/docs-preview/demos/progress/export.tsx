"use client";

import { Button } from "@cutecode/ui/components/button";
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@cutecode/ui/components/progress";
import { DownloadMinimalisticIcon } from "@solar-icons/react/linear/download-minimalistic";
import { VideoLibraryIcon } from "@solar-icons/react/linear/video-library";
import { Fragment, useCallback, useRef, useState } from "react";

import { ExportStatus, progressExportStyles } from "./export.style";

type ExportState =
  | { status: ExportStatus.Idle }
  | { status: ExportStatus.Preparing }
  | { status: ExportStatus.Rendering; progress: number }
  | { status: ExportStatus.Ready }
  | { status: ExportStatus.Canceled };

const exportTiming = { tick: 250, preparingTicks: 5, step: 6 };

function exportStateAt(tick: number): ExportState {
  const isPreparing = tick < exportTiming.preparingTicks;
  if (isPreparing) {
    return { status: ExportStatus.Preparing };
  }
  const progress = (tick - exportTiming.preparingTicks) * exportTiming.step;
  const isReady = progress >= 100;
  if (isReady) {
    return { status: ExportStatus.Ready };
  }
  return { status: ExportStatus.Rendering, progress };
}

function ExportBody({ state }: { state: ExportState }) {
  const styles = progressExportStyles({ status: state.status });
  switch (state.status) {
    case ExportStatus.Idle:
      return <span className={styles.message()}>Exports as an MP4 you can share anywhere.</span>;
    case ExportStatus.Canceled:
      return <span className={styles.message()}>Export canceled. Nothing was saved.</span>;
    case ExportStatus.Preparing:
      return (
        <Progress value={null}>
          <ProgressLabel>Preparing export…</ProgressLabel>
          <ProgressTrack>
            <ProgressIndicator />
          </ProgressTrack>
        </Progress>
      );
    case ExportStatus.Rendering:
    case ExportStatus.Ready:
      return <ExportProgress state={state} />;
  }
}

function ExportProgress({ state }: { state: ExportState }) {
  const styles = progressExportStyles({ status: state.status });
  const isReady = state.status === ExportStatus.Ready;
  const value = state.status === ExportStatus.Rendering ? state.progress : 100;

  return (
    <Progress value={value}>
      <div className={styles.top()}>
        <ProgressLabel>{isReady ? "Export ready" : "Exporting…"}</ProgressLabel>
        <ProgressValue className={styles.value()} />
      </div>
      <ProgressTrack>
        <ProgressIndicator className={styles.indicator()} />
      </ProgressTrack>
    </Progress>
  );
}

type ExportActionsProps = { state: ExportState; onStart: () => void; onCancel: () => void };

function ExportActions({ state, onStart, onCancel }: ExportActionsProps) {
  switch (state.status) {
    case ExportStatus.Preparing:
    case ExportStatus.Rendering:
      return (
        <Button onClick={onCancel} variant="gray">
          Cancel
        </Button>
      );
    case ExportStatus.Ready:
      return (
        <Fragment>
          <Button onClick={onStart} variant="gray">
            Export again
          </Button>
          <Button>
            <DownloadMinimalisticIcon aria-hidden="true" />
            Download
          </Button>
        </Fragment>
      );
    default:
      return <Button onClick={onStart}>Export video</Button>;
  }
}

export function ProgressExport() {
  const [state, setState] = useState<ExportState>({ status: ExportStatus.Idle });
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const styles = progressExportStyles();

  const clearTimerOnUnmount = useCallback(() => () => clearInterval(timer.current), []);

  function startExport() {
    clearInterval(timer.current);
    let tick = 0;
    setState(exportStateAt(tick));
    timer.current = setInterval(() => {
      tick += 1;
      const next = exportStateAt(tick);
      setState(next);
      const isReady = next.status === ExportStatus.Ready;
      if (isReady) {
        clearInterval(timer.current);
      }
    }, exportTiming.tick);
  }

  function cancelExport() {
    clearInterval(timer.current);
    setState({ status: ExportStatus.Canceled });
  }

  return (
    <div className={styles.root()} ref={clearTimerOnUnmount}>
      <div className={styles.file()}>
        <span className={styles.tile()}>
          <VideoLibraryIcon aria-hidden="true" className={styles.icon()} />
        </span>
        <div className={styles.details()}>
          <span className={styles.name()}>Spring launch teaser.mp4</span>
          <span className={styles.meta()}>1080p, 2:14</span>
        </div>
      </div>
      <ExportBody state={state} />
      <div className={styles.actions()}>
        <ExportActions onCancel={cancelExport} onStart={startExport} state={state} />
      </div>
    </div>
  );
}
