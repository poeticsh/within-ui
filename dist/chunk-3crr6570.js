'use client';
import {
  cn2
} from "./chunk-8f5m16cv.js";

// src/components/icon.tsx
import BookOpen from "kubai-icons-react/icons/book-open";
import ChartBar from "kubai-icons-react/icons/chart-bar";
import CheckboxIcon from "kubai-icons-react/icons/checkbox";
import CircleDot from "kubai-icons-react/icons/circle-dot";
import CloudUpload from "kubai-icons-react/icons/cloud-upload";
import Code from "kubai-icons-react/icons/code";
import Columns from "kubai-icons-react/icons/columns";
import Copy from "kubai-icons-react/icons/copy";
import Download from "kubai-icons-react/icons/download";
import Eraser from "kubai-icons-react/icons/eraser";
import FileText from "kubai-icons-react/icons/file-text";
import Flame from "kubai-icons-react/icons/flame";
import GraduationCap from "kubai-icons-react/icons/graduation-cap";
import Home from "kubai-icons-react/icons/home";
import Image from "kubai-icons-react/icons/image";
import Layers from "kubai-icons-react/icons/layers";
import LogOut from "kubai-icons-react/icons/log-out";
import Moon from "kubai-icons-react/icons/moon";
import Paperclip from "kubai-icons-react/icons/paperclip";
import Pencil from "kubai-icons-react/icons/pencil";
import Search from "kubai-icons-react/icons/search";
import Settings from "kubai-icons-react/icons/settings";
import Share from "kubai-icons-react/icons/share";
import Sidebar from "kubai-icons-react/icons/sidebar";
import Sliders from "kubai-icons-react/icons/sliders";
import Sparkles from "kubai-icons-react/icons/sparkles";
import Star from "kubai-icons-react/icons/star";
import Sun from "kubai-icons-react/icons/sun";
import Tag from "kubai-icons-react/icons/tag";
import Terminal from "kubai-icons-react/icons/terminal";
import Trash from "kubai-icons-react/icons/trash";
import TriangleAlert from "kubai-icons-react/icons/triangle-alert";
import User from "kubai-icons-react/icons/user";
import ArrowUpDown from "kubai-icons-react/line/icons/arrow-up-down";
import Bold from "kubai-icons-react/line/icons/bold";
import Check from "kubai-icons-react/line/icons/check";
import ChevronDown from "kubai-icons-react/line/icons/chevron-down";
import ChevronLeft from "kubai-icons-react/line/icons/chevron-left";
import ChevronRight from "kubai-icons-react/line/icons/chevron-right";
import Italic from "kubai-icons-react/line/icons/italic";
import Minus from "kubai-icons-react/line/icons/minus";
import MoreHorizontal from "kubai-icons-react/line/icons/more-horizontal";
import PaperclipLine from "kubai-icons-react/line/icons/paperclip";
import Play from "kubai-icons-react/line/icons/play";
import Plus from "kubai-icons-react/line/icons/plus";
import RotateCw from "kubai-icons-react/line/icons/rotate-cw";
import Sigma from "kubai-icons-react/line/icons/sigma";
import Table from "kubai-icons-react/line/icons/table";
import Underline from "kubai-icons-react/line/icons/underline";
import Undo from "kubai-icons-react/line/icons/undo";
import X from "kubai-icons-react/line/icons/x";
import { forwardRef } from "react";
import { jsxDEV } from "react/jsx-dev-runtime";
"use client";
var layered = (component) => ({ component, kind: "layered" });
var line = (component) => ({ component, kind: "line" });
var ICON_REGISTRY = {
  add: line(Plus),
  alert: layered(TriangleAlert),
  attach: layered(Paperclip),
  bold: line(Bold),
  book: layered(BookOpen),
  chart: layered(ChartBar),
  checkmark: line(Check),
  "chevron-down": line(ChevronDown),
  "chevron-left": line(ChevronLeft),
  circle: layered(CircleDot),
  close: line(X),
  code: layered(Code),
  copy: layered(Copy),
  deck: layered(Layers),
  delete: layered(Trash),
  document: layered(FileText),
  download: layered(Download),
  eraser: layered(Eraser),
  exam: layered(GraduationCap),
  field: layered(Columns),
  flame: layered(Flame),
  "forward-chevron": line(ChevronRight),
  home: layered(Home),
  italic: line(Italic),
  logout: layered(LogOut),
  math: line(Sigma),
  minus: line(Minus),
  moon: layered(Moon),
  more: line(MoreHorizontal),
  paperclip: line(PaperclipLine),
  pencil: layered(Pencil),
  person: layered(User),
  photo: layered(Image),
  "play-fill": line(Play),
  refresh: line(RotateCw),
  search: layered(Search),
  settings: layered(Settings),
  share: layered(Share),
  sidebar: layered(Sidebar),
  sliders: layered(Sliders),
  sort: line(ArrowUpDown),
  sparkles: layered(Sparkles),
  square: layered(CheckboxIcon),
  "star-fill": layered(Star),
  sun: layered(Sun),
  table: line(Table),
  tag: layered(Tag),
  terminal: layered(Terminal),
  underline: line(Underline),
  undo: line(Undo),
  upload: layered(CloudUpload)
};
var ICON_NAMES2 = Object.keys(ICON_REGISTRY);
var Icon2 = forwardRef(function Icon({ name, size = 16, trigger = "none", variant, strokeWidth, className, ...props }, ref) {
  const { component: Component, kind } = ICON_REGISTRY[name];
  if (kind === "line") {
    return /* @__PURE__ */ jsxDEV(Component, {
      ref,
      size,
      trigger,
      variant: variant ?? "outline",
      strokeWidth: strokeWidth ?? 1.75,
      focusable: "false",
      className: cn2("poetic-icon poetic-icon-line shrink-0", className),
      ...props
    }, undefined, false, undefined, this);
  }
  return /* @__PURE__ */ jsxDEV(Component, {
    ref,
    size,
    trigger,
    ...variant !== undefined ? { variant } : {},
    focusable: "false",
    className: cn2("poetic-icon poetic-icon-layered shrink-0", className),
    ...props
  }, undefined, false, undefined, this);
});

