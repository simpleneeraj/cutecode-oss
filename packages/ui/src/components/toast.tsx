"use client";

import { Toast } from "@base-ui/react/toast";
import { Fragment, type ReactNode } from "react";
import { CheckCircleIcon } from "@solar-icons/react/linear/check-circle";
import { DangerCircleIcon } from "@solar-icons/react/linear/danger-circle";
import { DangerTriangleIcon } from "@solar-icons/react/linear/danger-triangle";
import { InfoCircleIcon } from "@solar-icons/react/linear/info-circle";

import { cn } from "../lib/cn";
import { buttonVariants } from "./button";
import { Spinner } from "./spinner";

type ToastData = {
  rootProps?: Omit<Toast.Root.Props, "children" | "className" | "swipeDirection" | "toast">;
  tooltipStyle?: boolean;
};

const toastManager = Toast.createToastManager<ToastData>();
const anchoredToastManager = Toast.createToastManager<ToastData>();

const toastIconClassName =
  "in-data-[type=error]:text-destructive-foreground in-data-[type=info]:text-brand-ink in-data-[type=success]:text-success-foreground in-data-[type=warning]:text-warning-foreground";

const toastIcons = new Map<string, ReactNode>([
  ["error", <DangerCircleIcon key="error" className={toastIconClassName} />],
  ["info", <InfoCircleIcon key="info" className={toastIconClassName} />],
  ["success", <CheckCircleIcon key="success" className={toastIconClassName} />],
  ["warning", <DangerTriangleIcon key="warning" className={toastIconClassName} />],
]);

enum ToastPosition {
  TopLeft = "top-left",
  TopCenter = "top-center",
  TopRight = "top-right",
  BottomLeft = "bottom-left",
  BottomCenter = "bottom-center",
  BottomRight = "bottom-right",
}

type ToastPositionValue = `${ToastPosition}`;

const toastClassNames = {
  icon: "flex h-lh shrink-0 items-center [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  spinner: "text-muted-foreground",
  message: "flex gap-2",
  text: "flex flex-col gap-0.5",
  title: "font-medium",
  description: "text-muted-foreground",
  stackedRoot: "toast-stack rounded-density-control edge glass text-foreground shadow-glass squircle",
  stackedContent:
    "pointer-events-auto flex items-center justify-between gap-1.5 overflow-hidden px-3.5 py-3 text-density-subheadline transition-opacity duration-250 data-behind:opacity-0 data-behind:not-data-expanded:pointer-events-none data-expanded:opacity-100",
  viewport:
    "fixed z-50 mx-auto flex toast-viewport max-w-90 data-[position*=bottom]:bottom-(--toast-inset) data-[position*=center]:left-1/2 data-[position*=center]:-translate-x-1/2 data-[position*=left]:left-(--toast-inset) data-[position*=right]:right-(--toast-inset) data-[position*=top]:top-(--toast-inset)",
  positioner: "z-50 max-w-anchored",
  tooltipContent: "pointer-events-auto px-2 py-1",
  anchoredContent:
    "pointer-events-auto flex items-center justify-between gap-1.5 overflow-hidden px-3.5 py-3 text-density-subheadline",
  anchoredViewport: "outline-none",
};

type ToastPortalProps = {
  portalProps?: Toast.Portal.Props;
};

type ToastProviderProps = Toast.Provider.Props &
  ToastPortalProps & {
    position?: ToastPositionValue;
  };

function readSwipeDirections(position: ToastPositionValue): Toast.Root.Props["swipeDirection"] {
  const verticalDirection = position.startsWith("top") ? "up" : "down";
  if (position.includes("center")) {
    return [verticalDirection];
  }
  if (position.includes("left")) {
    return ["left", verticalDirection];
  }
  return ["right", verticalDirection];
}

function ToastProvider({ children, position = ToastPosition.BottomRight, portalProps, ...props }: ToastProviderProps) {
  return (
    <Toast.Provider toastManager={toastManager} {...props}>
      {children}
      <Toasts portalProps={portalProps} position={position} />
    </Toast.Provider>
  );
}

function ToastIcon({ type }: { type?: string }) {
  const icon = type ? toastIcons.get(type) : undefined;
  const isLoading = type === "loading";
  if (!isLoading && !icon) {
    return null;
  }
  return (
    <div
      className={toastClassNames.icon}
      data-slot="toast-icon"
    >
      {icon ?? <Spinner aria-hidden="true" className={toastClassNames.spinner} />}
    </div>
  );
}

