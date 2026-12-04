"use client";

import { Button } from "@cutecode/ui/components/button";
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@cutecode/ui/components/progress";
import { CheckCircleIcon } from "@solar-icons/react/linear/check-circle";
import { FileTextIcon } from "@solar-icons/react/linear/file-text";
import { GalleryIcon } from "@solar-icons/react/linear/gallery";
import { UploadMinimalisticIcon } from "@solar-icons/react/linear/upload-minimalistic";
import { VideocameraIcon } from "@solar-icons/react/linear/videocamera";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useRef, useState } from "react";

import { progressUploadListStyles, UploadStatus } from "./upload-list.style";

type UploadFile = {
  id: string;
  name: string;
  size: string;
  icon: typeof FileTextIcon;
  step: number;
  failAt?: number;
};

type Upload = { status: UploadStatus; progress: number };

const uploadTick = 300;

const files: UploadFile[] = [
  { id: "brand-guide", name: "Brand guide 2026.pdf", size: "4.2 MB", icon: FileTextIcon, step: 9 },
  {
    id: "launch-video",
    name: "Launch video, final cut.mp4",
    size: "86 MB",
    icon: VideocameraIcon,
    step: 5,
    failAt: 45,
  },
  { id: "offsite-photo", name: "Team offsite in Lisbon.jpg", size: "2.8 MB", icon: GalleryIcon, step: 14 },
];

const waitingUpload: Upload = { status: UploadStatus.Waiting, progress: 0 };

function createWaitingUploads(): Record<string, Upload> {
  return Object.fromEntries(files.map((file) => [file.id, waitingUpload]));
}

function nextUpload(progress: number, failAt?: number): Upload {
  const hasFailed = failAt !== undefined && progress >= failAt;
  if (hasFailed) {
    return { status: UploadStatus.Failed, progress: failAt };
  }
  const isComplete = progress >= 100;
  if (isComplete) {
    return { status: UploadStatus.Done, progress: 100 };
  }
  return { status: UploadStatus.Uploading, progress };
}

function UploadStatusText({ file, status }: { file: UploadFile; status: UploadStatus }) {
  switch (status) {
    case UploadStatus.Waiting:
      return "Waiting";
    case UploadStatus.Uploading:
      return (
        <ProgressValue className={progressUploadListStyles().value()}>
          {(formattedValue) => `${formattedValue} of ${file.size}`}
        </ProgressValue>
      );
    case UploadStatus.Done:
      return file.size;
    case UploadStatus.Failed:
      return "Upload failed";
  }
}

type UploadRowProps = { file: UploadFile; upload: Upload; onRetry: (file: UploadFile) => void };

function UploadRow({ file, upload, onRetry }: UploadRowProps) {
  const styles = progressUploadListStyles({ status: upload.status });
  const FileIcon = file.icon;
  const isFailed = upload.status === UploadStatus.Failed;
  const isDone = upload.status === UploadStatus.Done;

  return (
    <li className={styles.row()}>
      <span className={styles.tile()}>
        <FileIcon aria-hidden="true" className={styles.icon()} />
      </span>
      <Progress className={styles.progress()} value={upload.progress}>
        <div className={styles.top()}>
          <ProgressLabel className={styles.label()}>{file.name}</ProgressLabel>
          <span className={styles.status()}>
            <UploadStatusText file={file} status={upload.status} />
          </span>
        </div>
        <ProgressTrack>
          <ProgressIndicator className={styles.indicator()} />
        </ProgressTrack>
      </Progress>
      <AnimatePresence initial={false}>
        {isDone ? (
          <motion.span
            animate={{ opacity: 1 }}
            className={styles.doneIcon()}
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            key="done"
          >
            <CheckCircleIcon aria-hidden="true" className={styles.icon()} />
          </motion.span>
        ) : null}
        {isFailed ? (
          <motion.span
            animate={{ opacity: 1 }}
            className={styles.action()}
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            key="retry"
          >
            <Button onClick={() => onRetry(file)} size="xs" variant="gray">
              Retry
            </Button>
          </motion.span>
        ) : null}
      </AnimatePresence>
    </li>
  );
}

export function ProgressUploadList() {
  const [uploads, setUploads] = useState(createWaitingUploads);
  const timers = useRef(new Map<string, ReturnType<typeof setInterval>>());
  const styles = progressUploadListStyles();

  const clearTimersOnUnmount = useCallback(
    () => () => {
      timers.current.forEach(clearInterval);
      timers.current.clear();
    },
    [],
  );

  function startUpload(file: UploadFile, failAt?: number) {
    clearInterval(timers.current.get(file.id));
    let progress = 0;
    setUploads((current) => ({ ...current, [file.id]: { status: UploadStatus.Uploading, progress } }));
    const timer = setInterval(() => {
      progress = Math.min(progress + file.step, 100);
      const upload = nextUpload(progress, failAt);
      setUploads((current) => ({ ...current, [file.id]: upload }));
      const isFinished = upload.status !== UploadStatus.Uploading;
      if (isFinished) {
        clearInterval(timer);
        timers.current.delete(file.id);
      }
    }, uploadTick);
    timers.current.set(file.id, timer);
  }

  function uploadAll() {
    files.forEach((file) => startUpload(file, file.failAt));
  }

  const isUploading = Object.values(uploads).some((upload) => upload.status === UploadStatus.Uploading);
  const doneCount = Object.values(uploads).filter((upload) => upload.status === UploadStatus.Done).length;

  return (
    <div className={styles.root()} ref={clearTimersOnUnmount}>
      <div className={styles.header()}>
        <span className={styles.title()}>
          {doneCount} of {files.length} uploaded
        </span>
        <Button disabled={isUploading} onClick={uploadAll} size="sm" variant="outline">
          <UploadMinimalisticIcon aria-hidden="true" />
          Upload files
        </Button>
      </div>
      <ul aria-label="Uploads" className={styles.list()}>
        {files.map((file) => (
          <UploadRow file={file} key={file.id} onRetry={startUpload} upload={uploads[file.id]} />
        ))}
      </ul>
    </div>
  );
}