// src/components/badge.tsx
import { jsxDEV as jsxDEV2 } from "react/jsx-dev-runtime";
var TONE_CLASSES = {
  neutral: "border-border bg-well text-ink-muted",
  inverted: "border-transparent bg-primary-fg/18 text-primary-fg",
  accent: "border-accent-edge/70 bg-accent-soft text-accent-ink",
  success: "border-success-edge/70 bg-success-soft text-success-ink",
  warning: "border-warning-edge/70 bg-warning-soft text-warning-ink",
  danger: "border-danger-edge/70 bg-danger-soft text-danger-ink",
  info: "border-info-edge/70 bg-info-soft text-info-ink"
};
var SIZE_CLASSES = {
  xs: "h-[18px] px-2 text-[10.5px]",
  sm: "h-5 px-2 text-[11.5px]"
};
function Badge2({
  tone = "neutral",
  size = "sm",
  mono = false,
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxDEV2("span", {
    "data-tone": tone,
    className: cn2("inline-flex items-center gap-1 rounded-full border font-medium leading-none whitespace-nowrap", TONE_CLASSES[tone], SIZE_CLASSES[size], mono && "font-mono tabular-nums", className),
    ...props,
    children
  }, undefined, false, undefined, this);
}

// src/components/button.tsx
import { Button as SdkButton } from "@ui-sdk/react/button";
import { jsxDEV as jsxDEV3 } from "react/jsx-dev-runtime";
"use client";
var WELL = "border-transparent bg-well text-ink hover:bg-well-focus";
var VARIANT_CLASSES = {
  primary: "border-transparent bg-primary text-primary-fg hover:bg-primary-hover",
  accent: "border-transparent bg-accent text-accent-fg hover:bg-accent-hover",
  secondary: WELL,
  outline: "poetic-control",
  ghost: "border-transparent bg-transparent text-ink-muted hover:bg-well hover:text-ink",
  pill: WELL,
  success: "border-transparent bg-success-solid text-success-fg hover:bg-success-hover",
  danger: "border-transparent bg-danger-solid text-danger-fg hover:bg-danger-hover",
  warning: "border-transparent bg-warning-solid text-warning-fg hover:bg-warning-hover",
  info: "border-transparent bg-info-solid text-info-fg hover:bg-info-hover"
};
var SIZE_CLASSES2 = {
  xs: "min-h-7 gap-1.5 rounded-[7px] px-2.5 text-[12px]",
  sm: "min-h-8 gap-1.5 rounded-[8px] px-3 text-[13px]",
  md: "min-h-9 gap-2 rounded-[9px] px-3.5 text-[13.5px]",
  lg: "min-h-10 gap-2 rounded-[10px] px-4 text-[14.5px]"
};
function Button2({
  variant = "outline",
  size = "sm",
  material: _material,
  staticPress = false,
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxDEV3(SdkButton, {
    className: cn2("inline-flex shrink-0 cursor-pointer items-center justify-center border font-medium tracking-[-0.01em] whitespace-nowrap transition-[color,background-color,border-color,scale,opacity] duration-200 ease-(--poetic-ease) select-none data-disabled:cursor-not-allowed data-disabled:opacity-45 data-pending:cursor-wait data-pending:opacity-75", !staticPress && "will-change-[scale] enabled:active:scale-(--poetic-press-scale) enabled:active:duration-100 motion-reduce:active:scale-100", VARIANT_CLASSES[variant], variant === "pill" && "rounded-full!", SIZE_CLASSES2[size], className),
    ...props,
    children
  }, undefined, false, undefined, this);
}

// src/components/dialog.tsx
import {
  Dialog as SdkDialog,
  DialogBackdrop as SdkDialogBackdrop,
  DialogClose as SdkDialogClose,
  DialogContent as SdkDialogContent,
  DialogDescription as SdkDialogDescription,
  DialogShortcut as SdkDialogShortcut,
  DialogTitle as SdkDialogTitle,
  DialogTrigger as SdkDialogTrigger
} from "@ui-sdk/react/dialog";
import { jsxDEV as jsxDEV4 } from "react/jsx-dev-runtime";
"use client";
function DialogBackdrop2({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV4(SdkDialogBackdrop, {
    className: cn2("fixed inset-0 bg-backdrop backdrop-blur-[8px]", className),
    ...props
  }, undefined, false, undefined, this);
}
function DialogContent2({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV4(SdkDialogContent, {
    className: cn2("fixed top-1/2 left-1/2 max-h-[85vh] w-[min(92vw,32rem)] -translate-x-1/2 -translate-y-1/2 overscroll-contain overflow-y-auto rounded-[22px] border border-border bg-overlay p-7 text-ink shadow-overlay", className),
    ...props
  }, undefined, false, undefined, this);
}
function DialogTitle2({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV4(SdkDialogTitle, {
    className: cn2("text-[15px] font-semibold tracking-[-0.015em] text-ink", className),
    ...props
  }, undefined, false, undefined, this);
}
function DialogDescription2({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV4(SdkDialogDescription, {
    className: cn2("mt-1.5 text-[13px] leading-relaxed text-ink-muted", className),
    ...props
  }, undefined, false, undefined, this);
}

// src/components/kbd.tsx
import { jsxDEV as jsxDEV5 } from "react/jsx-dev-runtime";
var TONE_CLASSES2 = {
  default: "border-border bg-surface-subtle text-ink-muted",
  inverted: "border-transparent bg-[color-mix(in_srgb,currentColor_18%,transparent)] text-inherit"
};
function Kbd2({ tone = "default", className, ...props }) {
  return /* @__PURE__ */ jsxDEV5("kbd", {
    className: cn2("inline-flex min-h-4.5 min-w-4.5 items-center justify-center rounded-[5px] border px-1.5 py-0.5 font-mono text-[10px] font-medium leading-none", TONE_CLASSES2[tone], className),
    ...props
  }, undefined, false, undefined, this);
}

export { ICON_NAMES2, Icon2, Badge2, Button2, SdkDialog, SdkDialogClose, SdkDialogShortcut, SdkDialogTrigger, DialogBackdrop2, DialogContent2, DialogTitle2, DialogDescription2, Kbd2 };