type ToastObjectProps = {
  toast: Toast.Root.ToastObject<ToastData>;
};

function ToastMessage({ toast }: ToastObjectProps) {
  return (
    <Fragment>
      <div className={toastClassNames.message}>
        <ToastIcon type={toast.type} />

        <div className={toastClassNames.text}>
          <Toast.Title className={toastClassNames.title} data-slot="toast-title" />
          <Toast.Description className={toastClassNames.description} data-slot="toast-description" />
        </div>
      </div>
      {toast.actionProps && (
        <Toast.Action className={buttonVariants({ size: "xs" })} data-slot="toast-action">
          {toast.actionProps.children}
        </Toast.Action>
      )}
    </Fragment>
  );
}

function StackedToast({ toast, position }: ToastObjectProps & { position: ToastPositionValue }) {
  return (
    <Toast.Root
      className={toastClassNames.stackedRoot}
      {...toast.data?.rootProps}
      data-position={position}
      data-slot="toast-popup"
      swipeDirection={readSwipeDirections(position)}
      toast={toast}
    >
      <Toast.Content className={toastClassNames.stackedContent}>
        <ToastMessage toast={toast} />
      </Toast.Content>
    </Toast.Root>
  );
}

function Toasts({ position, portalProps }: ToastPortalProps & { position: ToastPositionValue }) {
  const { toasts } = Toast.useToastManager<ToastData>();

  return (
    <Toast.Portal data-slot="toast-portal" {...portalProps}>
      <Toast.Viewport
        className={toastClassNames.viewport}
        data-position={position}
        data-slot="toast-viewport"
      >
        {toasts.map((toast) => (
          <StackedToast key={toast.id} position={position} toast={toast} />
        ))}
      </Toast.Viewport>
    </Toast.Portal>
  );
}

function AnchoredToastProvider({ children, portalProps, ...props }: Toast.Provider.Props & ToastPortalProps) {
  return (
    <Toast.Provider toastManager={anchoredToastManager} {...props}>
      {children}
      <AnchoredToasts portalProps={portalProps} />
    </Toast.Provider>
  );
}

function AnchoredToast({ toast }: ToastObjectProps) {
  const tooltipStyle = toast.data?.tooltipStyle === true;
  const positionerProps = toast.positionerProps;

  if (!positionerProps?.anchor) {
    return null;
  }

  return (
    <Toast.Positioner
      className={toastClassNames.positioner}
      data-slot="toast-positioner"
      sideOffset={positionerProps.sideOffset ?? 4}
      toast={toast}
    >
      <Toast.Root
        {...toast.data?.rootProps}
        className={cn(
          "relative text-density-footnote text-balance transition-popup data-ending-style:scale-98 data-ending-style:opacity-0 data-starting-style:scale-98 data-starting-style:opacity-0 motion-reduce:transition-none",
          tooltipStyle
            ? "rounded-density-control edge glass text-foreground shadow-raised"
            : "rounded-density-control edge glass text-foreground shadow-glass squircle",
        )}
        data-slot="toast-popup"
        toast={toast}
      >
        {tooltipStyle ? (
          <Toast.Content className={toastClassNames.tooltipContent}>
            <Toast.Title data-slot="toast-title" />
          </Toast.Content>
        ) : (
          <Toast.Content className={toastClassNames.anchoredContent}>
            <ToastMessage toast={toast} />
          </Toast.Content>
        )}
      </Toast.Root>
    </Toast.Positioner>
  );
}

function AnchoredToasts({ portalProps }: ToastPortalProps) {
  const { toasts } = Toast.useToastManager<ToastData>();

  return (
    <Toast.Portal data-slot="toast-portal-anchored" {...portalProps}>
      <Toast.Viewport className={toastClassNames.anchoredViewport} data-slot="toast-viewport-anchored">
        {toasts.map((toast) => (
          <AnchoredToast key={toast.id} toast={toast} />
        ))}
      </Toast.Viewport>
    </Toast.Portal>
  );
}

export {
  ToastProvider,
  ToastPosition,
  type ToastPositionValue,
  type ToastData,
  toastManager,
  AnchoredToastProvider,
  anchoredToastManager,
  Toast as ToastPrimitive,
};
