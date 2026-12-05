'use client';
import {
  cn2
} from "./chunk-8f5m16cv.js";
import {
  getThresholdMap2,
  thresholdAt2,
  isInked2,
  usePrefersReducedMotion2
} from "./chunk-djktz88s.js";

// src/components/account-menu.tsx
import { PopoverContent as SdkPopoverContent2 } from "@ui-sdk/react/popover";
import { Fragment as Fragment2, useCallback, useRef as useRef2, useState } from "react";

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
var ICON_NAMES = Object.keys(ICON_REGISTRY);
var Icon = forwardRef(function Icon({ name, size = 16, trigger = "none", variant, strokeWidth, className, ...props }, ref) {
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

// src/components/popover.tsx
import {
  Popover as SdkPopover,
  PopoverArrow as SdkPopoverArrow,
  PopoverClose as SdkPopoverClose,
  PopoverContent as SdkPopoverContent,
  PopoverDescription as SdkPopoverDescription,
  PopoverTitle as SdkPopoverTitle,
  PopoverTrigger as SdkPopoverTrigger
} from "@ui-sdk/react/popover";

// src/components/popup-bubble.tsx
import { useLayoutEffect, useRef } from "react";

// src/lib/bubble-path.ts
var fmt = (n) => Number(n.toFixed(2));
function beakSegments(sx, sy, tx, ty, nx, ny, hw, ah) {
  const pt = (along, out) => `${fmt(sx + tx * along + nx * out)} ${fmt(sy + ty * along + ny * out)}`;
  return [
    `C ${pt(-0.65 * hw, 0)} ${pt(-0.48 * hw, 0.22 * ah)} ${pt(-0.145 * hw, 0.84 * ah)}`,
    `C ${pt(-0.068 * hw, ah)} ${pt(0.068 * hw, ah)} ${pt(0.145 * hw, 0.84 * ah)}`,
    `C ${pt(0.48 * hw, 0.22 * ah)} ${pt(0.65 * hw, 0)} ${pt(hw, 0)}`
  ].join(" ");
}
function buildBubblePath({
  width,
  height,
  radius,
  side = "top",
  arrow = true,
  arrowOffset,
  arrowWidth = 20,
  arrowHeight = 6.5
}) {
  const w = Math.max(0, width);
  const h = Math.max(0, height);
  if (w === 0 || h === 0)
    return "";
  const r = Math.min(Math.max(0, radius), w / 2, h / 2);
  const isVertical = side === "top" || side === "bottom";
  const edgeLen = isVertical ? w : h;
  const avail = Math.max(0, edgeLen - 2 * r);
  const effW = arrow && arrowHeight > 0 ? Math.min(Math.max(0, arrowWidth), avail) : 0;
  const hasBeak = effW >= 2;
  const hw = effW / 2;
  const ah = hasBeak ? Math.min(arrowHeight, arrowHeight * (effW / Math.max(arrowWidth, 1))) : 0;
  const rawCenter = arrowOffset !== undefined && Number.isFinite(arrowOffset) ? arrowOffset : edgeLen / 2;
  const center = hasBeak ? Math.min(Math.max(rawCenter, r + hw), edgeLen - r - hw) : edgeLen / 2;
  const parts = [`M ${fmt(r)} 0`];
  if (hasBeak && side === "bottom") {
    parts.push(`L ${fmt(center - hw)} 0`);
    parts.push(beakSegments(center, 0, 1, 0, 0, -1, hw, ah));
  }
  parts.push(`L ${fmt(w - r)} 0`);
  if (r > 0)
    parts.push(`A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(w)} ${fmt(r)}`);
  if (hasBeak && side === "left") {
    parts.push(`L ${fmt(w)} ${fmt(center - hw)}`);
    parts.push(beakSegments(w, center, 0, 1, 1, 0, hw, ah));
  }
  parts.push(`L ${fmt(w)} ${fmt(h - r)}`);
  if (r > 0)
    parts.push(`A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(w - r)} ${fmt(h)}`);
  if (hasBeak && side === "top") {
    parts.push(`L ${fmt(center + hw)} ${fmt(h)}`);
    parts.push(beakSegments(center, h, -1, 0, 0, 1, hw, ah));
  }
  parts.push(`L ${fmt(r)} ${fmt(h)}`);
  if (r > 0)
    parts.push(`A ${fmt(r)} ${fmt(r)} 0 0 1 0 ${fmt(h - r)}`);
  if (hasBeak && side === "right") {
    parts.push(`L 0 ${fmt(center + hw)}`);
    parts.push(beakSegments(0, center, 0, -1, -1, 0, hw, ah));
  }
  parts.push(`L 0 ${fmt(r)}`);
  if (r > 0)
    parts.push(`A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(r)} 0`);
  parts.push("Z");
  return parts.join(" ");
}

// src/components/popup-bubble.tsx
import { jsxDEV as jsxDEV2 } from "react/jsx-dev-runtime";
"use client";
var PRESETS = {
  overlay: { arrowWidth: 20, arrowHeight: 6.5 },
  tooltip: { arrowWidth: 14, arrowHeight: 5 }
};
function parseSide(value) {
  if (value === "bottom" || value === "left" || value === "right")
    return value;
  return "top";
}
function parseOffset(raw, edgeLength) {
  const trimmed = raw.trim();
  if (!trimmed)
    return;
  if (trimmed.endsWith("%")) {
    const pct = Number.parseFloat(trimmed);
    return Number.isFinite(pct) ? pct / 100 * edgeLength : undefined;
  }
  const px = Number.parseFloat(trimmed);
  return Number.isFinite(px) ? px : undefined;
}
function PopupBubble({
  tone = "overlay",
  arrow = true,
  arrowWidth,
  arrowHeight
}) {
  const svgRef = useRef(null);
  const pathRef = useRef(null);
  const preset = PRESETS[tone];
  const resolvedArrowWidth = arrowWidth ?? preset.arrowWidth;
  const resolvedArrowHeight = arrowHeight ?? preset.arrowHeight;
  useLayoutEffect(() => {
    const svg = svgRef.current;
    const path = pathRef.current;
    const parent = svg?.parentElement;
    if (!svg || !path || !parent)
      return;
    const sync = () => {
      const width = parent.clientWidth || parent.offsetWidth;
      const height = parent.clientHeight || parent.offsetHeight;
      if (width === 0 || height === 0)
        return;
      const side = parseSide(parent.getAttribute("data-side"));
      const edgeLength = side === "top" || side === "bottom" ? width : height;
      const computed = getComputedStyle(parent);
      const radius = Number.parseFloat(computed.borderTopLeftRadius) || 0;
      const rawOffset = parent.style.getPropertyValue("--poetic-group-arrow-pos") || parent.style.getPropertyValue("--arrow-offset") || computed.getPropertyValue("--arrow-offset");
      const arrowOffset = parseOffset(rawOffset, edgeLength);
      const d = buildBubblePath({
        width,
        height,
        radius,
        side,
        arrow,
        arrowOffset,
        arrowWidth: resolvedArrowWidth,
        arrowHeight: resolvedArrowHeight
      });
      svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
      path.setAttribute("d", d);
    };
    sync();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(sync) : null;
    ro?.observe(parent);
    const mo = typeof MutationObserver !== "undefined" ? new MutationObserver(sync) : null;
    mo?.observe(parent, {
      attributes: true,
      attributeFilter: ["data-side", "style", "class"]
    });
    return () => {
      ro?.disconnect();
      mo?.disconnect();
    };
  }, [arrow, resolvedArrowWidth, resolvedArrowHeight]);
  return /* @__PURE__ */ jsxDEV2("svg", {
    ref: svgRef,
    "aria-hidden": "true",
    "data-slot": "popup-bubble",
    "data-tone": tone,
    "data-arrow": arrow ? "" : undefined,
    className: "poetic-popup-bubble pointer-events-none absolute inset-0 -z-10 h-full w-full overflow-visible",
    children: /* @__PURE__ */ jsxDEV2("path", {
      ref: pathRef,
      vectorEffect: "non-scaling-stroke"
    }, undefined, false, undefined, this)
  }, undefined, false, undefined, this);
}

// src/components/popover.tsx
import { jsxDEV as jsxDEV3, Fragment } from "react/jsx-dev-runtime";
"use client";
function PopoverArrow({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV3(SdkPopoverArrow, {
    className: cn2(className),
    ...props
  }, undefined, false, undefined, this);
}
function PopoverContent({
  className,
  arrow = true,
  sideOffset,
  collisionPadding = 12,
  arrowPadding = 12,
  children,
  ...props
}) {
  const resolvedSideOffset = sideOffset ?? (arrow ? 10 : 6);
  return /* @__PURE__ */ jsxDEV3(SdkPopoverContent, {
    sideOffset: resolvedSideOffset,
    collisionPadding,
    arrowPadding,
    className: cn2("isolate z-50 w-72 overflow-visible overscroll-contain rounded-[14px] border border-transparent bg-transparent p-4 text-ink", className),
    ...props,
    children: typeof children === "function" ? (state) => /* @__PURE__ */ jsxDEV3(Fragment, {
      children: [
        /* @__PURE__ */ jsxDEV3(PopupBubble, {
          tone: "overlay",
          arrow
        }, undefined, false, undefined, this),
        children(state)
      ]
    }, undefined, true, undefined, this) : /* @__PURE__ */ jsxDEV3(Fragment, {
      children: [
        /* @__PURE__ */ jsxDEV3(PopupBubble, {
          tone: "overlay",
          arrow
        }, undefined, false, undefined, this),
        children
      ]
    }, undefined, true, undefined, this)
  }, undefined, false, undefined, this);
}
function PopoverTitle({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV3(SdkPopoverTitle, {
    className: cn2("text-sm font-medium tracking-[-0.01em] text-ink", className),
    ...props
  }, undefined, false, undefined, this);
}
function PopoverDescription({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV3(SdkPopoverDescription, {
    className: cn2("mt-1 text-xs leading-relaxed text-ink-muted", className),
    ...props
  }, undefined, false, undefined, this);
}

// src/components/separator.tsx
import { Separator as SdkSeparator } from "@ui-sdk/react/separator";
import { jsxDEV as jsxDEV4 } from "react/jsx-dev-runtime";
"use client";
function Separator({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV4(SdkSeparator, {
    className: cn2("shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-4 data-[orientation=vertical]:w-px", className),
    ...props
  }, undefined, false, undefined, this);
}

// src/components/account-menu.tsx
import { jsxDEV as jsxDEV5 } from "react/jsx-dev-runtime";
"use client";
var WORKSPACES = [
  { id: "personal", label: "Personal" },
  { id: "studio", label: "Studio" },
  { id: "team", label: "Team" }
];
function AccountMenu({
  initial = "J",
  trigger,
  triggerTestId,
  userLabel = "Account menu",
  sections,
  workspace: controlledWs,
  defaultWorkspace = "personal",
  onWorkspaceChange,
  onAction,
  open: controlledOpen,
  defaultOpen,
  onOpenChange,
  side = "bottom",
  align = "end",
  disabled = false,
  className,
  contentClassName
}) {
  const [uncontrolledWs, setUncontrolledWs] = useState(defaultWorkspace);
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen ?? false);
  const groupRef = useRef2(null);
  const [rect, setRect] = useState({ top: 0, height: 0, visible: false, instant: true });
  const workspace = controlledWs ?? uncontrolledWs;
  const isOpen = controlledOpen ?? uncontrolledOpen;
  const handleOpen = (next) => {
    if (controlledOpen === undefined)
      setUncontrolledOpen(next);
    onOpenChange?.(next);
  };
  const selectWs = (next) => {
    if (controlledWs === undefined)
      setUncontrolledWs(next);
    onWorkspaceChange?.(next);
  };
  const triggerAction = (action) => {
    onAction?.(action);
    handleOpen(false);
  };
  const moveTo = useCallback((el) => {
    const group = groupRef.current;
    if (!group)
      return;
    let top = 0, height = el.offsetHeight;
    if (height > 0) {
      let node = el;
      while (node && node !== group) {
        top += node.offsetTop;
        node = node.offsetParent;
      }
    } else {
      const gb = group.getBoundingClientRect(), ib = el.getBoundingClientRect();
      top = ib.top - gb.top;
      height = ib.height;
    }
    setRect((p) => ({ top, height, visible: true, instant: !p.visible }));
  }, []);
  const hide = useCallback(() => setRect((p) => p.visible ? { ...p, visible: false } : p), []);
  const resolvedSections = sections ?? [
    { id: "workspaces", items: WORKSPACES.map((w) => ({ id: w.id, label: w.label, checked: workspace === w.id, closeOnSelect: false, onSelect: () => selectWs(w.id) })) },
    { id: "account", items: [{ id: "profile", label: "Profile", onSelect: () => triggerAction("profile") }, { id: "preferences", label: "Preferences", onSelect: () => triggerAction("preferences") }] },
    { id: "session", items: [{ id: "billing", label: "Billing", onSelect: () => triggerAction("billing") }, { id: "help", label: "Help", onSelect: () => triggerAction("help") }, { id: "signout", label: "Sign out", onSelect: () => triggerAction("signout") }] }
  ];
  const visibleSections = resolvedSections.filter((s) => s.items.length > 0);
  return /* @__PURE__ */ jsxDEV5(SdkPopover, {
    open: isOpen,
    onOpenChange: handleOpen,
    children: [
      /* @__PURE__ */ jsxDEV5(SdkPopoverTrigger, {
        disabled,
        "aria-label": userLabel,
        "data-testid": triggerTestId,
        className: cn2("group relative inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-transparent bg-surface p-[2.5px] shadow-control transition-[box-shadow,scale] duration-200 ease-(--poetic-ease) will-change-[scale] select-none hover:shadow-control-hover enabled:active:scale-(--poetic-press-scale) enabled:active:duration-75 motion-reduce:active:scale-100 data-open:shadow-[0_0_0_1.5px_var(--poetic-ink),0_1px_2px_0_oklch(0_0_0/0.10)] data-disabled:cursor-not-allowed data-disabled:opacity-50", className),
        children: trigger ?? /* @__PURE__ */ jsxDEV5("span", {
          className: "inline-flex h-full w-full items-center justify-center rounded-full bg-well text-xs font-semibold leading-none text-ink transition-colors duration-150 group-hover:bg-well-focus",
          children: initial
        }, undefined, false, undefined, this)
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV5(SdkPopoverContent2, {
        "data-account-menu": "",
        side,
        align,
        sideOffset: 10,
        alignOffset: align === "center" ? 0 : -12,
        collisionPadding: 12,
        arrowPadding: 16,
        className: cn2("isolate z-50 w-52 overflow-visible rounded-2xl border border-transparent bg-transparent p-0 text-ink", contentClassName),
        children: [
          /* @__PURE__ */ jsxDEV5(PopupBubble, {
            tone: "overlay"
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV5(PopoverTitle, {
            className: "sr-only",
            children: userLabel
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV5("div", {
            className: "max-h-(--available-height) overscroll-contain overflow-x-hidden overflow-y-auto rounded-[inherit]",
            children: /* @__PURE__ */ jsxDEV5("div", {
              ref: groupRef,
              onPointerLeave: hide,
              onBlur: (e) => {
                if (!e.currentTarget.contains(e.relatedTarget))
                  hide();
              },
              className: "relative",
              children: [
                /* @__PURE__ */ jsxDEV5("div", {
                  "aria-hidden": "true",
                  "data-visible": rect.visible ? "" : undefined,
                  "data-instant": rect.instant ? "" : undefined,
                  className: "poetic-account-hover-pill pointer-events-none absolute inset-x-1 top-0 z-[1] rounded-xl bg-ink/[0.06]",
                  style: { transform: `translateY(${rect.top}px)`, height: `${rect.height}px`, opacity: rect.visible ? 1 : 0 }
                }, undefined, false, undefined, this),
                visibleSections.map((section, idx) => /* @__PURE__ */ jsxDEV5(Fragment2, {
                  children: [
                    idx > 0 && /* @__PURE__ */ jsxDEV5(Separator, {
                      className: "relative z-0"
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV5("div", {
                      className: "flex flex-col p-1",
                      children: section.items.map((item) => /* @__PURE__ */ jsxDEV5("button", {
                        type: "button",
                        disabled: item.disabled,
                        "aria-pressed": item.checked !== undefined ? item.checked : undefined,
                        "data-testid": item.testId,
                        onPointerEnter: (e) => {
                          if (!item.disabled)
                            moveTo(e.currentTarget);
                        },
                        onFocus: (e) => {
                          if (!item.disabled)
                            moveTo(e.currentTarget);
                        },
                        onClick: () => {
                          item.onSelect?.();
                          if (item.closeOnSelect !== false)
                            handleOpen(false);
                        },
                        className: cn2("relative z-10 flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-left text-[13px] font-normal tracking-[-0.01em] text-ink transition-transform duration-150 ease-out select-none active:scale-(--poetic-press-scale) motion-reduce:active:scale-100 disabled:cursor-not-allowed disabled:opacity-40", item.tone === "danger" && "text-danger-ink"),
                        children: [
                          item.description ? /* @__PURE__ */ jsxDEV5("span", {
                            className: "flex min-w-0 flex-1 flex-col",
                            children: [
                              /* @__PURE__ */ jsxDEV5("span", {
                                className: "truncate",
                                children: item.label
                              }, undefined, false, undefined, this),
                              /* @__PURE__ */ jsxDEV5("span", {
                                className: "truncate text-[11px] leading-tight text-ink-muted",
                                children: item.description
                              }, undefined, false, undefined, this)
                            ]
                          }, undefined, true, undefined, this) : /* @__PURE__ */ jsxDEV5("span", {
                            children: item.label
                          }, undefined, false, undefined, this),
                          item.trailing,
                          item.checked !== undefined && /* @__PURE__ */ jsxDEV5(Icon, {
                            name: "checkmark",
                            size: 14,
                            "data-checked": item.checked ? "" : undefined,
                            className: cn2("poetic-account-check ml-auto text-ink", item.checked ? "opacity-100 scale-100" : "pointer-events-none opacity-0 scale-50")
                          }, undefined, false, undefined, this)
                        ]
                      }, item.id, true, undefined, this))
                    }, undefined, false, undefined, this)
                  ]
                }, section.id ?? idx, true, undefined, this))
              ]
            }, undefined, true, undefined, this)
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
// src/components/alert-dialog.tsx
import {
  AlertDialog as SdkAlertDialog,
  AlertDialogBackdrop as SdkAlertDialogBackdrop,
  AlertDialogClose as SdkAlertDialogClose,
  AlertDialogContent as SdkAlertDialogContent,
  AlertDialogDescription as SdkAlertDialogDescription,
  AlertDialogShortcut as SdkAlertDialogShortcut,
  AlertDialogTitle as SdkAlertDialogTitle,
  AlertDialogTrigger as SdkAlertDialogTrigger,
  confirm,
  createAlertDialogController,
  createConfirm
} from "@ui-sdk/react/alert-dialog";

// src/lib/dew.tsx
import { jsxDEV as jsxDEV6, Fragment as Fragment3 } from "react/jsx-dev-runtime";
"use client";
function DewLayers() {
  return /* @__PURE__ */ jsxDEV6(Fragment3, {
    children: [
      /* @__PURE__ */ jsxDEV6("span", {
        className: "poetic-dew-l poetic-dew-face",
        "aria-hidden": "true"
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV6("span", {
        className: "poetic-dew-l poetic-dew-glass",
        "aria-hidden": "true"
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV6("span", {
        className: "poetic-dew-l poetic-dew-gloss",
        "aria-hidden": "true"
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV6("span", {
        className: "poetic-dew-l poetic-dew-sink",
        "aria-hidden": "true"
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}

// src/components/alert-dialog.tsx
import { jsxDEV as jsxDEV7, Fragment as Fragment4 } from "react/jsx-dev-runtime";
"use client";
function AlertDialogBackdrop({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV7(SdkAlertDialogBackdrop, {
    className: cn2("fixed inset-0 bg-backdrop backdrop-blur-[2px]", className),
    ...props
  }, undefined, false, undefined, this);
}
function AlertDialogContent({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV7(SdkAlertDialogContent, {
    className: cn2("fixed top-1/2 left-1/2 max-h-[85vh] w-[min(92vw,26rem)] -translate-x-1/2 -translate-y-1/2 overscroll-contain overflow-y-auto rounded-[20px] border-0 bg-overlay p-5 text-ink shadow-overlay", className),
    ...props
  }, undefined, false, undefined, this);
}
function AlertDialogTitle({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV7(SdkAlertDialogTitle, {
    className: cn2("text-[15px] font-semibold tracking-[-0.015em] text-ink", className),
    ...props
  }, undefined, false, undefined, this);
}
function AlertDialogDescription({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV7(SdkAlertDialogDescription, {
    className: cn2("mt-1.5 text-[13px] leading-relaxed text-ink-muted", className),
    ...props
  }, undefined, false, undefined, this);
}
var BTN_CLS = "inline-flex min-h-9 cursor-pointer items-center justify-center rounded-[11px] px-3.5 text-[13.5px] font-medium tracking-[-0.01em] transition-[background-color,box-shadow,scale] duration-150 ease-out enabled:active:scale-(--poetic-press-scale) enabled:active:duration-100 motion-reduce:active:scale-100 disabled:cursor-not-allowed disabled:opacity-45";
function ConfirmDialog({
  open,
  defaultOpen,
  onOpenChange,
  trigger,
  title,
  description,
  children,
  cancelLabel = "Cancel",
  confirmLabel = "Confirm",
  tone = "danger",
  pending = false,
  confirmDisabled = false,
  onConfirm,
  className
}) {
  return /* @__PURE__ */ jsxDEV7(SdkAlertDialog, {
    ...open !== undefined ? { open } : {},
    ...defaultOpen !== undefined ? { defaultOpen } : {},
    onOpenChange: (next) => onOpenChange?.(next),
    children: [
      trigger && /* @__PURE__ */ jsxDEV7(SdkAlertDialogTrigger, {
        render: /* @__PURE__ */ jsxDEV7("span", {
          className: "inline-flex"
        }, undefined, false, undefined, this),
        children: trigger
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV7(AlertDialogBackdrop, {}, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV7(AlertDialogContent, {
        className,
        children: [
          /* @__PURE__ */ jsxDEV7(AlertDialogTitle, {
            children: title
          }, undefined, false, undefined, this),
          description && /* @__PURE__ */ jsxDEV7(AlertDialogDescription, {
            children: description
          }, undefined, false, undefined, this),
          children && /* @__PURE__ */ jsxDEV7("div", {
            className: "mt-4",
            children
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV7("div", {
            className: "mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
            children: [
              /* @__PURE__ */ jsxDEV7(SdkAlertDialogClose, {
                disabled: pending,
                className: cn2("poetic-tl-secondary", BTN_CLS),
                children: cancelLabel
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV7(SdkAlertDialogClose, {
                value: "confirm",
                disabled: pending || confirmDisabled,
                action: () => onConfirm(),
                "data-dew-tone": tone === "danger" ? "danger" : undefined,
                "data-dew-interactive": tone === "danger" ? "" : undefined,
                className: cn2(BTN_CLS, tone === "danger" ? "poetic-dew border border-transparent" : "poetic-tl-primary"),
                children: tone === "danger" ? /* @__PURE__ */ jsxDEV7(Fragment4, {
                  children: [
                    /* @__PURE__ */ jsxDEV7(DewLayers, {}, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV7("span", {
                      className: "poetic-dew-ink",
                      children: confirmLabel
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this) : confirmLabel
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this)
        ]
      }, undefined, true, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
// src/components/avatar.tsx
import {
  Avatar as SdkAvatar,
  AvatarFallback as SdkAvatarFallback,
  AvatarImage as SdkAvatarImage
} from "@ui-sdk/react/avatar";
import { jsxDEV as jsxDEV8, Fragment as Fragment5 } from "react/jsx-dev-runtime";
"use client";
var AVATAR_SIZES = {
  xs: "h-6 w-6 text-[10px]",
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-12 w-12 text-base"
};
var DETERMINISTIC_TONES = [
  "bg-well text-ink",
  "bg-info-soft text-info-ink",
  "bg-success-soft text-success-ink",
  "bg-warning-soft text-warning-ink",
  "bg-danger-soft text-danger-ink"
];
var DETERMINISTIC_DEW_TONES = [
  "white",
  "info",
  "success",
  "warning",
  "danger"
];
function avatarInitials(name) {
  if (!name)
    return "?";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0)
    return "?";
  if (parts.length === 1)
    return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
}
function hashSeed(seed) {
  let hash = 0;
  for (let i = 0;i < seed.length; i += 1) {
    hash = hash * 31 + seed.charCodeAt(i) | 0;
  }
  return Math.abs(hash);
}
function avatarToneClass(seed) {
  if (!seed)
    return DETERMINISTIC_TONES[0];
  return DETERMINISTIC_TONES[hashSeed(seed) % DETERMINISTIC_TONES.length];
}
function Avatar({
  src,
  alt,
  name,
  initials,
  size = "sm",
  tone,
  deterministicColor = true,
  className,
  children,
  ...props
}) {
  const label = alt ?? name ?? "";
  const resolvedInitials = initials ?? avatarInitials(name ?? alt);
  const seed = name ?? alt ?? initials;
  const resolvedTone = tone ?? (deterministicColor && seed ? DETERMINISTIC_DEW_TONES[hashSeed(seed) % DETERMINISTIC_DEW_TONES.length] : "white");
  return /* @__PURE__ */ jsxDEV8(SdkAvatar, {
    "data-dew-tone": resolvedTone,
    className: cn2("poetic-dew relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full select-none [--poetic-dew-drop:transparent]", AVATAR_SIZES[size], className),
    ...props,
    children: [
      /* @__PURE__ */ jsxDEV8(DewLayers, {}, undefined, false, undefined, this),
      children ?? /* @__PURE__ */ jsxDEV8(Fragment5, {
        children: [
          src && /* @__PURE__ */ jsxDEV8(AvatarImage, {
            src,
            alt: label
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV8(AvatarFallback, {
            className: "poetic-dew-ink bg-transparent text-inherit",
            children: [
              /* @__PURE__ */ jsxDEV8("span", {
                "aria-hidden": "true",
                children: resolvedInitials
              }, undefined, false, undefined, this),
              label && /* @__PURE__ */ jsxDEV8("span", {
                className: "sr-only",
                children: label
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this)
        ]
      }, undefined, true, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
function AvatarImage({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV8(SdkAvatarImage, {
    className: cn2("h-full w-full rounded-full object-cover", className),
    ...props
  }, undefined, false, undefined, this);
}
function AvatarFallback({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV8(SdkAvatarFallback, {
    className: cn2("inline-flex h-full w-full items-center justify-center rounded-full bg-well font-semibold leading-none tracking-[-0.01em] text-ink", className),
    ...props
  }, undefined, false, undefined, this);
}
// src/components/badge.tsx
import { jsxDEV as jsxDEV9 } from "react/jsx-dev-runtime";
var DEW_TONE = {
  neutral: "white",
  success: "success",
  warning: "warning",
  danger: "danger",
  info: "info",
  accent: "accent"
};
var SIZE_CLASSES = {
  xs: "h-[18px] px-2 text-[10.5px]",
  sm: "h-5 px-2 text-[11.5px]"
};
function Badge({
  tone = "neutral",
  size = "sm",
  mono = false,
  className,
  children,
  ...props
}) {
  const dewTone = DEW_TONE[tone];
  if (!dewTone) {
    return /* @__PURE__ */ jsxDEV9("span", {
      className: cn2("inline-flex items-center gap-1 rounded-full bg-primary-fg/18 font-semibold leading-none whitespace-nowrap text-primary-fg", SIZE_CLASSES[size], mono ? "font-mono font-medium tabular-nums" : "poetic-playful", className),
      ...props,
      children
    }, undefined, false, undefined, this);
  }
  return /* @__PURE__ */ jsxDEV9("span", {
    "data-dew-tone": dewTone,
    className: cn2("poetic-dew inline-flex items-center gap-1 rounded-full font-semibold leading-none whitespace-nowrap [--poetic-dew-drop:transparent] [--poetic-dew-gloss-inset:1px_4px_50%_4px]", tone === "neutral" && "[--poetic-dew-ink:var(--poetic-ink-muted)]", SIZE_CLASSES[size], mono ? "font-mono font-medium tabular-nums" : "poetic-playful", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxDEV9(DewLayers, {}, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV9("span", {
        className: "poetic-dew-ink",
        children
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
// src/components/brand.tsx
import { jsxDEV as jsxDEV10 } from "react/jsx-dev-runtime";
var POETIC_MARK_VIEWBOX = "0 0 164.706 92.109";
var POETIC_MARK_PATH = "M141.925 0H25.6102C11.7782 0 1.04785 11.6524 1.04785 25.736V45.017C16.0954 29.0054 35.5022 19.1343 54.6994 19.1343C70.7949 19.2601 82.6569 25.1492 92.9261 31.5412C103.216 38.1219 116.378 44.8703 131.865 44.996C149.512 44.996 164.706 34.8316 164.706 21.5444C164.706 9.68242 153.724 0 141.925 0ZM164.706 45.017C149.491 61.9088 131.446 70.0194 113.402 70.0404C97.6207 69.8727 86.094 63.6902 75.8457 57.7592C64.5495 51.0737 51.43 45.6247 36.9902 45.6038C17.4787 45.7086 0 56.7952 0 70.2709C0 82.3844 11.883 92.1088 23.6821 92.1088H140.793C153.913 92.1088 164.706 81.0851 164.706 69.4536V45.017Z";
var POETIC_APP_ICON_VIEWBOX = "84.75 92.94 342.5 326.12";
var POETIC_APP_ICON_PATH = "M364.973 92.9444H146.787C112.554 92.9444 84.7864 120.431 84.7864 155.11V240.158C107.732 198.115 151.946 172.882 193.605 172.882C229.802 172.882 255.323 188.957 277.554 206.668C300.005 224.701 327.244 241.882 356.214 241.882C398.298 241.882 427.248 207.403 427.248 179.999V155.13C427.248 120.444 399.15 92.965 364.918 92.965L364.973 92.9444ZM326.502 306.164C294.234 305.755 269.324 289.518 246.399 273.12C221.737 255.492 193.68 239.746 161.9 239.746C115.927 239.746 84.752 275.043 84.752 300.606V347.678C84.752 388.004 117.638 419.056 152.928 419.056H358.336C396.21 419.056 427.241 386.582 427.241 347.678V238.241C405.443 282.002 363.805 306.583 326.46 306.136L326.502 306.164Z";
var POETIC_WORDMARK_VIEWBOX = "0 0 446 129";
var POETIC_WORDMARK_PATH = "M62.78 0.0039978H1.15V2.82001C7.87 3.78001 13.63 6.72401 13.63 13.12V112.58C13.63 120.388 6.462 123.91 0 124.68V127.624H53.82V124.68C46.844 123.912 39.36 120.2 39.36 112.58V73.73H58.82C90.12 73.73 108.16 56.64 108.16 35.07C108.16 13.5 89.28 0 62.78 0V0.0039978ZM49.6 68.864H39.36V5.37401H52.35C70.53 5.37401 78.85 18.044 78.85 35.714C78.85 56.574 67.33 68.864 49.6 68.864ZM172.75 88.804C164.302 102.694 155.09 120.104 140.62 120.104C126.03 119.592 116.11 102.564 116.11 84.004C116.11 64.484 125.502 52.9171 138.108 52.9171C152.318 52.9171 163.72 67.304 174.73 84.454C187.59 106.024 203.85 128.994 229.19 128.994C247.24 128.994 262.6 115.494 267.78 102.174L264.068 100.318C258.18 108.83 248.008 114.208 237.888 114.208C219.648 114.208 207.808 99.938 198.718 85.148C185.658 62.878 169.088 44.448 142.398 44.448C115.778 44.448 92.0278 65.188 92.0278 89.568C92.0278 113.248 114.168 128.868 138.108 128.868C157.948 128.868 173.688 117.478 183.288 104.808C179.64 99.56 175.992 93.928 172.728 88.808L172.75 88.804ZM230.05 44.4039C212.64 44.4039 198.69 54.3879 189.92 66.1639C193.824 70.9639 197.472 76.5339 200.54 81.2639C207.068 66.0939 214.851 52.9171 228.611 52.9171C241.791 52.9171 249.5 64.3039 249.76 78.3239H233.06C220.52 78.3239 209.19 80.3719 202.15 84.2119L205.798 89.2679C212.518 86.1959 222.118 85.1079 231.458 85.1079H272.288C274.656 61.4879 254.238 44.4079 230.048 44.4079L230.05 44.4039ZM325.25 109.704C322.114 114.632 317.506 117.384 312.51 117.384C305.342 117.384 301.05 111.88 301.05 102.724V50.4339H322.43V45.3139H301.05V17.924H295.61C294.33 17.924 293.562 18.8839 293.114 20.2279C289.018 34.1779 278.264 43.6479 266.424 45.3179V50.4379H277.044C277.812 50.4379 278.196 50.8859 278.196 51.6539V101.954C278.196 119.684 289.776 128.964 302.136 128.964C313.596 128.964 324.026 121.028 327.866 111.424L325.242 109.696L325.25 109.704ZM346.35 36.174C354.457 36.174 361.03 29.9194 361.03 22.204C361.03 14.4886 354.457 8.23401 346.35 8.23401C338.242 8.23401 331.67 14.4886 331.67 22.204C331.67 29.9194 338.242 36.174 346.35 36.174ZM359.65 114.404V44.004L325.86 51.556V53.604C331.556 54.244 335.844 57.316 335.844 62.564V114.404C335.844 121.444 329.7 124.196 325.024 124.834V127.65H370.844V124.834C365.532 124.194 359.644 121.25 359.644 114.404H359.65ZM442.45 104.804C436.69 111.844 427.86 116.324 418.71 116.324C400.98 116.324 387.93 100.644 387.93 80.1039C387.93 60.2039 396.442 49.5739 407.83 49.5739C419.73 49.5739 426.33 64.2939 429.72 76.3939H430.744L445.974 63.6539C441.558 51.5539 427.034 44.3939 410.904 44.3939C386.004 44.3939 365.144 63.6539 365.144 88.1039C365.144 112.934 385.434 128.804 407.964 128.804C423.834 128.804 438.234 119.076 445.214 106.854L442.462 104.806L442.45 104.804Z";
function PoeticMark({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV10("svg", {
    viewBox: POETIC_MARK_VIEWBOX,
    fill: "currentColor",
    "aria-hidden": "true",
    className: cn2("h-6 w-auto shrink-0 select-none", className),
    ...props,
    children: /* @__PURE__ */ jsxDEV10("path", {
      d: POETIC_MARK_PATH
    }, undefined, false, undefined, this)
  }, undefined, false, undefined, this);
}
function PoeticAppIcon({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV10("svg", {
    viewBox: POETIC_APP_ICON_VIEWBOX,
    fill: "currentColor",
    "aria-hidden": "true",
    className: cn2("h-6 w-auto shrink-0 select-none", className),
    ...props,
    children: /* @__PURE__ */ jsxDEV10("path", {
      d: POETIC_APP_ICON_PATH
    }, undefined, false, undefined, this)
  }, undefined, false, undefined, this);
}
function PoeticWordmark({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV10("svg", {
    viewBox: POETIC_WORDMARK_VIEWBOX,
    fill: "currentColor",
    role: "img",
    "aria-label": "Poetic",
    className: cn2("h-6 w-auto shrink-0 select-none", className),
    ...props,
    children: /* @__PURE__ */ jsxDEV10("path", {
      d: POETIC_WORDMARK_PATH
    }, undefined, false, undefined, this)
  }, undefined, false, undefined, this);
}
var DOT_TONE_CLASSES = {
  ink: "bg-ink",
  accent: "bg-accent",
  success: "bg-success-ink",
  warning: "bg-warning-ink",
  danger: "bg-danger-solid",
  info: "bg-info-ink"
};
var DOT_SIZE_CLASSES = {
  xs: "h-1.5 w-1.5",
  sm: "h-2 w-2",
  md: "h-2.5 w-2.5"
};
function PoeticDot({
  tone = "ink",
  size = "xs",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxDEV10("span", {
    "aria-hidden": "true",
    className: cn2("inline-block shrink-0 rounded-full", DOT_TONE_CLASSES[tone], DOT_SIZE_CLASSES[size], className),
    ...props
  }, undefined, false, undefined, this);
}
// src/components/breadcrumb.tsx
import { jsxDEV as jsxDEV11 } from "react/jsx-dev-runtime";
function Breadcrumb({ "aria-label": ariaLabel = "Breadcrumb", className, ...props }) {
  return /* @__PURE__ */ jsxDEV11("nav", {
    "aria-label": ariaLabel,
    className: cn2("min-w-0", className),
    ...props
  }, undefined, false, undefined, this);
}
function BreadcrumbList({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV11("ol", {
    className: cn2("flex flex-wrap items-center gap-1.5 text-[13px] tracking-[-0.01em] text-ink-muted", className),
    ...props
  }, undefined, false, undefined, this);
}
function BreadcrumbItem({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV11("li", {
    className: cn2("inline-flex min-w-0 items-center gap-1.5", className),
    ...props
  }, undefined, false, undefined, this);
}
function BreadcrumbLink({
  asButton = false,
  onPress,
  onClick,
  href,
  className,
  children,
  ...props
}) {
  const shared = cn2("inline-flex cursor-pointer items-center truncate rounded-md px-1 py-0.5 text-ink-muted transition-colors duration-150 hover:bg-well/70 hover:text-ink", className);
  if (asButton || !href && onPress) {
    return /* @__PURE__ */ jsxDEV11("button", {
      type: "button",
      onClick: (e) => {
        onPress?.();
        onClick?.(e);
      },
      className: shared,
      children
    }, undefined, false, undefined, this);
  }
  return /* @__PURE__ */ jsxDEV11("a", {
    href,
    onClick,
    className: shared,
    ...props,
    children
  }, undefined, false, undefined, this);
}
function BreadcrumbPage({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV11("span", {
    role: "link",
    "aria-disabled": "true",
    "aria-current": "page",
    className: cn2("truncate px-1 py-0.5 font-medium text-ink", className),
    ...props
  }, undefined, false, undefined, this);
}
function BreadcrumbSeparator({
  children,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxDEV11("li", {
    role: "presentation",
    "aria-hidden": "true",
    className: cn2("inline-flex shrink-0 items-center text-ink-subtle select-none", className),
    ...props,
    children: children ?? /* @__PURE__ */ jsxDEV11("svg", {
      viewBox: "0 0 16 16",
      fill: "none",
      className: "h-3.5 w-3.5",
      "aria-hidden": "true",
      children: /* @__PURE__ */ jsxDEV11("path", {
        d: "M6.25 4.25 9.75 8l-3.5 3.75",
        stroke: "currentColor",
        strokeWidth: "1.4",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }, undefined, false, undefined, this)
    }, undefined, false, undefined, this)
  }, undefined, false, undefined, this);
}
function BreadcrumbEllipsis({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV11("span", {
    role: "presentation",
    "aria-hidden": "true",
    className: cn2("inline-flex h-6 w-6 items-center justify-center text-ink-subtle", className),
    ...props,
    children: "…"
  }, undefined, false, undefined, this);
}
// src/components/button.tsx
import { Button as SdkButton } from "@ui-sdk/react/button";
import { jsxDEV as jsxDEV12, Fragment as Fragment6 } from "react/jsx-dev-runtime";
"use client";
var DEW_VARIANT_TONE = {
  accent: "accent",
  success: "success",
  danger: "danger",
  warning: "warning",
  info: "info"
};
var VARIANT_CLASSES = {
  primary: "poetic-tl-primary",
  accent: "poetic-dew border-transparent",
  secondary: "poetic-tl-secondary",
  outline: "poetic-tl-secondary",
  ghost: "border-transparent bg-transparent text-ink-muted hover:bg-well/75 hover:text-ink",
  pill: "poetic-playful rounded-full! poetic-tl-secondary",
  success: "poetic-dew border-transparent",
  danger: "poetic-dew border-transparent",
  warning: "poetic-dew border-transparent",
  info: "poetic-dew border-transparent"
};
var SIZE_CLASSES2 = {
  xs: "min-h-7 gap-1.5 rounded-[8px] px-2.5 text-[12px]",
  sm: "min-h-8 gap-1.5 rounded-[10px] px-3 text-[13px]",
  md: "min-h-9 gap-2 rounded-[11px] px-3.5 text-[13.5px]",
  lg: "min-h-10 gap-2 rounded-[12px] px-4 text-[14.5px]"
};
function Button({
  variant = "outline",
  size = "sm",
  material = "default",
  staticPress = false,
  className,
  children,
  ...props
}) {
  const dewTone = DEW_VARIANT_TONE[variant] ?? (material === "dew" ? "white" : undefined);
  const isDew = dewTone !== undefined;
  return /* @__PURE__ */ jsxDEV12(SdkButton, {
    "data-dew-tone": dewTone,
    "data-dew-interactive": isDew ? "" : undefined,
    className: cn2("inline-flex shrink-0 cursor-pointer items-center justify-center border font-medium tracking-[-0.01em] whitespace-nowrap transition-[color,background-color,box-shadow,scale,opacity] duration-150 ease-out select-none data-disabled:cursor-not-allowed data-disabled:opacity-45 data-pending:cursor-wait data-pending:opacity-75", !staticPress && "will-change-[scale] enabled:active:scale-(--poetic-press-scale) enabled:active:duration-100 motion-reduce:active:scale-100", isDew ? "poetic-dew border-transparent" : VARIANT_CLASSES[variant], variant === "pill" && "rounded-full!", SIZE_CLASSES2[size], className),
    ...props,
    children: isDew ? typeof children === "function" ? (state) => /* @__PURE__ */ jsxDEV12(Fragment6, {
      children: [
        /* @__PURE__ */ jsxDEV12(DewLayers, {}, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV12("span", {
          className: "poetic-dew-ink",
          children: children(state)
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this) : /* @__PURE__ */ jsxDEV12(Fragment6, {
      children: [
        /* @__PURE__ */ jsxDEV12(DewLayers, {}, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV12("span", {
          className: "poetic-dew-ink",
          children
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this) : children
  }, undefined, false, undefined, this);
}
// src/components/card.tsx
import { jsxDEV as jsxDEV13 } from "react/jsx-dev-runtime";
var CARD_VARIANTS = {
  raised: "rounded-2xl bg-surface shadow-card",
  well: "poetic-dew-well rounded-2xl",
  frame: "rounded-[20px] bg-surface shadow-frame"
};
function Card({
  interactive = false,
  variant = "raised",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxDEV13("div", {
    className: cn2(CARD_VARIANTS[variant], interactive && "transition-[box-shadow,background-color] duration-200 ease-out hover:shadow-card-hover", className),
    ...props
  }, undefined, false, undefined, this);
}
function EmptyState({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV13("div", {
    className: cn2("rounded-2xl bg-surface-subtle p-6 text-[13.5px] leading-[1.45] text-pretty text-ink-muted shadow-[inset_0_0_0_0.5px_var(--poetic-border)]", className),
    ...props
  }, undefined, false, undefined, this);
}
function Alert({ tone = "danger", className, children, ...props }) {
  return /* @__PURE__ */ jsxDEV13("div", {
    role: "alert",
    "data-tone": tone,
    className: cn2("flex items-start gap-2.5 rounded-xl bg-surface px-3.5 py-2.5 text-[13px] leading-[1.45] text-ink shadow-card", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxDEV13("span", {
        "aria-hidden": "true",
        "data-dew-tone": tone,
        className: "poetic-dew mt-[5px] size-2 shrink-0 rounded-full [--poetic-dew-drop:transparent]",
        children: /* @__PURE__ */ jsxDEV13(DewLayers, {}, undefined, false, undefined, this)
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV13("div", {
        className: "min-w-0 flex-1 text-pretty",
        children
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
// src/components/card-stack.tsx
import {
  useCallback as useCallback2,
  useEffect,
  useRef as useRef3,
  useState as useState2
} from "react";
import { jsxDEV as jsxDEV14 } from "react/jsx-dev-runtime";
"use client";
function LayeredCard({
  layers = 2,
  stageBackground,
  stageClassName,
  sheetClassName,
  footer,
  draggablePayload,
  onDragPayloadStart,
  onDragPayloadEnd,
  interactive = true,
  className,
  children,
  ...props
}) {
  const isDraggable = draggablePayload !== undefined;
  return /* @__PURE__ */ jsxDEV14("div", {
    "data-slot": "layered-card",
    draggable: isDraggable || undefined,
    onDragStart: isDraggable ? (e) => {
      try {
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("application/x-poetic-card", JSON.stringify(draggablePayload));
      } catch {}
      e.currentTarget.setAttribute("data-dragging", "");
      onDragPayloadStart?.(draggablePayload);
    } : undefined,
    onDragEnd: isDraggable ? (e) => {
      e.currentTarget.removeAttribute("data-dragging");
      onDragPayloadEnd?.();
    } : undefined,
    className: cn2("group flex flex-col overflow-hidden rounded-xl border border-transparent bg-surface text-left shadow-card transition-[box-shadow,transform,opacity] duration-200 ease-(--poetic-ease) data-dragging:opacity-55", interactive && "cursor-pointer hover:shadow-card-hover", isDraggable && "cursor-grab active:cursor-grabbing", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxDEV14("div", {
        className: cn2("relative h-40 w-full overflow-hidden bg-well/65", stageClassName),
        style: stageBackground ? { background: stageBackground } : undefined,
        children: [
          layers >= 3 && /* @__PURE__ */ jsxDEV14("div", {
            "aria-hidden": "true",
            className: "pointer-events-none absolute inset-x-7 top-1.5 bottom-0 rounded-t-[10px] border border-b-0 border-border bg-surface-subtle opacity-70 transition-transform duration-200 ease-(--poetic-ease) group-hover:-translate-y-0.5 motion-reduce:transition-none"
          }, undefined, false, undefined, this),
          layers >= 2 && /* @__PURE__ */ jsxDEV14("div", {
            "aria-hidden": "true",
            className: "pointer-events-none absolute top-2.5 right-3.5 left-6 bottom-0 rounded-t-[10px] border border-b-0 border-border bg-surface-subtle transition-transform duration-200 ease-(--poetic-ease) group-hover:-translate-y-0.5 motion-reduce:transition-none"
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV14("div", {
            className: cn2("absolute top-4 right-5 left-3.5 bottom-0 flex flex-col overflow-hidden rounded-t-[10px] border border-b-0 border-border bg-surface-raised p-3 shadow-control transition-transform duration-200 ease-(--poetic-ease) group-hover:-translate-y-1 motion-reduce:transition-none", sheetClassName),
            children
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this),
      footer && /* @__PURE__ */ jsxDEV14("div", {
        className: "px-3 py-2.5",
        children: footer
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
function CardStack({
  items,
  getKey,
  getLabel,
  renderItem,
  maxVisible = 3,
  swipeThreshold = 96,
  allowVerticalSwipe = false,
  dropTargetSelector = "[data-poetic-drop-target]",
  onSwipe,
  onCycle,
  onDropTarget,
  empty,
  "aria-label": ariaLabel = "Card stack",
  className,
  cardClassName
}) {
  const pointerIdRef = useRef3(null);
  const originRef = useRef3({ x: 0, y: 0 });
  const activeTargetRef = useRef3(null);
  const [dragging, setDragging] = useState2(false);
  const [offset, setOffset] = useState2({ x: 0, y: 0 });
  const [announcement, setAnnouncement] = useState2("");
  const announce = useCallback2((msg) => {
    setAnnouncement("");
    queueMicrotask(() => setAnnouncement(msg));
  }, []);
  const clearDrop = useCallback2(() => {
    activeTargetRef.current?.removeAttribute("data-drop-active");
    activeTargetRef.current = null;
  }, []);
  const findDrop = useCallback2((x, y) => {
    if (!onDropTarget || typeof document.elementsFromPoint !== "function")
      return null;
    for (const el of document.elementsFromPoint(x, y)) {
      const m = el.closest(dropTargetSelector);
      if (m)
        return m;
    }
    return null;
  }, [dropTargetSelector, onDropTarget]);
  const cycleTop = useCallback2((direction) => {
    const top = items[0];
    if (!top)
      return;
    const label = getLabel?.(top) ?? getKey(top);
    if (direction && onSwipe) {
      onSwipe(top, direction);
      announce(`Swiped ${label} ${direction}`);
    }
    if (onCycle) {
      onCycle(top, [...items.slice(1), top]);
      if (!direction)
        announce(`Sent ${label} to back of stack`);
    }
  }, [announce, getKey, getLabel, items, onCycle, onSwipe]);
  const resetDrag = useCallback2(() => {
    pointerIdRef.current = null;
    setDragging(false);
    setOffset({ x: 0, y: 0 });
    clearDrop();
    document.documentElement.removeAttribute("data-poetic-dragging");
  }, [clearDrop]);
  useEffect(() => {
    if (!dragging)
      return;
    const onMove = (e) => {
      if (pointerIdRef.current !== e.pointerId)
        return;
      setOffset({ x: e.clientX - originRef.current.x, y: e.clientY - originRef.current.y });
      const target = findDrop(e.clientX, e.clientY);
      if (target !== activeTargetRef.current) {
        clearDrop();
        if (target) {
          target.setAttribute("data-drop-active", "");
          activeTargetRef.current = target;
        }
      }
    };
    const onUp = (e) => {
      if (pointerIdRef.current !== e.pointerId)
        return;
      const dx = e.clientX - originRef.current.x, dy = e.clientY - originRef.current.y;
      const target = findDrop(e.clientX, e.clientY), top = items[0];
      resetDrag();
      if (!top)
        return;
      const targetId = target?.getAttribute("data-poetic-drop-target");
      if (targetId && onDropTarget) {
        onDropTarget(top, targetId);
        announce(`Dropped ${getLabel?.(top) ?? getKey(top)} onto ${targetId}`);
        return;
      }
      if (Math.abs(dx) >= swipeThreshold && Math.abs(dx) >= Math.abs(dy))
        cycleTop(dx > 0 ? "right" : "left");
      else if (allowVerticalSwipe && Math.abs(dy) >= swipeThreshold && Math.abs(dy) > Math.abs(dx))
        cycleTop(dy > 0 ? "down" : "up");
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        resetDrag();
        announce("Drag canceled");
      }
    };
    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerup", onUp);
    document.addEventListener("pointercancel", resetDrag);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointercancel", resetDrag);
      window.removeEventListener("keydown", onKey);
    };
  }, [allowVerticalSwipe, announce, clearDrop, cycleTop, dragging, findDrop, getKey, getLabel, items, onDropTarget, resetDrag, swipeThreshold]);
  const handlePointerDown = useCallback2((e) => {
    if (e.button !== 0 || !items.length)
      return;
    pointerIdRef.current = e.pointerId;
    originRef.current = { x: e.clientX, y: e.clientY };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
    document.documentElement.setAttribute("data-poetic-dragging", "");
    setDragging(true);
    setOffset({ x: 0, y: 0 });
  }, [items.length]);
  const handleKeyDown = useCallback2((e) => {
    if (!items.length)
      return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      cycleTop("right");
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      cycleTop("left");
    } else if (allowVerticalSwipe && e.key === "ArrowUp") {
      e.preventDefault();
      cycleTop("up");
    } else if (allowVerticalSwipe && e.key === "ArrowDown") {
      e.preventDefault();
      cycleTop("down");
    } else if ((e.key === " " || e.key === "Enter") && onCycle) {
      e.preventDefault();
      cycleTop();
    }
  }, [allowVerticalSwipe, cycleTop, items.length, onCycle]);
  if (!items.length) {
    return /* @__PURE__ */ jsxDEV14("div", {
      role: "region",
      "aria-label": ariaLabel,
      "data-slot": "card-stack",
      className: cn2("relative flex min-h-44 items-center justify-center", className),
      children: empty ?? null
    }, undefined, false, undefined, this);
  }
  const visible = items.slice(0, Math.max(1, maxVisible));
  const dragProgress = Math.min(1, Math.hypot(offset.x, offset.y) / Math.max(1, swipeThreshold));
  return /* @__PURE__ */ jsxDEV14("div", {
    role: "region",
    "aria-label": ariaLabel,
    "data-slot": "card-stack",
    "data-dragging": dragging ? "" : undefined,
    className: cn2("relative min-h-52 w-full select-none", className),
    children: [
      /* @__PURE__ */ jsxDEV14("div", {
        role: "status",
        "aria-live": "polite",
        className: "sr-only",
        children: announcement
      }, undefined, false, undefined, this),
      [...visible].reverse().map((item, revIdx) => {
        const depth = visible.length - 1 - revIdx;
        const isTop = depth === 0;
        const scale = isTop ? dragging ? 1.01 : 1 : 1 - depth * 0.04 + dragProgress * 0.04;
        const ty = isTop ? offset.y : -depth * 8 + dragProgress * 8;
        const tx = isTop ? offset.x : 0;
        const rot = isTop && dragging ? Math.max(-8, Math.min(8, offset.x * 0.04)) : 0;
        return /* @__PURE__ */ jsxDEV14("div", {
          "data-slot": "card-stack-item",
          "data-top": isTop ? "" : undefined,
          "data-depth": depth,
          "data-dragging": isTop && dragging ? "" : undefined,
          tabIndex: isTop ? 0 : -1,
          "aria-label": isTop ? getLabel?.(item) : undefined,
          onPointerDown: isTop ? handlePointerDown : undefined,
          onKeyDown: isTop ? handleKeyDown : undefined,
          style: {
            zIndex: visible.length - depth,
            transform: `translate3d(${tx}px, ${ty}px, 0) scale(${scale}) rotate(${rot}deg)`,
            opacity: isTop ? 1 : Math.max(0.55, 1 - depth * 0.16),
            ...isTop ? { touchAction: "none", WebkitUserSelect: "none", userSelect: "none" } : {}
          },
          className: cn2("absolute inset-0 rounded-2xl border border-transparent bg-surface p-4 text-ink shadow-card outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus", isTop && "cursor-grab bg-surface-raised shadow-card-hover active:cursor-grabbing", isTop && dragging && "shadow-overlay", !dragging && "transition-[transform,opacity,box-shadow] duration-260 ease-(--poetic-ease) motion-reduce:transition-none", cardClassName),
          children: renderItem(item, { index: depth, isTop, isDragging: isTop && dragging, dragX: isTop ? offset.x : 0, dragY: isTop ? offset.y : 0 })
        }, getKey(item), false, undefined, this);
      })
    ]
  }, undefined, true, undefined, this);
}
// src/components/checkbox.tsx
import {
  Checkbox as SdkCheckbox,
  CheckboxGroup as SdkCheckboxGroup,
  CheckboxIndicator as SdkCheckboxIndicator,
  createCheckboxController,
  createCheckboxGroupController
} from "@ui-sdk/react/checkbox";
import { jsxDEV as jsxDEV15, Fragment as Fragment7 } from "react/jsx-dev-runtime";
"use client";
function Checkbox({ tone = "accent", className, children, ...props }) {
  return /* @__PURE__ */ jsxDEV15(SdkCheckbox, {
    "data-dew-tone": "white",
    "data-dew-interactive": "",
    className: cn2("poetic-dew group relative inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-[6px] transition-[scale,opacity] duration-150 ease-out will-change-[scale] select-none [--poetic-dew-drop:light-dark(oklch(0.2_0.03_265/0.14),oklch(0_0_0/0.65))] enabled:active:scale-[0.94] enabled:active:duration-100 motion-reduce:active:scale-100 data-disabled:cursor-not-allowed data-disabled:opacity-45", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxDEV15(DewLayers, {}, undefined, false, undefined, this),
      children ?? /* @__PURE__ */ jsxDEV15(CheckboxIndicator, {
        tone
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
function CheckboxIndicator({ tone = "accent", className, children, ...props }) {
  return /* @__PURE__ */ jsxDEV15(SdkCheckboxIndicator, {
    keepMounted: true,
    "data-dew-tone": tone,
    "data-flush": "",
    className: cn2("poetic-dew poetic-checkbox-fill absolute inset-0 inline-flex items-center justify-center rounded-[inherit] [--poetic-dew-gloss-inset:1px_3px_52%_3px]", className),
    ...props,
    children: ({ indeterminate }) => /* @__PURE__ */ jsxDEV15(Fragment7, {
      children: [
        /* @__PURE__ */ jsxDEV15(DewLayers, {}, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV15("span", {
          className: "poetic-dew-ink",
          children: children ?? /* @__PURE__ */ jsxDEV15("svg", {
            viewBox: "0 0 12 12",
            fill: "none",
            className: "h-3 w-3",
            "aria-hidden": "true",
            children: /* @__PURE__ */ jsxDEV15("path", {
              className: "poetic-check-stroke",
              d: indeterminate ? "M2.5 6h7" : "M2.5 6.3 4.9 8.7 9.5 3.5",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinecap: "round",
              strokeLinejoin: "round"
            }, undefined, false, undefined, this)
          }, undefined, false, undefined, this)
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this)
  }, undefined, false, undefined, this);
}
function CheckboxGroup({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV15(SdkCheckboxGroup, {
    className: cn2("flex flex-col gap-2", className),
    ...props
  }, undefined, false, undefined, this);
}
function CheckboxRow({ label, description, trailing, rowClassName, disabled, className, ...props }) {
  return /* @__PURE__ */ jsxDEV15("label", {
    "data-disabled": disabled ? "" : undefined,
    className: cn2("flex cursor-pointer items-start gap-2.5 rounded-lg px-2 py-1.5 text-[13px] transition-colors duration-150 select-none hover:bg-well/55 data-disabled:cursor-not-allowed data-disabled:opacity-50", rowClassName),
    children: [
      /* @__PURE__ */ jsxDEV15(Checkbox, {
        ...disabled !== undefined ? { disabled } : {},
        className: cn2("mt-[2px]", className),
        ...props
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV15("span", {
        className: "flex min-w-0 flex-1 flex-col gap-0.5",
        children: [
          /* @__PURE__ */ jsxDEV15("span", {
            className: "font-medium leading-snug tracking-[-0.01em] text-ink",
            children: label
          }, undefined, false, undefined, this),
          description && /* @__PURE__ */ jsxDEV15("span", {
            className: "text-xs leading-relaxed text-ink-muted",
            children: description
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this),
      trailing && /* @__PURE__ */ jsxDEV15("span", {
        className: "shrink-0 self-center",
        children: trailing
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
// src/components/chip.tsx
import { jsxDEV as jsxDEV16 } from "react/jsx-dev-runtime";
"use client";
function Chip({
  active = false,
  icon,
  onRemove,
  removeLabel = "Remove",
  className,
  children,
  onClick,
  ...props
}) {
  const base = cn2("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-[color,background-color,border-color,scale] duration-150 ease-(--poetic-ease) select-none", active ? "border-accent-edge bg-accent-soft text-accent-ink" : "border-border bg-surface text-ink-muted hover:border-border-strong hover:text-ink", className);
  if (onRemove && !onClick) {
    return /* @__PURE__ */ jsxDEV16("span", {
      className: base,
      children: [
        icon,
        /* @__PURE__ */ jsxDEV16("span", {
          children
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV16("button", {
          type: "button",
          "aria-label": removeLabel,
          onClick: onRemove,
          className: "-mr-1 inline-flex size-4 cursor-pointer items-center justify-center rounded-full text-ink-subtle transition-colors hover:bg-well hover:text-ink",
          children: /* @__PURE__ */ jsxDEV16(Icon, {
            name: "close",
            size: 11
          }, undefined, false, undefined, this)
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }
  return /* @__PURE__ */ jsxDEV16("button", {
    type: "button",
    onClick,
    className: cn2(base, "cursor-pointer enabled:active:scale-(--poetic-press-scale)"),
    ...props,
    children: [
      icon,
      /* @__PURE__ */ jsxDEV16("span", {
        children
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
// src/components/collapsible.tsx
import {
  Collapsible as SdkCollapsible,
  CollapsiblePanel as SdkCollapsiblePanel,
  CollapsibleTrigger as SdkCollapsibleTrigger,
  createCollapsibleController
} from "@ui-sdk/react/collapsible";
import { jsxDEV as jsxDEV17 } from "react/jsx-dev-runtime";
"use client";
function Collapsible({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV17(SdkCollapsible, {
    className: cn2('rounded-xl border border-transparent bg-surface shadow-card transition-[scale] duration-200 ease-(--poetic-ease) will-change-[scale] has-[[data-slot="collapsible-trigger"]:enabled:active]:scale-(--poetic-press-scale) has-[[data-slot="collapsible-trigger"]:enabled:active]:duration-75 motion-reduce:has-[[data-slot="collapsible-trigger"]:active]:scale-100', className),
    ...props
  }, undefined, false, undefined, this);
}
function CollapsibleTrigger({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxDEV17(SdkCollapsibleTrigger, {
    className: cn2("group flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left text-[13px] font-medium tracking-[-0.01em] text-ink transition-colors duration-150 hover:text-ink-muted", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxDEV17("span", {
        className: "min-w-0 flex-1",
        children
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV17("svg", {
        viewBox: "0 0 16 16",
        fill: "none",
        className: "h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform duration-200 group-data-open:rotate-180",
        "aria-hidden": "true",
        children: /* @__PURE__ */ jsxDEV17("path", {
          d: "M4.5 6.5L8 10l3.5-3.5",
          stroke: "currentColor",
          strokeWidth: "1.5",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        }, undefined, false, undefined, this)
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
function CollapsiblePanel({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxDEV17(SdkCollapsiblePanel, {
    ...props,
    children: /* @__PURE__ */ jsxDEV17("div", {
      className: cn2("px-4 pb-3.5 text-[13px] leading-relaxed text-ink-muted", className),
      children
    }, undefined, false, undefined, this)
  }, undefined, false, undefined, this);
}
// src/components/copy-button.tsx
import { useCallback as useCallback3, useEffect as useEffect2, useRef as useRef4, useState as useState3 } from "react";

// src/components/icon-button.tsx
import { jsxDEV as jsxDEV18 } from "react/jsx-dev-runtime";
"use client";
var ICON_SIZE_CLASSES = {
  xs: "h-7 w-7 min-h-0 rounded-[8px] p-0",
  sm: "h-8 w-8 min-h-0 rounded-[10px] p-0",
  md: "h-9 w-9 min-h-0 rounded-[11px] p-0",
  lg: "h-10 w-10 min-h-0 rounded-[12px] p-0"
};
function IconButton({
  variant = "ghost",
  size = "sm",
  shape = "square",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxDEV18(Button, {
    variant,
    size,
    className: cn2(ICON_SIZE_CLASSES[size], shape === "round" && "rounded-full", className),
    ...props
  }, undefined, false, undefined, this);
}

// src/components/copy-button.tsx
import { jsxDEV as jsxDEV19 } from "react/jsx-dev-runtime";
"use client";
function CopyButton({
  value,
  label = "Copy",
  copiedLabel = "Copied",
  iconOnly = false,
  feedbackMs = 1500,
  onCopied,
  ...props
}) {
  const [copied, setCopied] = useState3(false);
  const timerRef = useRef4(null);
  useEffect2(() => () => {
    if (timerRef.current)
      clearTimeout(timerRef.current);
  }, []);
  const handleCopy = useCallback3(async () => {
    setCopied(true);
    if (timerRef.current)
      clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), feedbackMs);
    try {
      const text = typeof value === "function" ? await value() : value;
      await navigator.clipboard.writeText(text);
      onCopied?.();
    } catch {
      if (timerRef.current)
        clearTimeout(timerRef.current);
      setCopied(false);
    }
  }, [value, feedbackMs, onCopied]);
  if (iconOnly) {
    return /* @__PURE__ */ jsxDEV19(IconButton, {
      type: "button",
      "aria-label": copied ? String(copiedLabel) : String(label),
      onClick: handleCopy,
      className: props.className,
      children: /* @__PURE__ */ jsxDEV19(Icon, {
        name: copied ? "checkmark" : "copy"
      }, undefined, false, undefined, this)
    }, undefined, false, undefined, this);
  }
  return /* @__PURE__ */ jsxDEV19(Button, {
    type: "button",
    onClick: handleCopy,
    ...props,
    children: [
      /* @__PURE__ */ jsxDEV19(Icon, {
        name: copied ? "checkmark" : "copy",
        size: 14
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV19("span", {
        children: copied ? copiedLabel : label
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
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
import { jsxDEV as jsxDEV20 } from "react/jsx-dev-runtime";
"use client";
function DialogBackdrop({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV20(SdkDialogBackdrop, {
    className: cn2("fixed inset-0 bg-backdrop backdrop-blur-[2px]", className),
    ...props
  }, undefined, false, undefined, this);
}
function DialogContent({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV20(SdkDialogContent, {
    className: cn2("fixed top-1/2 left-1/2 max-h-[85vh] w-[min(92vw,32rem)] -translate-x-1/2 -translate-y-1/2 overscroll-contain overflow-y-auto rounded-[20px] border-0 bg-overlay p-5 text-ink shadow-overlay", className),
    ...props
  }, undefined, false, undefined, this);
}
function DialogTitle({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV20(SdkDialogTitle, {
    className: cn2("text-[15px] font-semibold tracking-[-0.015em] text-ink", className),
    ...props
  }, undefined, false, undefined, this);
}
function DialogDescription({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV20(SdkDialogDescription, {
    className: cn2("mt-1.5 text-[13px] leading-relaxed text-ink-muted", className),
    ...props
  }, undefined, false, undefined, this);
}
// src/components/editable-list.tsx
import { jsxDEV as jsxDEV21 } from "react/jsx-dev-runtime";
"use client";
function EditableList({
  items,
  renderItem,
  onAdd,
  onMove,
  onRemove,
  minItems = 0,
  maxItems,
  addLabel = "Add item",
  itemKey,
  className,
  rowClassName
}) {
  const canRemove = Boolean(onRemove) && items.length > minItems;
  const canAdd = Boolean(onAdd) && (maxItems === undefined || items.length < maxItems);
  return /* @__PURE__ */ jsxDEV21("div", {
    className: cn2("flex flex-col gap-2", className),
    children: [
      items.map((item, idx) => /* @__PURE__ */ jsxDEV21("div", {
        className: cn2("flex items-center gap-2", rowClassName),
        children: [
          /* @__PURE__ */ jsxDEV21("div", {
            className: "min-w-0 flex-1",
            children: renderItem(item, idx)
          }, undefined, false, undefined, this),
          onMove && /* @__PURE__ */ jsxDEV21("div", {
            className: "flex shrink-0 items-center gap-0.5",
            children: [
              /* @__PURE__ */ jsxDEV21(IconButton, {
                type: "button",
                size: "sm",
                "aria-label": "Move up",
                disabled: idx === 0,
                onClick: () => onMove(idx, idx - 1),
                children: /* @__PURE__ */ jsxDEV21(Icon, {
                  name: "chevron-down",
                  size: 14,
                  className: "rotate-180"
                }, undefined, false, undefined, this)
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV21(IconButton, {
                type: "button",
                size: "sm",
                "aria-label": "Move down",
                disabled: idx === items.length - 1,
                onClick: () => onMove(idx, idx + 1),
                children: /* @__PURE__ */ jsxDEV21(Icon, {
                  name: "chevron-down",
                  size: 14
                }, undefined, false, undefined, this)
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this),
          canRemove && /* @__PURE__ */ jsxDEV21(IconButton, {
            type: "button",
            size: "sm",
            "aria-label": "Remove item",
            onClick: () => onRemove?.(idx),
            children: /* @__PURE__ */ jsxDEV21(Icon, {
              name: "close",
              size: 14
            }, undefined, false, undefined, this)
          }, undefined, false, undefined, this)
        ]
      }, itemKey ? itemKey(item, idx) : idx, true, undefined, this)),
      canAdd && onAdd && /* @__PURE__ */ jsxDEV21(Button, {
        type: "button",
        variant: "ghost",
        size: "sm",
        className: "self-start",
        onClick: onAdd,
        children: [
          /* @__PURE__ */ jsxDEV21(Icon, {
            name: "add",
            size: 14
          }, undefined, false, undefined, this),
          addLabel
        ]
      }, undefined, true, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
// src/components/field.tsx
import {
  Field as SdkField,
  FieldControl as SdkFieldControl,
  FieldDescription as SdkFieldDescription,
  FieldError as SdkFieldError,
  FieldGroup as SdkFieldGroup,
  FieldLabel as SdkFieldLabel,
  FieldLegend as SdkFieldLegend,
  FieldSet as SdkFieldSet,
  useFieldControl
} from "@ui-sdk/react/field";
import { Label as SdkLabel } from "@ui-sdk/react/label";
import { jsxDEV as jsxDEV22 } from "react/jsx-dev-runtime";
"use client";
function Field({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV22(SdkField, {
    className: cn2("flex flex-col gap-1.5 data-disabled:opacity-60", className),
    ...props
  }, undefined, false, undefined, this);
}
function FieldLabel({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV22(SdkFieldLabel, {
    className: cn2("text-xs font-medium tracking-[-0.01em] text-ink select-none data-disabled:cursor-not-allowed", className),
    ...props
  }, undefined, false, undefined, this);
}
function FieldDescription({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV22(SdkFieldDescription, {
    className: cn2("text-xs leading-relaxed text-ink-muted", className),
    ...props
  }, undefined, false, undefined, this);
}
function FieldError({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV22(SdkFieldError, {
    className: cn2("text-xs font-medium leading-snug text-danger-ink", className),
    ...props
  }, undefined, false, undefined, this);
}
function FieldSet({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV22(SdkFieldSet, {
    className: cn2("flex flex-col gap-3 border-0 p-0", className),
    ...props
  }, undefined, false, undefined, this);
}
function FieldLegend({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV22(SdkFieldLegend, {
    className: cn2("text-sm font-medium tracking-[-0.01em] text-ink", className),
    ...props
  }, undefined, false, undefined, this);
}
function FieldGroup({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV22(SdkFieldGroup, {
    className: cn2("flex flex-col gap-3", className),
    ...props
  }, undefined, false, undefined, this);
}
function Label({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV22(SdkLabel, {
    className: cn2("text-xs font-medium tracking-[-0.01em] text-ink select-none", className),
    ...props
  }, undefined, false, undefined, this);
}
function FormRow({ label, description, error, htmlFor, control, align = "center", className, ...props }) {
  return /* @__PURE__ */ jsxDEV22("div", {
    className: cn2("flex justify-between gap-4 py-2", align === "center" ? "items-center" : "items-start", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxDEV22("div", {
        className: "flex min-w-0 flex-1 flex-col gap-0.5",
        children: [
          htmlFor ? /* @__PURE__ */ jsxDEV22(Label, {
            htmlFor,
            className: "text-[13px] font-medium text-ink",
            children: label
          }, undefined, false, undefined, this) : /* @__PURE__ */ jsxDEV22("span", {
            className: "text-[13px] font-medium tracking-[-0.01em] text-ink",
            children: label
          }, undefined, false, undefined, this),
          description && /* @__PURE__ */ jsxDEV22("p", {
            className: "text-xs leading-relaxed text-ink-muted",
            children: description
          }, undefined, false, undefined, this),
          error && /* @__PURE__ */ jsxDEV22("p", {
            role: "alert",
            className: "text-xs font-medium leading-snug text-danger-ink",
            children: error
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this),
      /* @__PURE__ */ jsxDEV22("div", {
        className: "flex shrink-0 items-center gap-2",
        children: control
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
// src/components/file-upload.tsx
import {
  createFileInputController,
  FileInput as SdkFileInput,
  FileInputDropzone as SdkFileInputDropzone,
  FileInputItem as SdkFileInputItem,
  FileInputItemRemove as SdkFileInputItemRemove,
  FileInputList as SdkFileInputList,
  FileInputTrigger as SdkFileInputTrigger,
  formatFileSize
} from "@ui-sdk/react/file-input";
import { jsxDEV as jsxDEV23, Fragment as Fragment8 } from "react/jsx-dev-runtime";
"use client";
function FileInput({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV23(SdkFileInput, {
    className: cn2("flex flex-col gap-2.5", className),
    ...props
  }, undefined, false, undefined, this);
}
function FileDropzone({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV23(SdkFileInputDropzone, {
    className: cn2("flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border-strong bg-surface-subtle px-5 py-7 text-center text-[13px] text-ink-muted transition-[background-color,border-color,box-shadow] duration-150 data-drag-over:border-ink data-drag-over:bg-well data-drag-reject:border-danger-ink data-drag-reject:bg-danger-soft data-drag-reject:text-danger-ink data-disabled:cursor-not-allowed data-disabled:opacity-50", className),
    ...props
  }, undefined, false, undefined, this);
}
function FileUploadTrigger({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV23(SdkFileInputTrigger, {
    className: cn2("poetic-tl-secondary inline-flex min-h-8 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] px-3 text-[13px] font-medium tracking-[-0.01em] transition-[box-shadow,background-color,scale] duration-150 ease-out select-none enabled:active:scale-(--poetic-press-scale) enabled:active:duration-100 motion-reduce:active:scale-100 data-disabled:cursor-not-allowed data-disabled:opacity-45", className),
    ...props
  }, undefined, false, undefined, this);
}
function FileUploadList({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV23(SdkFileInputList, {
    className: cn2("flex flex-col gap-1.5", className),
    ...props
  }, undefined, false, undefined, this);
}
function FileUploadItem({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV23(SdkFileInputItem, {
    className: cn2("flex items-center justify-between gap-2.5 rounded-lg border border-transparent bg-surface px-3 py-2 text-[13px] text-ink shadow-control", className),
    ...props
  }, undefined, false, undefined, this);
}
function FileUploadItemRemove({ className, children, ...props }) {
  return /* @__PURE__ */ jsxDEV23(SdkFileInputItemRemove, {
    className: cn2("inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-ink-muted transition-colors duration-150 hover:bg-well hover:text-ink", className),
    ...props,
    children: children ?? /* @__PURE__ */ jsxDEV23(Icon, {
      name: "close",
      size: 14
    }, undefined, false, undefined, this)
  }, undefined, false, undefined, this);
}
function FileUpload({ prompt = "Drag and drop files here", hint, browseLabel = "Browse files", listLabel = "Selected files", showList = true, dropzoneClassName, ...props }) {
  return /* @__PURE__ */ jsxDEV23(FileInput, {
    ...props,
    children: [
      /* @__PURE__ */ jsxDEV23(FileDropzone, {
        className: dropzoneClassName,
        children: [
          /* @__PURE__ */ jsxDEV23(Icon, {
            name: "upload",
            size: 20,
            className: "text-ink-subtle"
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV23("p", {
            className: "font-medium text-ink",
            children: prompt
          }, undefined, false, undefined, this),
          hint && /* @__PURE__ */ jsxDEV23("p", {
            className: "text-xs text-ink-subtle",
            children: hint
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV23(FileUploadTrigger, {
            className: "mt-1",
            children: browseLabel
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this),
      showList && /* @__PURE__ */ jsxDEV23(FileUploadList, {
        "aria-label": listLabel,
        children: /* @__PURE__ */ jsxDEV23(FileUploadItem, {
          children: ({ file }) => /* @__PURE__ */ jsxDEV23(Fragment8, {
            children: [
              /* @__PURE__ */ jsxDEV23("span", {
                className: "min-w-0 flex-1 truncate font-medium",
                children: file.name
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV23("span", {
                className: "poetic-data shrink-0 text-xs text-ink-muted",
                children: formatFileSize(file.size)
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV23(FileUploadItemRemove, {}, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this)
        }, undefined, false, undefined, this)
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
// src/components/floating-preview.tsx
import { useEffect as useEffect3, useLayoutEffect as useLayoutEffect2, useRef as useRef5, useState as useState4 } from "react";
import { createPortal } from "react-dom";
import { jsxDEV as jsxDEV24 } from "react/jsx-dev-runtime";
"use client";
function stepSpring(s, target, dt, stiffness = 420, damping = 32) {
  const velocity = s.velocity + (stiffness * (target - s.value) - damping * s.velocity) * dt;
  return { value: s.value + velocity * dt, velocity };
}
function placeFloating(anchor, size, viewport, side = "top", offset = 10, padding = 8) {
  const above = anchor.y - offset - size.height;
  const below = anchor.y + anchor.height + offset;
  const fitsAbove = above >= padding;
  const fitsBelow = below + size.height <= viewport.height - padding;
  const placed = side === "top" ? fitsAbove || !fitsBelow ? "top" : "bottom" : fitsBelow || !fitsAbove ? "bottom" : "top";
  const x = Math.min(Math.max(anchor.x - size.width / 2, padding), Math.max(padding, viewport.width - padding - size.width));
  return { x, y: placed === "top" ? above : below, side: placed };
}
function FloatingPreview({ anchor, side = "top", offset = 10, padding = 8, className, style, children, ...props }) {
  const open = anchor !== null;
  const [mounted, setMounted] = useState4(open);
  const ref = useRef5(null);
  const anchorRef = useRef5(anchor);
  const lastChildren = useRef5(children);
  const kick = useRef5(() => {});
  if (open) {
    anchorRef.current = anchor;
    lastChildren.current = children;
  }
  const openRef = useRef5(open);
  openRef.current = open;
  if (open && !mounted)
    setMounted(true);
  useLayoutEffect2(() => {
    if (!mounted || !ref.current)
      return;
    const el = ref.current;
    let x = null, y = { value: 0, velocity: 0 }, tilt = { value: 0, velocity: 0 }, presence = { value: 0, velocity: 0 };
    let lastAnchor = null, frame = 0, last = 0;
    const tick = (now) => {
      const dt = Math.min((now - (last || now)) / 1000 || 1 / 60, 1 / 30);
      last = now;
      const reduce = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
      const visible = openRef.current;
      if (visible)
        lastAnchor = anchorRef.current?.() ?? lastAnchor;
      if (!lastAnchor) {
        frame = 0;
        if (!visible)
          setMounted(false);
        return;
      }
      const target = placeFloating(lastAnchor, { width: el.offsetWidth, height: el.offsetHeight }, { width: innerWidth, height: innerHeight }, side, offset, padding);
      if (!x || reduce) {
        x = { value: target.x, velocity: 0 };
        y = { value: target.y, velocity: 0 };
      } else {
        x = stepSpring(x, target.x, dt);
        y = stepSpring(y, target.y, dt);
      }
      tilt = stepSpring(tilt, reduce ? 0 : Math.max(-6, Math.min(6, -x.velocity * 0.012)), dt, 600, 40);
      presence = reduce ? { value: visible ? 1 : 0, velocity: 0 } : stepSpring(presence, visible ? 1 : 0, dt, 500, 38);
      el.dataset.side = target.side;
      el.style.opacity = String(Math.max(0, Math.min(1, presence.value)));
      el.style.transformOrigin = target.side === "top" ? "50% 100%" : "50% 0%";
      el.style.transform = `translate3d(${x.value}px, ${y.value}px, 0) rotate(${tilt.value}deg) scale(${0.94 + 0.06 * Math.min(presence.value, 1.02)})`;
      const settled = Math.abs(x.velocity) + Math.abs(y.velocity) + Math.abs(tilt.value) + Math.abs(presence.velocity) < 0.05 && Math.abs(presence.value - (visible ? 1 : 0)) < 0.01;
      if (!visible && settled) {
        frame = 0;
        setMounted(false);
        return;
      }
      frame = settled ? 0 : requestAnimationFrame(tick);
    };
    kick.current = () => {
      if (!frame) {
        last = 0;
        frame = requestAnimationFrame(tick);
      }
    };
    el.style.opacity = "0";
    if (typeof el.showPopover === "function" && !el.matches(":popover-open")) {
      try {
        el.showPopover();
      } catch {}
    }
    kick.current();
    addEventListener("scroll", kick.current, true);
    addEventListener("resize", kick.current);
    const sizes = new ResizeObserver(() => kick.current());
    sizes.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", kick.current, true);
      removeEventListener("resize", kick.current);
      sizes.disconnect();
      kick.current = () => {};
    };
  }, [mounted, side, offset, padding]);
  useEffect3(() => kick.current());
  if (!mounted || typeof document === "undefined")
    return null;
  return createPortal(/* @__PURE__ */ jsxDEV24("div", {
    ref,
    popover: "manual",
    ...props,
    "data-state": open ? "open" : "closed",
    className: cn2(className),
    style: {
      position: "fixed",
      inset: "0 auto auto 0",
      margin: 0,
      border: "none",
      overflow: "visible",
      zIndex: 60,
      maxWidth: `calc(100vw - ${padding * 2}px)`,
      padding: "8px 12px",
      borderRadius: 12,
      background: "var(--poetic-overlay)",
      boxShadow: "var(--poetic-shadow-overlay), 0 0 0 var(--poetic-overlay-edge-width) var(--poetic-overlay-edge)",
      color: "var(--poetic-ink)",
      pointerEvents: open ? undefined : "none",
      willChange: "transform, opacity",
      ...style
    },
    children: lastChildren.current
  }, undefined, false, undefined, this), document.body);
}
// src/components/flow.tsx
import { useState as useState5 } from "react";
import { jsxDEV as jsxDEV25 } from "react/jsx-dev-runtime";
"use client";
function isDigit(ch) {
  return ch >= "0" && ch <= "9";
}
function Flow({ value, format = String, className }) {
  const [seen, setSeen] = useState5({
    value,
    dir: null
  });
  if (seen.value !== value) {
    setSeen({ value, dir: value > seen.value ? "up" : "down" });
  }
  const formatted = format(value);
  const chars = formatted.split("");
  return /* @__PURE__ */ jsxDEV25("span", {
    className: cn2("poetic-data inline-flex items-baseline tabular-nums", className),
    children: [
      /* @__PURE__ */ jsxDEV25("span", {
        className: "sr-only",
        children: formatted
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV25("span", {
        "aria-hidden": "true",
        className: "inline-flex items-baseline",
        children: chars.map((ch, i) => {
          const place = chars.length - i;
          const digit = isDigit(ch);
          return /* @__PURE__ */ jsxDEV25("span", {
            className: "relative inline-grid justify-items-center overflow-y-clip",
            children: digit ? /* @__PURE__ */ jsxDEV25("span", {
              "data-dir": seen.dir ?? undefined,
              className: "poetic-flow-digit col-start-1 row-start-1 block",
              children: ch
            }, ch, false, undefined, this) : /* @__PURE__ */ jsxDEV25("span", {
              className: "col-start-1 row-start-1 block",
              children: ch === " " ? " " : ch
            }, undefined, false, undefined, this)
          }, `${digit ? "d" : "s"}${place}`, false, undefined, this);
        })
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
// src/components/input.tsx
import {
  createInputController,
  Input as SdkInput,
  InputClear as SdkInputClear,
  InputGroup as SdkInputGroup
} from "@ui-sdk/react/input";

// src/components/kbd.tsx
import { jsxDEV as jsxDEV26 } from "react/jsx-dev-runtime";
var TONE_CLASSES = {
  default: "bg-surface-raised text-ink-muted shadow-control",
  inverted: "bg-[color-mix(in_srgb,currentColor_18%,transparent)] text-inherit shadow-none"
};
function Kbd({ tone = "default", className, ...props }) {
  return /* @__PURE__ */ jsxDEV26("kbd", {
    className: cn2("inline-flex min-h-4.5 min-w-4.5 items-center justify-center rounded-[5px] border border-transparent px-1.5 py-0.5 font-mono text-[10px] font-medium leading-none", TONE_CLASSES[tone], className),
    ...props
  }, undefined, false, undefined, this);
}

// src/components/input.tsx
import { jsxDEV as jsxDEV27 } from "react/jsx-dev-runtime";
"use client";
function Input({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV27(SdkInput, {
    className: cn2("poetic-dew-well w-full rounded-[10px] border border-transparent px-3.5 py-2 text-[13.5px] text-ink placeholder:text-ink-subtle transition-[background-color,box-shadow] duration-150 focus:bg-well-focus focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus data-disabled:cursor-not-allowed data-disabled:opacity-45", className),
    ...props
  }, undefined, false, undefined, this);
}
function InputGroup({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV27(SdkInputGroup, {
    className: cn2("poetic-dew-well relative flex w-full items-center rounded-[10px] border border-transparent transition-[background-color,box-shadow] duration-150 focus-within:bg-well-focus has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-focus data-disabled:opacity-45", className),
    ...props
  }, undefined, false, undefined, this);
}
function InputClear({ className, children, ...props }) {
  return /* @__PURE__ */ jsxDEV27(SdkInputClear, {
    className: cn2("inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-ink-muted transition-colors duration-150 hover:bg-surface-raised hover:text-ink", className),
    ...props,
    children: children ?? /* @__PURE__ */ jsxDEV27(Icon, {
      name: "close",
      size: 14
    }, undefined, false, undefined, this)
  }, undefined, false, undefined, this);
}
function SearchInput({
  shortcut,
  clearLabel = "Clear search",
  groupClassName,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxDEV27(InputGroup, {
    className: cn2("px-3", groupClassName),
    children: [
      /* @__PURE__ */ jsxDEV27(SdkInput, {
        type: "search",
        className: cn2("w-full bg-transparent py-2 text-[13px] text-ink placeholder:text-ink-subtle focus:outline-none [&::-webkit-search-cancel-button]:hidden", className),
        ...props
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV27("div", {
        className: "flex shrink-0 items-center gap-1.5 pl-2",
        children: [
          /* @__PURE__ */ jsxDEV27(InputClear, {
            "aria-label": clearLabel
          }, undefined, false, undefined, this),
          shortcut && /* @__PURE__ */ jsxDEV27(Kbd, {
            className: "pointer-events-none",
            children: shortcut
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
// src/components/menu.tsx
import { ariaKeyshortcuts, formatShortcut } from "@ui-sdk/core";
import {
  createMenuController,
  Menu as SdkMenu,
  MenuCheckboxItem as SdkMenuCheckboxItem,
  MenuContent as SdkMenuContent,
  MenuContextTrigger as SdkMenuContextTrigger,
  MenuGroup as SdkMenuGroup,
  MenuGroupLabel as SdkMenuGroupLabel,
  MenuItem as SdkMenuItem,
  MenuItemIcon as SdkMenuItemIcon,
  MenuItemIndicator as SdkMenuItemIndicator,
  MenuRadioGroup as SdkMenuRadioGroup,
  MenuRadioItem as SdkMenuRadioItem,
  MenuSeparator as SdkMenuSeparator,
  MenuShortcut as SdkMenuShortcut,
  MenuSub as SdkMenuSub,
  MenuSubContent as SdkMenuSubContent,
  MenuSubTrigger as SdkMenuSubTrigger,
  MenuTrigger as SdkMenuTrigger
} from "@ui-sdk/react/menu";
import { createContext, useContext, useId } from "react";

// src/lib/highlight-pill.tsx
import { useEffect as useEffect4, useRef as useRef6, useState as useState6 } from "react";
import { jsxDEV as jsxDEV28 } from "react/jsx-dev-runtime";
"use client";
var HIDDEN_PILL = {
  top: 0,
  height: 0,
  visible: false,
  instant: true,
  danger: false
};
function measureRelativeTo(el, container) {
  if (el.offsetHeight > 0) {
    let top = 0;
    let node = el;
    while (node && node !== container) {
      top += node.offsetTop;
      node = node.offsetParent;
    }
    if (node === container) {
      return { top, height: el.offsetHeight };
    }
  }
  const containerBox = container.getBoundingClientRect();
  const itemBox = el.getBoundingClientRect();
  return {
    top: itemBox.top - containerBox.top - container.clientTop + container.scrollTop,
    height: itemBox.height
  };
}
function HighlightPill({ className }) {
  const pillRef = useRef6(null);
  const [pill, setPill] = useState6(HIDDEN_PILL);
  useEffect4(() => {
    const container = pillRef.current?.parentElement;
    if (!container)
      return;
    let pointerInside = false;
    const hide = () => {
      setPill((prev) => prev.visible ? { ...prev, visible: false } : prev);
    };
    const sync = () => {
      const active = container.querySelector("[data-highlighted]");
      if (!active) {
        if (!pointerInside)
          hide();
        return;
      }
      const { top, height } = measureRelativeTo(active, container);
      const danger = active.hasAttribute("data-destructive");
      setPill((prev) => prev.visible && prev.top === top && prev.height === height && prev.danger === danger ? prev : { top, height, visible: true, instant: !prev.visible, danger });
    };
    const onPointerOver = () => {
      pointerInside = true;
    };
    const onPointerMove = (event) => {
      pointerInside = true;
      const target = event.target;
      if (target instanceof HTMLElement && target.closest("[data-disabled]")) {
        hide();
      }
    };
    const onPointerLeave = () => {
      pointerInside = false;
      if (!container.querySelector("[data-highlighted]")) {
        hide();
      }
    };
    sync();
    container.addEventListener("pointerover", onPointerOver);
    container.addEventListener("mouseover", onPointerOver);
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);
    container.addEventListener("mouseleave", onPointerLeave);
    const observer = new MutationObserver(sync);
    observer.observe(container, {
      attributes: true,
      attributeFilter: ["data-highlighted", "data-destructive"],
      subtree: true,
      childList: true
    });
    return () => {
      observer.disconnect();
      container.removeEventListener("pointerover", onPointerOver);
      container.removeEventListener("mouseover", onPointerOver);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      container.removeEventListener("mouseleave", onPointerLeave);
    };
  }, []);
  return /* @__PURE__ */ jsxDEV28("div", {
    ref: pillRef,
    "aria-hidden": "true",
    "data-highlight-pill": "",
    "data-visible": pill.visible ? "" : undefined,
    "data-instant": pill.instant ? "" : undefined,
    "data-tone": pill.danger ? "danger" : undefined,
    className: cn2("poetic-highlight-pill pointer-events-none absolute inset-x-1 top-0 z-[-1] rounded-md", pill.danger ? "bg-danger-soft" : "bg-well", className),
    style: {
      transform: `translateY(${pill.top}px)`,
      height: `${pill.height}px`,
      opacity: pill.visible ? 1 : 0
    }
  }, undefined, false, undefined, this);
}

// src/components/menu.tsx
import { jsxDEV as jsxDEV29, Fragment as Fragment9 } from "react/jsx-dev-runtime";
"use client";
var RadioScope = createContext(null);
var encode = (scope, v) => `${scope}::${v}`;
var decode = (scope, v) => v.startsWith(`${scope}::`) ? v.slice(scope.length + 2) : v;
function MenuRadioGroup({ value, defaultValue, onValueChange, children, ...props }) {
  const scope = useId();
  return /* @__PURE__ */ jsxDEV29(RadioScope.Provider, {
    value: scope,
    children: /* @__PURE__ */ jsxDEV29(SdkMenuRadioGroup, {
      ...props,
      ...value !== undefined ? { value: value === null ? null : encode(scope, value) } : {},
      ...defaultValue !== undefined ? { defaultValue: defaultValue === null ? null : encode(scope, defaultValue) } : {},
      ...onValueChange !== undefined ? { onValueChange: (next, details) => onValueChange(decode(scope, next), details) } : {},
      children
    }, undefined, false, undefined, this)
  }, undefined, false, undefined, this);
}
var ITEM_BASE = "group relative flex w-full cursor-pointer items-center gap-2 rounded-[9px] px-2.5 py-1.5 text-left text-[13.5px] font-medium tracking-[-0.01em] text-ink outline-none transition-colors duration-100 select-none data-highlighted:text-ink data-disabled:cursor-not-allowed data-disabled:opacity-40";
var CONTENT_CLS = "isolate z-50 max-h-(--available-height) min-w-44 overscroll-contain overflow-y-auto rounded-[14px] border border-transparent bg-overlay/97 p-[5px] text-ink shadow-overlay backdrop-blur-md backdrop-saturate-150 outline-none";
function withPill(children) {
  return typeof children === "function" ? (state) => /* @__PURE__ */ jsxDEV29(Fragment9, {
    children: [
      /* @__PURE__ */ jsxDEV29(HighlightPill, {
        className: "rounded-[9px]"
      }, undefined, false, undefined, this),
      children(state)
    ]
  }, undefined, true, undefined, this) : /* @__PURE__ */ jsxDEV29(Fragment9, {
    children: [
      /* @__PURE__ */ jsxDEV29(HighlightPill, {
        className: "rounded-[9px]"
      }, undefined, false, undefined, this),
      children
    ]
  }, undefined, true, undefined, this);
}
function MenuContent({ sideOffset = 6, collisionPadding = 12, className, children, ...props }) {
  return /* @__PURE__ */ jsxDEV29(SdkMenuContent, {
    sideOffset,
    collisionPadding,
    className: cn2(CONTENT_CLS, className),
    ...props,
    children: withPill(children)
  }, undefined, false, undefined, this);
}
function MenuSubContent({ sideOffset = 4, collisionPadding = 12, className, children, ...props }) {
  return /* @__PURE__ */ jsxDEV29(SdkMenuSubContent, {
    sideOffset,
    collisionPadding,
    className: cn2(CONTENT_CLS, className),
    ...props,
    children: withPill(children)
  }, undefined, false, undefined, this);
}
function MenuItem({ tone = "default", destructive, shortcut, className, children, ...props }) {
  const isDanger = destructive ?? tone === "danger";
  const fmt = shortcut ? formatShortcut(shortcut) : undefined;
  return /* @__PURE__ */ jsxDEV29(SdkMenuItem, {
    destructive: isDanger,
    "aria-keyshortcuts": shortcut ? ariaKeyshortcuts(shortcut) : undefined,
    className: cn2(ITEM_BASE, isDanger && "text-danger-ink data-highlighted:text-danger-ink", className),
    ...props,
    children: typeof children === "function" ? (state) => /* @__PURE__ */ jsxDEV29(Fragment9, {
      children: [
        children(state),
        fmt && /* @__PURE__ */ jsxDEV29(MenuShortcut, {
          children: fmt
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this) : /* @__PURE__ */ jsxDEV29(Fragment9, {
      children: [
        children,
        fmt && /* @__PURE__ */ jsxDEV29(MenuShortcut, {
          children: fmt
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this)
  }, undefined, false, undefined, this);
}
function MenuCheckboxItem({ className, children, ...props }) {
  return /* @__PURE__ */ jsxDEV29(SdkMenuCheckboxItem, {
    className: cn2(ITEM_BASE, "justify-between", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxDEV29("span", {
        className: "flex min-w-0 flex-1 items-center gap-2 truncate",
        children
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV29(SdkMenuItemIndicator, {
        className: "ml-auto inline-flex shrink-0 items-center text-ink",
        children: /* @__PURE__ */ jsxDEV29(Icon, {
          name: "checkmark",
          size: 14
        }, undefined, false, undefined, this)
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
function MenuRadioItem({ value, className, children, ...props }) {
  const scope = useContext(RadioScope);
  return /* @__PURE__ */ jsxDEV29(SdkMenuRadioItem, {
    value: scope === null ? value : encode(scope, value),
    className: cn2(ITEM_BASE, "justify-between", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxDEV29("span", {
        className: "flex min-w-0 flex-1 items-center gap-2 truncate",
        children
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV29(SdkMenuItemIndicator, {
        className: "ml-auto inline-flex shrink-0 items-center text-accent",
        children: /* @__PURE__ */ jsxDEV29("span", {
          className: "block h-1.5 w-1.5 rounded-full bg-current",
          "aria-hidden": "true"
        }, undefined, false, undefined, this)
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
function MenuSubTrigger({ className, children, ...props }) {
  return /* @__PURE__ */ jsxDEV29(SdkMenuSubTrigger, {
    className: cn2(ITEM_BASE, "justify-between data-open:bg-well", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxDEV29("span", {
        className: "flex min-w-0 flex-1 items-center gap-2 truncate",
        children
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV29("svg", {
        viewBox: "0 0 16 16",
        fill: "none",
        className: "ml-auto h-3.5 w-3.5 shrink-0 text-ink-muted",
        "aria-hidden": "true",
        children: /* @__PURE__ */ jsxDEV29("path", {
          d: "M6.5 4.5 10 8l-3.5 3.5",
          stroke: "currentColor",
          strokeWidth: "1.5",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        }, undefined, false, undefined, this)
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
function MenuGroupLabel({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV29(SdkMenuGroupLabel, {
    className: cn2("px-2.5 pt-2 pb-1 text-[11px] font-medium text-ink-subtle select-none", className),
    ...props
  }, undefined, false, undefined, this);
}
function MenuSeparator({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV29(SdkMenuSeparator, {
    className: cn2("my-1 h-px bg-border", className),
    ...props
  }, undefined, false, undefined, this);
}
function MenuShortcut({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV29(SdkMenuShortcut, {
    render: /* @__PURE__ */ jsxDEV29(Kbd, {}, undefined, false, undefined, this),
    className: cn2("ml-auto", className),
    ...props
  }, undefined, false, undefined, this);
}
function MenuItemIcon({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV29(SdkMenuItemIcon, {
    className: cn2("inline-flex h-4 w-4 shrink-0 items-center justify-center text-ink-muted group-data-highlighted:text-ink group-data-destructive:text-danger-ink", className),
    ...props
  }, undefined, false, undefined, this);
}
function MenuItemIndicator({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV29(SdkMenuItemIndicator, {
    className: cn2("ml-auto inline-flex shrink-0 items-center text-ink", className),
    ...props
  }, undefined, false, undefined, this);
}
// src/components/modal.tsx
import { jsxDEV as jsxDEV30 } from "react/jsx-dev-runtime";
"use client";
var SIZE_CLASSES3 = {
  sm: "w-[min(92vw,25rem)]",
  md: "w-[min(92vw,32rem)]",
  lg: "w-[min(94vw,44rem)]",
  xl: "w-[min(96vw,58rem)]"
};
function Modal({
  open = true,
  onClose,
  title,
  titleIcon,
  headerRight,
  footer,
  size = "md",
  testId,
  closeTestId,
  className,
  bodyClassName,
  backdropClassName,
  children
}) {
  return /* @__PURE__ */ jsxDEV30(SdkDialog, {
    open,
    onOpenChange: (next) => {
      if (!next)
        onClose();
    },
    children: [
      /* @__PURE__ */ jsxDEV30(DialogBackdrop, {
        "data-testid": "sheet-backdrop",
        tabIndex: -1,
        className: cn2("z-100", backdropClassName)
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV30(DialogContent, {
        "data-testid": testId,
        className: cn2("z-101 flex max-h-[86vh] flex-col overflow-hidden p-0", SIZE_CLASSES3[size], className),
        children: [
          title !== undefined && /* @__PURE__ */ jsxDEV30("div", {
            className: "flex shrink-0 items-center justify-between gap-2 border-b border-border px-4 py-2.5",
            children: [
              /* @__PURE__ */ jsxDEV30(DialogTitle, {
                className: "flex min-w-0 items-center gap-2 text-[14.5px] font-semibold",
                children: [
                  titleIcon,
                  /* @__PURE__ */ jsxDEV30("span", {
                    className: "truncate",
                    children: title
                  }, undefined, false, undefined, this)
                ]
              }, undefined, true, undefined, this),
              /* @__PURE__ */ jsxDEV30("div", {
                className: "flex shrink-0 items-center gap-1.5",
                children: [
                  headerRight,
                  /* @__PURE__ */ jsxDEV30(IconButton, {
                    type: "button",
                    "aria-label": "Close",
                    "data-testid": closeTestId,
                    variant: "outline",
                    shape: "round",
                    className: "-mr-1 text-ink-muted hover:text-ink",
                    onClick: onClose,
                    children: /* @__PURE__ */ jsxDEV30(Icon, {
                      name: "close",
                      size: 15
                    }, undefined, false, undefined, this)
                  }, undefined, false, undefined, this)
                ]
              }, undefined, true, undefined, this)
            ]
          }, undefined, true, undefined, this),
          /* @__PURE__ */ jsxDEV30("div", {
            className: cn2("flex min-h-0 flex-1 flex-col overflow-y-auto px-4 py-3.5", bodyClassName),
            children
          }, undefined, false, undefined, this),
          footer && /* @__PURE__ */ jsxDEV30("div", {
            className: "flex shrink-0 items-center justify-end gap-2 border-t border-border px-4 py-2.5",
            children: footer
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
// src/components/motion.tsx
import { createContext as createContext2, useContext as useContext2, useEffect as useEffect5, useRef as useRef7, useState as useState7 } from "react";
import { jsxDEV as jsxDEV31 } from "react/jsx-dev-runtime";
"use client";
var ModalOpenCtx = createContext2(true);
function useModalOpen() {
  return useContext2(ModalOpenCtx);
}
function AnimatedModalOutlet({ activeKey, render, exitMs = 190 }) {
  const [renderedKey, setRenderedKey] = useState7(activeKey);
  const [open, setOpen] = useState7(activeKey !== null);
  const timerRef = useRef7(null);
  useEffect5(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (activeKey !== null) {
      setRenderedKey(activeKey);
      setOpen(true);
    } else if (renderedKey !== null) {
      setOpen(false);
      timerRef.current = setTimeout(() => {
        setRenderedKey(null);
        timerRef.current = null;
      }, exitMs);
    }
    return () => {
      if (timerRef.current)
        clearTimeout(timerRef.current);
    };
  }, [activeKey, exitMs]);
  if (renderedKey === null)
    return null;
  return /* @__PURE__ */ jsxDEV31(ModalOpenCtx.Provider, {
    value: open,
    children: render(renderedKey)
  }, undefined, false, undefined, this);
}
var STAGE_CLASSES = {
  stage: "poetic-stage-enter",
  enter: "poetic-enter",
  pop: "poetic-pop-in"
};
function TransitionStage({
  stageKey,
  variant = "stage",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxDEV31("div", {
    className: cn2(STAGE_CLASSES[variant], className),
    ...props
  }, stageKey, false, undefined, this);
}
// src/components/play-banner.tsx
import { useMemo } from "react";
import { jsxDEV as jsxDEV32 } from "react/jsx-dev-runtime";
"use client";
var PLAY_HUES = ["clay", "vermilion", "moss", "ochre"];
var PLAY_BANNER_PATTERNS = ["swell", "sunburst", "rings", "horizon", "chevron", "beams"];
var PLAY_STEPS = ["light", "base", "shade"];
function hashSeed2(input) {
  let h = 2166136261;
  for (let i = 0;i < input.length; i++)
    h = Math.imul(h ^ input.charCodeAt(i), 16777619);
  return h >>> 0;
}
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = a + 1831565813 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
var clamp01 = (v) => v < 0 ? 0 : v > 1 ? 1 : v;
var smoothstep = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
var pickPlayHue = (seed) => PLAY_HUES[Math.floor(mulberry32(hashSeed2(`hue:${seed}`))() * PLAY_HUES.length)];
var pickPlayBannerPattern = (seed) => PLAY_BANNER_PATTERNS[Math.floor(mulberry32(hashSeed2(`pattern:${seed}`))() * PLAY_BANNER_PATTERNS.length)];
function spreadPlayHues(seeds) {
  const recent = [];
  return seeds.map((seed) => {
    const pref = pickPlayHue(seed);
    const start = PLAY_HUES.indexOf(pref);
    const chosen = PLAY_HUES.map((_, o) => PLAY_HUES[(start + o) % PLAY_HUES.length]).find((c) => !recent.includes(c)) ?? pref;
    recent.push(chosen);
    if (recent.length >= PLAY_HUES.length)
      recent.shift();
    return chosen;
  });
}
function generatePlayBanner({ seed = "poetic", hue, pattern, cols = 36, rows = 10 } = {}) {
  const safeCols = Math.max(4, Math.round(cols)), safeRows = Math.max(2, Math.round(rows));
  const resolvedHue = hue ?? pickPlayHue(seed), resolvedPattern = pattern ?? pickPlayBannerPattern(seed);
  const rng = mulberry32(hashSeed2(`params:${seed}:${resolvedPattern}`));
  const flipX = rng() > 0.5, flipY = rng() > 0.5, phase = rng() * Math.PI * 2, p1 = rng(), p2 = rng();
  const aspect = safeCols / safeRows, fx = 0.14 + rng() * 0.72, fy = 0.16 + rng() * 0.68;
  const buckets = [[], [], []];
  for (let y = 0;y < safeRows; y++) {
    let runStep = -1, runStart = 0;
    const flush = (endX) => {
      if (runStep >= 0 && endX > runStart)
        buckets[runStep].push(`M${runStart} ${y}h${endX - runStart}v1h-${endX - runStart}z`);
    };
    for (let x = 0;x < safeCols; x++) {
      const nx = flipX ? 1 - (x + 0.5) / safeCols : (x + 0.5) / safeCols;
      const ny = flipY ? 1 - (y + 0.5) / safeRows : (y + 0.5) / safeRows;
      let tone;
      if (resolvedPattern === "swell")
        tone = nx * 0.52 + ny * 0.48 + Math.sin(nx * (4.2 + p1 * 3) + ny * 2.1 + phase) * 0.16;
      else if (resolvedPattern === "sunburst") {
        const maxD = Math.hypot(Math.max(fx, 1 - fx) * aspect, Math.max(fy, 1 - fy));
        tone = Math.pow(Math.hypot((nx - fx) * aspect, ny - fy) / Math.max(0.01, maxD), 0.85) * 1.04;
      } else if (resolvedPattern === "rings") {
        const d = Math.hypot((nx - fx) * aspect, ny - fy);
        tone = 0.5 + 0.4 * Math.cos(d * (5.2 + p1 * 3.2) + phase) + (d * 0.14 - 0.12);
      } else if (resolvedPattern === "horizon") {
        const r1 = 0.34 + 0.13 * Math.sin(nx * (3.4 + p1 * 2.2) + phase);
        const r2 = 0.67 + 0.12 * Math.sin(nx * (4.8 + p2 * 2.4) + phase + 2);
        tone = smoothstep(r1 - 0.16, r1 + 0.16, ny) * 0.52 + smoothstep(r2 - 0.16, r2 + 0.16, ny) * 0.48;
      } else if (resolvedPattern === "chevron") {
        tone = 0.5 + 0.45 * Math.sin((Math.abs(ny - (0.35 + p2 * 0.3)) * 1.15 + nx * aspect * 0.42) * (4.8 + p1 * 2.6) + phase);
      } else {
        const beam = 0.5 + 0.5 * Math.cos((nx * (1.25 + p2 * 0.4) + ny * 0.52) * (5.2 + p1 * 3) + phase);
        tone = 0.9 - beam * (0.78 - ny * 0.22);
      }
      const scaled = Math.min(1.999, clamp01(tone) * 2), lo = Math.floor(scaled);
      const step = Math.min(2, lo + (scaled - lo > thresholdAt2("bayer4", x, y) ? 1 : 0));
      if (step !== runStep) {
        flush(x);
        runStep = step;
        runStart = x;
      }
    }
    flush(safeCols);
  }
  return { hue: resolvedHue, pattern: resolvedPattern, cols: safeCols, rows: safeRows, paths: [buckets[0].join(""), buckets[1].join(""), buckets[2].join("")] };
}
function PlayBanner({ seed = "poetic", hue, pattern, cols = 36, rows = 10, className, ...props }) {
  const spec = useMemo(() => generatePlayBanner({ seed, hue, pattern, cols, rows }), [seed, hue, pattern, cols, rows]);
  return /* @__PURE__ */ jsxDEV32("svg", {
    "aria-hidden": "true",
    "data-play-hue": spec.hue,
    "data-play-pattern": spec.pattern,
    viewBox: `0 0 ${spec.cols} ${spec.rows}`,
    preserveAspectRatio: "xMidYMid slice",
    shapeRendering: "crispEdges",
    className: cn2("pointer-events-none block size-full select-none", className),
    ...props,
    children: PLAY_STEPS.map((step, i) => spec.paths[i] ? /* @__PURE__ */ jsxDEV32("path", {
      d: spec.paths[i],
      fill: `var(--poetic-play-${spec.hue}-${step})`
    }, step, false, undefined, this) : null)
  }, undefined, false, undefined, this);
}
// src/components/progress.tsx
import {
  Progress as SdkProgress,
  ProgressIndicator as SdkProgressIndicator,
  ProgressLabel as SdkProgressLabel,
  ProgressTrack as SdkProgressTrack,
  ProgressValue as SdkProgressValue
} from "@ui-sdk/react/progress";
import { useId as useId2, useLayoutEffect as useLayoutEffect3, useRef as useRef8, useState as useState8 } from "react";
import { jsxDEV as jsxDEV33, Fragment as Fragment10 } from "react/jsx-dev-runtime";
"use client";
var TRACK_SIZE = { xs: "h-1.5", sm: "h-2", md: "h-2.5" };
var DEW_TONE2 = { accent: "accent", success: "success", warning: "warning", danger: "danger", info: "info" };
var INDICATOR_TONE = {
  primary: "bg-primary",
  accent: "bg-accent",
  success: "bg-success-ink",
  warning: "bg-warning-ink",
  danger: "bg-danger-solid",
  info: "bg-info-ink"
};
var RING_STROKE_TONE = {
  primary: "stroke-primary",
  accent: "stroke-accent",
  success: "stroke-success-ink",
  warning: "stroke-warning-ink",
  danger: "stroke-danger-solid",
  info: "stroke-info-ink"
};
var SURGE_MS = 560;
var SURGE_CELL = 2;
var BAYER_4 = getThresholdMap2("bayer4");
function buildShorelinePath(solidX, frontX, width, height, band, t, rtl) {
  const from = Math.max(0, Math.floor(solidX / SURGE_CELL));
  const to = Math.min(Math.ceil(width / SURGE_CELL), Math.ceil(Math.min(width, frontX) / SURGE_CELL));
  if (to <= from)
    return "";
  const rows = Math.max(1, Math.ceil(height / SURGE_CELL));
  const waveAmp = 0.14 * (1 - t), phase = t * 5.2;
  let d = "";
  for (let row = 0;row < rows; row++) {
    const wave = Math.sin(row / rows * Math.PI + phase) * waveAmp;
    const rowMask = (row & 3) * 4, py = row * SURGE_CELL;
    for (let col = from;col < to; col++) {
      const tone = 1 - (col * SURGE_CELL + SURGE_CELL * 0.5 - solidX) / band + wave;
      if (tone >= (BAYER_4.ranks[rowMask + (col & 3)] + 0.5) / BAYER_4.steps) {
        d += `M${rtl ? width - (col + 1) * SURGE_CELL : col * SURGE_CELL} ${py}h${SURGE_CELL}v${SURGE_CELL}h-${SURGE_CELL}z`;
      }
    }
  }
  return d;
}
function Progress({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV33(SdkProgress, {
    className: cn2("flex w-full flex-col gap-1.5", className),
    ...props
  }, undefined, false, undefined, this);
}
function ProgressLabel({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV33(SdkProgressLabel, {
    className: cn2("text-xs font-medium tracking-[-0.01em] text-ink", className),
    ...props
  }, undefined, false, undefined, this);
}
function ProgressValue({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV33(SdkProgressValue, {
    className: cn2("poetic-data text-xs text-ink-muted", className),
    ...props
  }, undefined, false, undefined, this);
}
function ProgressTrack({ size = "sm", className, ...props }) {
  return /* @__PURE__ */ jsxDEV33(SdkProgressTrack, {
    className: cn2("poetic-dew-well relative w-full overflow-hidden rounded-full", TRACK_SIZE[size], className),
    ...props
  }, undefined, false, undefined, this);
}
function ProgressIndicator({ tone = "primary", className, ...props }) {
  return /* @__PURE__ */ jsxDEV33(SdkProgressIndicator, {
    className: cn2("relative h-full overflow-hidden rounded-full transition-[width] duration-300 ease-(--poetic-liquid-ease) [&:has([data-surging])]:transition-none motion-reduce:transition-none", className),
    ...props,
    children: ({ percent }) => /* @__PURE__ */ jsxDEV33(ProgressFill, {
      percent,
      tone
    }, undefined, false, undefined, this)
  }, undefined, false, undefined, this);
}
function ProgressFill({ percent, tone }) {
  const reducedMotion = usePrefersReducedMotion2();
  const maskId = `poetic-prog-${useId2().replaceAll(":", "")}`;
  const [surging, setSurging] = useState8(false);
  const fillRef = useRef8(null);
  const maskRef = useRef8(null);
  const solidRef = useRef8(null);
  const pixelsRef = useRef8(null);
  const lastPctRef = useRef8(percent);
  const runRef = useRef8(null);
  const rafRef = useRef8(0);
  useLayoutEffect3(() => {
    cancelAnimationFrame(rafRef.current);
    const prev = lastPctRef.current;
    lastPctRef.current = percent;
    if (reducedMotion || percent == null || prev == null || percent <= prev || percent <= 0) {
      runRef.current = null;
      setSurging(false);
      return;
    }
    const fromPct = runRef.current ? Math.min(runRef.current.headPct, prev) : prev;
    const run = { fromPct, toPct: percent, headPct: fromPct, startMs: performance.now() };
    runRef.current = run;
    setSurging(true);
    const paint = (now) => {
      const fill = fillRef.current, mask = maskRef.current, solid = solidRef.current, pixels = pixelsRef.current;
      if (!fill || !mask || !solid || !pixels)
        return false;
      const { clientWidth: width, clientHeight: height } = fill;
      if (width <= 0 || height <= 0)
        return true;
      const t = Math.min(1, (now - run.startMs) / SURGE_MS);
      const eased = 1 - (1 - t) ** 3;
      const startX = run.fromPct / run.toPct * width;
      const span = Math.max(0, width - startX);
      const band = Math.min(Math.max(14, span * 0.65), 28);
      const frontX = startX + eased * (span + band);
      const solidX = Math.max(startX, Math.min(width, frontX - band));
      run.headPct = run.fromPct + eased * (run.toPct - run.fromPct);
      const rtl = getComputedStyle(fill).direction === "rtl";
      mask.setAttribute("width", String(width));
      mask.setAttribute("height", String(height));
      solid.setAttribute("x", String(rtl ? width - solidX : 0));
      solid.setAttribute("width", String(solidX));
      solid.setAttribute("height", String(height));
      pixels.setAttribute("d", t >= 1 ? "" : buildShorelinePath(solidX, frontX, width, height, band, t, rtl));
      return t < 1;
    };
    paint(run.startMs);
    const step = (now) => {
      if (paint(now))
        rafRef.current = requestAnimationFrame(step);
      else {
        runRef.current = null;
        setSurging(false);
      }
    };
    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [percent, reducedMotion]);
  const dewTone = DEW_TONE2[tone];
  const maskUrl = surging ? `url(#${maskId})` : undefined;
  return /* @__PURE__ */ jsxDEV33(Fragment10, {
    children: [
      /* @__PURE__ */ jsxDEV33("svg", {
        "aria-hidden": "true",
        width: 0,
        height: 0,
        className: "pointer-events-none absolute",
        children: /* @__PURE__ */ jsxDEV33("defs", {
          children: /* @__PURE__ */ jsxDEV33("mask", {
            ref: maskRef,
            id: maskId,
            maskUnits: "userSpaceOnUse",
            x: 0,
            y: 0,
            width: 0,
            height: 0,
            children: [
              /* @__PURE__ */ jsxDEV33("rect", {
                ref: solidRef,
                x: 0,
                y: 0,
                width: 0,
                height: 0,
                fill: "white"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV33("path", {
                ref: pixelsRef,
                fill: "white",
                shapeRendering: "crispEdges"
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this)
        }, undefined, false, undefined, this)
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV33("span", {
        ref: fillRef,
        "data-surging": surging ? "" : undefined,
        "data-dew-tone": dewTone,
        "data-flush": dewTone ? "" : undefined,
        className: cn2("absolute inset-0 rounded-full", dewTone ? "poetic-dew" : INDICATOR_TONE[tone]),
        style: maskUrl ? { mask: maskUrl, WebkitMask: maskUrl } : undefined,
        children: dewTone && /* @__PURE__ */ jsxDEV33(DewLayers, {}, undefined, false, undefined, this)
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
function ProgressBar({ label, showValue = false, size = "sm", tone = "primary", ...props }) {
  return /* @__PURE__ */ jsxDEV33(Progress, {
    ...props,
    children: [
      (label || showValue) && /* @__PURE__ */ jsxDEV33("div", {
        className: "flex items-center justify-between gap-2",
        children: [
          label ? /* @__PURE__ */ jsxDEV33(ProgressLabel, {
            children: label
          }, undefined, false, undefined, this) : /* @__PURE__ */ jsxDEV33("span", {}, undefined, false, undefined, this),
          showValue && /* @__PURE__ */ jsxDEV33(ProgressValue, {}, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this),
      /* @__PURE__ */ jsxDEV33(ProgressTrack, {
        size,
        children: /* @__PURE__ */ jsxDEV33(ProgressIndicator, {
          tone
        }, undefined, false, undefined, this)
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
function StackedProgressBar({ segments, total, size = "sm", className, ...props }) {
  const sum = total ?? segments.reduce((acc, s) => acc + Math.max(0, s.value), 0);
  const denom = sum > 0 ? sum : 1;
  return /* @__PURE__ */ jsxDEV33("div", {
    role: "img",
    className: cn2("poetic-dew-well flex w-full gap-0.5 overflow-hidden rounded-full", TRACK_SIZE[size], className),
    ...props,
    children: segments.map((seg, i) => {
      const pct = Math.max(0, Math.min(100, Math.max(0, seg.value) / denom * 100));
      if (pct <= 0)
        return null;
      return /* @__PURE__ */ jsxDEV33("span", {
        title: seg.label ? `${seg.label}: ${seg.value}` : undefined,
        className: cn2("h-full transition-[width] duration-300 ease-(--poetic-ease) motion-reduce:transition-none", !seg.color && INDICATOR_TONE[seg.tone ?? "primary"]),
        style: { width: `${pct}%`, backgroundColor: seg.color }
      }, seg.label ?? i, false, undefined, this);
    })
  }, undefined, false, undefined, this);
}
function ProgressRing({ value = 0, max = 100, size = 28, strokeWidth = 3, tone = "primary", color, empty = false, children, className, ...props }) {
  const safeMax = max > 0 ? max : 100;
  const clamped = value == null ? 0 : Math.max(0, Math.min(safeMax, value));
  const ratio = clamped / safeMax;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  return /* @__PURE__ */ jsxDEV33("div", {
    role: "progressbar",
    "aria-valuemin": 0,
    "aria-valuemax": safeMax,
    "aria-valuenow": value == null ? undefined : clamped,
    className: cn2("relative inline-flex shrink-0 items-center justify-center", className),
    style: { width: size, height: size },
    ...props,
    children: [
      /* @__PURE__ */ jsxDEV33("svg", {
        width: size,
        height: size,
        viewBox: `0 0 ${size} ${size}`,
        className: "-rotate-90",
        "aria-hidden": "true",
        children: [
          /* @__PURE__ */ jsxDEV33("circle", {
            cx: size / 2,
            cy: size / 2,
            r: radius,
            fill: "none",
            strokeWidth,
            strokeDasharray: empty ? "2.5 2.5" : undefined,
            className: "stroke-well-focus"
          }, undefined, false, undefined, this),
          !empty && ratio > 0 && /* @__PURE__ */ jsxDEV33("circle", {
            cx: size / 2,
            cy: size / 2,
            r: radius,
            fill: "none",
            strokeWidth,
            strokeLinecap: "round",
            strokeDasharray: circumference,
            strokeDashoffset: circumference * (1 - ratio),
            style: color ? { stroke: color } : undefined,
            className: cn2("transition-[stroke-dashoffset] duration-300 ease-(--poetic-ease) motion-reduce:transition-none", !color && RING_STROKE_TONE[tone])
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this),
      children && /* @__PURE__ */ jsxDEV33("span", {
        className: "absolute inset-0 flex items-center justify-center",
        children
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
// src/components/resizable.tsx
import {
  createResizableController,
  Resizable as SdkResizable,
  ResizableHandle as SdkResizableHandle,
  ResizablePanel as SdkResizablePanel
} from "@ui-sdk/react/resizable";
import { jsxDEV as jsxDEV34 } from "react/jsx-dev-runtime";
"use client";
function SplitPane({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV34(SdkResizable, {
    className: cn2("flex h-full w-full min-h-0 min-w-0 data-[orientation=vertical]:flex-col", className),
    ...props
  }, undefined, false, undefined, this);
}
function SplitPanePanel({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV34(SdkResizablePanel, {
    className: cn2("min-h-0 min-w-0 overflow-hidden data-collapsed:pointer-events-none", className),
    ...props
  }, undefined, false, undefined, this);
}
function SplitPaneHandle({ className, children, ...props }) {
  return /* @__PURE__ */ jsxDEV34(SdkResizableHandle, {
    className: cn2("group relative flex shrink-0 items-center justify-center bg-transparent outline-none select-none data-[orientation=horizontal]:w-px data-[orientation=horizontal]:cursor-col-resize data-[orientation=vertical]:h-px data-[orientation=vertical]:cursor-row-resize", className),
    ...props,
    children: children ?? /* @__PURE__ */ jsxDEV34("span", {
      "aria-hidden": "true",
      className: "pointer-events-none block bg-border transition-[background-color,width,height] duration-150 group-hover:bg-border-strong group-focus-visible:bg-focus group-data-dragging:bg-ink-muted group-data-[orientation=horizontal]:h-full group-data-[orientation=horizontal]:w-px group-hover:group-data-[orientation=horizontal]:w-[2px] group-data-dragging:group-data-[orientation=horizontal]:w-[2px] group-data-[orientation=vertical]:h-px group-data-[orientation=vertical]:w-full group-hover:group-data-[orientation=vertical]:h-[2px] group-data-dragging:group-data-[orientation=vertical]:h-[2px]"
    }, undefined, false, undefined, this)
  }, undefined, false, undefined, this);
}
function ResizableSidebar({
  sidebar,
  children,
  defaultSize = "240px",
  minSize = "180px",
  maxSize = "360px",
  collapsible = true,
  collapsedSize = 0,
  handleLabel = "Resize sidebar",
  sidebarClassName,
  mainClassName,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxDEV34(SplitPane, {
    orientation: "horizontal",
    className,
    ...props,
    children: [
      /* @__PURE__ */ jsxDEV34(SplitPanePanel, {
        defaultSize,
        minSize,
        maxSize,
        collapsible,
        collapsedSize,
        className: cn2("bg-surface-subtle", sidebarClassName),
        children: sidebar
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV34(SplitPaneHandle, {
        "aria-label": handleLabel
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV34(SplitPanePanel, {
        className: cn2("flex-1 bg-canvas", mainClassName),
        children
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
// src/components/segmented-control.tsx
import {
  createSegmentedControlController,
  SegmentedControl as SdkSegmentedControl,
  SegmentedControlIndicator as SdkSegmentedControlIndicator,
  SegmentedControlItem as SdkSegmentedControlItem
} from "@ui-sdk/react/segmented-control";
import { jsxDEV as jsxDEV35 } from "react/jsx-dev-runtime";
"use client";
function SegmentedControl({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxDEV35(SdkSegmentedControl, {
    className: cn2("poetic-dew-well inline-flex items-center rounded-[12px] p-[3px] text-xs data-disabled:opacity-45", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxDEV35(SegmentedControlIndicator, {}, undefined, false, undefined, this),
      children
    ]
  }, undefined, true, undefined, this);
}
function SegmentedControlIndicator({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxDEV35(SdkSegmentedControlIndicator, {
    "data-dew-tone": "white",
    className: cn2("poetic-dew rounded-[9px] [--poetic-dew-drop:light-dark(oklch(0.2_0.03_265/0.14),oklch(0_0_0/0.65))]", className),
    ...props,
    children: /* @__PURE__ */ jsxDEV35(DewLayers, {}, undefined, false, undefined, this)
  }, undefined, false, undefined, this);
}
function SegmentedControlItem({
  size = "sm",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxDEV35(SdkSegmentedControlItem, {
    className: cn2("relative inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[9px] px-3 font-medium tracking-[-0.01em] text-ink-muted transition-colors duration-150 select-none hover:text-ink data-checked:text-ink data-disabled:cursor-not-allowed data-disabled:opacity-40", size === "sm" ? "min-h-7 text-[12.5px]" : "min-h-8 text-[13.5px]", className),
    ...props
  }, undefined, false, undefined, this);
}
// src/components/select.tsx
import {
  Select as SdkSelect,
  SelectContent as SdkSelectContent,
  SelectItem as SdkSelectItem,
  SelectItemIndicator as SdkSelectItemIndicator,
  SelectLabel as SdkSelectLabel,
  SelectTrigger as SdkSelectTrigger,
  SelectValue as SdkSelectValue
} from "@ui-sdk/react/select";
import { jsxDEV as jsxDEV36, Fragment as Fragment11 } from "react/jsx-dev-runtime";
"use client";
function SelectLabel({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV36(SdkSelectLabel, {
    className: cn2("text-xs font-medium text-ink-muted", className),
    ...props
  }, undefined, false, undefined, this);
}
function SelectTrigger({ className, children, ...props }) {
  return /* @__PURE__ */ jsxDEV36(SdkSelectTrigger, {
    className: cn2("poetic-tl-secondary group inline-flex min-h-8 cursor-pointer items-center justify-between gap-2 rounded-[10px] px-3 text-[13.5px] font-medium tracking-[-0.01em] transition-[box-shadow,background-color,scale] duration-150 ease-out will-change-[scale] enabled:active:scale-(--poetic-press-scale) enabled:active:duration-100 motion-reduce:active:scale-100 data-disabled:cursor-not-allowed data-disabled:opacity-45", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxDEV36("span", {
        className: "truncate",
        children
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV36("svg", {
        viewBox: "0 0 16 16",
        fill: "none",
        className: "h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform duration-200 ease-(--poetic-liquid-ease) group-data-open:rotate-180",
        "aria-hidden": "true",
        children: /* @__PURE__ */ jsxDEV36("path", {
          d: "M4.5 6.5L8 10l3.5-3.5",
          stroke: "currentColor",
          strokeWidth: "1.5",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        }, undefined, false, undefined, this)
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
function SelectContent({ className, children, ...props }) {
  return /* @__PURE__ */ jsxDEV36(SdkSelectContent, {
    className: cn2("isolate z-50 max-h-72 min-w-(--anchor-width) overscroll-contain overflow-y-auto rounded-[14px] border border-transparent bg-overlay/97 p-[5px] text-[13.5px] text-ink shadow-overlay backdrop-blur-md backdrop-saturate-150", className),
    ...props,
    children: typeof children === "function" ? (state) => /* @__PURE__ */ jsxDEV36(Fragment11, {
      children: [
        /* @__PURE__ */ jsxDEV36(HighlightPill, {
          className: "rounded-[9px]"
        }, undefined, false, undefined, this),
        children(state)
      ]
    }, undefined, true, undefined, this) : /* @__PURE__ */ jsxDEV36(Fragment11, {
      children: [
        /* @__PURE__ */ jsxDEV36(HighlightPill, {
          className: "rounded-[9px]"
        }, undefined, false, undefined, this),
        children
      ]
    }, undefined, true, undefined, this)
  }, undefined, false, undefined, this);
}
function SelectItem({ className, children, ...props }) {
  return /* @__PURE__ */ jsxDEV36(SdkSelectItem, {
    className: cn2("group flex cursor-pointer items-center justify-between gap-2 rounded-[9px] px-2.5 py-1.5 font-medium text-ink-muted outline-none transition-colors duration-100 select-none data-highlighted:text-ink data-selected:text-ink data-disabled:cursor-not-allowed data-disabled:opacity-40", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxDEV36("span", {
        className: "truncate",
        children
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV36("span", {
        "aria-hidden": "true",
        "data-highlight-indicator": "",
        className: "block h-1.5 w-1.5 shrink-0 rounded-full bg-ink-subtle opacity-0 transition-opacity duration-100 group-data-highlighted:opacity-100 group-data-selected:hidden"
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV36(SdkSelectItemIndicator, {
        className: "shrink-0 text-accent",
        children: /* @__PURE__ */ jsxDEV36("span", {
          className: "block h-1.5 w-1.5 rounded-full bg-current",
          "aria-hidden": "true"
        }, undefined, false, undefined, this)
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
// src/components/setting-row.tsx
import { jsxDEV as jsxDEV37 } from "react/jsx-dev-runtime";
function SettingSection({ title, description, className, children, ...props }) {
  return /* @__PURE__ */ jsxDEV37("section", {
    className: cn2("flex flex-col gap-2", className),
    ...props,
    children: [
      (title || description) && /* @__PURE__ */ jsxDEV37("div", {
        className: "px-0.5",
        children: [
          title && /* @__PURE__ */ jsxDEV37("h3", {
            className: "text-[13px] font-semibold tracking-[-0.01em] text-ink",
            children: title
          }, undefined, false, undefined, this),
          description && /* @__PURE__ */ jsxDEV37("p", {
            className: "mt-0.5 text-xs leading-relaxed text-ink-muted",
            children: description
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this),
      /* @__PURE__ */ jsxDEV37(Card, {
        className: "divide-y divide-border overflow-hidden",
        children
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
function SettingRow({ title, description, control, className, children, ...props }) {
  return /* @__PURE__ */ jsxDEV37("div", {
    className: cn2("flex items-center justify-between gap-4 px-4 py-3", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxDEV37("div", {
        className: "min-w-0 flex-1",
        children: [
          /* @__PURE__ */ jsxDEV37("div", {
            className: "text-[13.5px] font-medium text-ink",
            children: title
          }, undefined, false, undefined, this),
          description && /* @__PURE__ */ jsxDEV37("div", {
            className: "mt-0.5 text-xs leading-relaxed text-ink-muted",
            children: description
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this),
      (control ?? children) && /* @__PURE__ */ jsxDEV37("div", {
        className: "flex shrink-0 items-center gap-2",
        children: control ?? children
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
// src/components/tabs.tsx
import {
  createTabsController,
  Tabs as SdkTabs,
  TabsIndicator as SdkTabsIndicator,
  TabsList as SdkTabsList,
  TabsPanel as SdkTabsPanel,
  TabsTab as SdkTabsTab
} from "@ui-sdk/react/tabs";
import { useCallback as useCallback4, useRef as useRef9, useState as useState9 } from "react";
import { jsxDEV as jsxDEV38 } from "react/jsx-dev-runtime";
"use client";
function Tabs({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV38(SdkTabs, {
    className: cn2("flex flex-col data-[orientation=vertical]:flex-row data-[orientation=vertical]:items-start data-[orientation=vertical]:gap-6", className),
    ...props
  }, undefined, false, undefined, this);
}
function TabsList({ className, children, ref: fwdRef, onPointerOver, onPointerLeave, onFocus, onBlur, ...props }) {
  const listRef = useRef9(null);
  const [rect, setRect] = useState9({ top: 0, height: 0, visible: false, instant: true });
  const setRef = useCallback4((node) => {
    listRef.current = node;
    if (typeof fwdRef === "function")
      fwdRef(node);
    else if (fwdRef)
      fwdRef.current = node;
  }, [fwdRef]);
  const hideHover = useCallback4(() => setRect((p) => p.visible ? { ...p, visible: false } : p), []);
  const moveHoverTo = useCallback4((target) => {
    const list = listRef.current;
    if (!list || list.getAttribute("data-orientation") !== "vertical")
      return;
    const tab = target instanceof HTMLElement ? target.closest('[role="tab"]') : null;
    if (!tab || !list.contains(tab))
      return;
    if (tab.hasAttribute("data-disabled") || tab.getAttribute("aria-disabled") === "true" || tab.matches(":disabled")) {
      hideHover();
      return;
    }
    let top = 0, height = tab.offsetHeight;
    if (height > 0) {
      let n = tab;
      while (n && n !== list) {
        top += n.offsetTop;
        n = n.offsetParent;
      }
      if (n !== list) {
        const lb = list.getBoundingClientRect(), tb = tab.getBoundingClientRect();
        top = tb.top - lb.top - list.clientTop + list.scrollTop;
        height = tb.height;
      }
    } else {
      const lb = list.getBoundingClientRect(), tb = tab.getBoundingClientRect();
      top = tb.top - lb.top - list.clientTop + list.scrollTop;
      height = tb.height;
    }
    setRect((p) => p.visible && p.top === top && p.height === height ? p : { top, height, visible: true, instant: !p.visible });
  }, [hideHover]);
  return /* @__PURE__ */ jsxDEV38(SdkTabsList, {
    ref: setRef,
    onPointerOver: (e) => {
      moveHoverTo(e.target);
      onPointerOver?.(e);
    },
    onPointerLeave: (e) => {
      hideHover();
      onPointerLeave?.(e);
    },
    onFocus: (e) => {
      moveHoverTo(e.target);
      onFocus?.(e);
    },
    onBlur: (e) => {
      if (!e.currentTarget.contains(e.relatedTarget))
        hideHover();
      onBlur?.(e);
    },
    className: cn2("poetic-dew-well inline-flex flex-wrap items-center gap-0.5 rounded-[12px] p-[3px] data-[orientation=vertical]:flex data-[orientation=vertical]:flex-col data-[orientation=vertical]:flex-nowrap data-[orientation=vertical]:items-stretch data-[orientation=vertical]:gap-0.5 data-[orientation=vertical]:rounded-none data-[orientation=vertical]:bg-transparent data-[orientation=vertical]:p-0 data-[orientation=vertical]:shadow-none", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxDEV38("div", {
        "aria-hidden": "true",
        "data-tabs-hover-pill": "",
        "data-visible": rect.visible ? "" : undefined,
        "data-instant": rect.instant ? "" : undefined,
        className: "poetic-tabs-hover-pill pointer-events-none absolute inset-x-0 top-0 z-[-2] rounded-[10px] bg-well/55",
        style: { transform: `translateY(${rect.top}px)`, height: `${rect.height}px`, opacity: rect.visible ? 1 : 0 }
      }, undefined, false, undefined, this),
      children,
      /* @__PURE__ */ jsxDEV38(TabsIndicator, {}, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
function TabsIndicator({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV38(SdkTabsIndicator, {
    "data-dew-tone": "white",
    className: cn2("poetic-dew rounded-[9px] [--poetic-dew-drop:light-dark(oklch(0.2_0.03_265/0.12),oklch(0_0_0/0.65))] data-[orientation=vertical]:rounded-[10px]", className),
    ...props,
    children: /* @__PURE__ */ jsxDEV38(DewLayers, {}, undefined, false, undefined, this)
  }, undefined, false, undefined, this);
}
function TabsTab({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV38(SdkTabsTab, {
    className: cn2("group inline-flex min-h-8 cursor-pointer items-center gap-2 rounded-[9px] px-3 text-[13px] font-medium tracking-[-0.01em] text-ink-muted transition-colors duration-150 select-none hover:text-ink data-selected:text-ink data-[orientation=vertical]:w-full data-[orientation=vertical]:justify-start data-[orientation=vertical]:rounded-[10px] data-[orientation=vertical]:px-2.5 data-disabled:cursor-not-allowed data-disabled:opacity-45", className),
    ...props
  }, undefined, false, undefined, this);
}
function TabsPanel({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV38(SdkTabsPanel, {
    className: cn2("outline-none", className),
    ...props
  }, undefined, false, undefined, this);
}

// src/components/settings-sidebar.tsx
import { jsxDEV as jsxDEV39 } from "react/jsx-dev-runtime";
"use client";
function SettingsSidebar({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV39(Tabs, {
    orientation: "vertical",
    className: cn2("w-full", className),
    ...props
  }, undefined, false, undefined, this);
}
function SettingsSidebarNav({
  "aria-label": ariaLabel,
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxDEV39("div", {
    className: cn2("w-56 shrink-0", className),
    ...props,
    children: /* @__PURE__ */ jsxDEV39(TabsList, {
      "aria-label": ariaLabel,
      className: "w-full data-[orientation=vertical]:rounded-[18px] data-[orientation=vertical]:bg-well/65 data-[orientation=vertical]:p-2 data-[orientation=vertical]:shadow-[inset_0_0_0_0.5px_var(--poetic-border)]",
      children
    }, undefined, false, undefined, this)
  }, undefined, false, undefined, this);
}
function SettingsSidebarGroup({
  label,
  divided = false,
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxDEV39("div", {
    className: cn2("flex flex-col gap-0.5", className),
    ...props,
    children: [
      divided && /* @__PURE__ */ jsxDEV39(Separator, {
        className: "my-2"
      }, undefined, false, undefined, this),
      label && /* @__PURE__ */ jsxDEV39("div", {
        className: "px-2.5 pt-1.5 pb-1 text-[11px] font-medium text-ink-subtle select-none",
        children: label
      }, undefined, false, undefined, this),
      children
    ]
  }, undefined, true, undefined, this);
}
function SettingsSidebarItem({
  icon,
  trailing,
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxDEV39(TabsTab, {
    className: cn2("group justify-between", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxDEV39("span", {
        className: "flex min-w-0 items-center gap-2 truncate",
        children: [
          icon && /* @__PURE__ */ jsxDEV39("span", {
            "aria-hidden": "true",
            className: "inline-flex h-4 w-4 shrink-0 items-center justify-center text-ink-subtle group-data-selected:text-ink",
            children: icon
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV39("span", {
            className: "truncate",
            children
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this),
      trailing && /* @__PURE__ */ jsxDEV39("span", {
        className: "ml-auto shrink-0",
        children: trailing
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
// src/components/stat-card.tsx
import { jsxDEV as jsxDEV40, Fragment as Fragment12 } from "react/jsx-dev-runtime";
var DELTA_BADGE_TONE = {
  good: "success",
  bad: "danger",
  neutral: "neutral"
};
function StatBody({
  label,
  value,
  format,
  delta,
  deltaTone = "neutral",
  hint,
  icon
}) {
  return /* @__PURE__ */ jsxDEV40(Fragment12, {
    children: [
      /* @__PURE__ */ jsxDEV40("div", {
        className: "flex items-center gap-1.5 text-[12.5px] font-medium text-ink-muted",
        children: [
          icon,
          /* @__PURE__ */ jsxDEV40("span", {
            children: label
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this),
      /* @__PURE__ */ jsxDEV40("div", {
        className: "flex items-center gap-2",
        children: [
          /* @__PURE__ */ jsxDEV40("div", {
            className: "poetic-data text-[28px] leading-none font-semibold tracking-[-0.03em] text-ink",
            children: typeof value === "number" ? /* @__PURE__ */ jsxDEV40(Flow, {
              value,
              format
            }, undefined, false, undefined, this) : value
          }, undefined, false, undefined, this),
          delta !== undefined && /* @__PURE__ */ jsxDEV40(Badge, {
            size: "xs",
            tone: DELTA_BADGE_TONE[deltaTone],
            children: delta
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this),
      hint && /* @__PURE__ */ jsxDEV40("div", {
        className: "text-[12px] text-ink-subtle",
        children: hint
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
function StatCard({
  label,
  value,
  format,
  delta,
  deltaTone = "neutral",
  hint,
  icon,
  variant = "raised",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxDEV40(Card, {
    variant,
    className: cn2("flex flex-col gap-1.5 px-4 py-3.5", className),
    ...props,
    children: /* @__PURE__ */ jsxDEV40(StatBody, {
      label,
      value,
      format,
      delta,
      deltaTone,
      hint,
      icon
    }, undefined, false, undefined, this)
  }, undefined, false, undefined, this);
}
function StatBar({ caption, items, className, ...props }) {
  return /* @__PURE__ */ jsxDEV40("div", {
    className: cn2("flex flex-col gap-2", className),
    ...props,
    children: [
      caption && /* @__PURE__ */ jsxDEV40("div", {
        className: "px-0.5 text-[12.5px] text-ink-subtle",
        children: caption
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV40(Card, {
        className: "grid divide-y divide-border sm:grid-flow-col sm:auto-cols-fr sm:divide-x sm:divide-y-0",
        children: items.map((item, i) => /* @__PURE__ */ jsxDEV40("div", {
          className: "flex flex-col gap-1.5 px-4 py-3.5",
          children: /* @__PURE__ */ jsxDEV40(StatBody, {
            ...item
          }, undefined, false, undefined, this)
        }, typeof item.label === "string" ? item.label : i, false, undefined, this))
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
// src/components/switch.tsx
import {
  Switch as SdkSwitch,
  SwitchThumb as SdkSwitchThumb
} from "@ui-sdk/react/switch";
import { jsxDEV as jsxDEV41 } from "react/jsx-dev-runtime";
"use client";
function Switch({ tone = "accent", className, ...props }) {
  return /* @__PURE__ */ jsxDEV41(SdkSwitch, {
    className: cn2("poetic-dew-well group relative inline-flex h-[26px] w-[46px] shrink-0 cursor-pointer items-center rounded-full p-[3px] select-none data-disabled:cursor-not-allowed data-disabled:opacity-45", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxDEV41("span", {
        "aria-hidden": "true",
        "data-dew-tone": tone,
        "data-flush": "",
        className: "poetic-dew poetic-switch-fill pointer-events-none absolute inset-0 rounded-full",
        children: /* @__PURE__ */ jsxDEV41(DewLayers, {}, undefined, false, undefined, this)
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV41(SwitchThumb, {
        className: "relative"
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
function SwitchThumb({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV41(SdkSwitchThumb, {
    "data-dew-tone": "white",
    className: cn2("poetic-dew pointer-events-none block h-5 w-5 rounded-full [--poetic-dew-drop:light-dark(oklch(0.2_0.03_265/0.22),oklch(0_0_0/0.65))] group-data-checked:translate-x-5 group-enabled:group-active:w-6 group-enabled:group-data-checked:group-active:translate-x-4 motion-reduce:group-active:w-5 motion-reduce:group-data-checked:group-active:translate-x-5", className),
    ...props,
    children: /* @__PURE__ */ jsxDEV41(DewLayers, {}, undefined, false, undefined, this)
  }, undefined, false, undefined, this);
}
// src/components/textarea.tsx
import { Textarea as SdkTextarea } from "@ui-sdk/react/textarea";
import { jsxDEV as jsxDEV42 } from "react/jsx-dev-runtime";
"use client";
function Textarea({
  variant,
  mono = false,
  spellCheck,
  className,
  ...props
}) {
  const resolvedVariant = variant ?? (mono ? "mono" : "default");
  const isMono = resolvedVariant === "mono" || resolvedVariant === "code";
  return /* @__PURE__ */ jsxDEV42(SdkTextarea, {
    spellCheck: spellCheck ?? (resolvedVariant === "code" ? false : undefined),
    className: cn2("poetic-dew-well w-full rounded-[10px] border border-transparent px-3.5 py-2.5 text-[13.5px] leading-[1.48] text-ink placeholder:text-ink-subtle transition-[background-color,box-shadow] duration-150 focus:bg-well-focus focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus data-invalid:shadow-[inset_0_0_0_1px_var(--poetic-danger-ink)] data-disabled:cursor-not-allowed data-disabled:opacity-45", isMono && "font-mono text-[12.5px] leading-[1.55] tabular-nums", resolvedVariant === "code" && "bg-surface-subtle tracking-[-0.01em]", className),
    ...props
  }, undefined, false, undefined, this);
}
// src/components/theme.tsx
import { useCallback as useCallback5, useEffect as useEffect6, useState as useState10 } from "react";

// src/lib/seed.ts
var BINS = 36;
function linear(c) {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
}
function oklab(r, g, b) {
  const lr = linear(r);
  const lg = linear(g);
  const lb = linear(b);
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  ];
}
var SECOND_HUE_OFFSET = 150;
function seedHuesFromPixels(data) {
  const weight = new Float64Array(BINS);
  const sumA = new Float64Array(BINS);
  const sumB = new Float64Array(BINS);
  let pixels = 0;
  let chromatic = 0;
  for (let i = 0;i + 3 < data.length; i += 4) {
    if ((data[i + 3] ?? 0) < 128)
      continue;
    pixels++;
    const [L, a, b] = oklab(data[i] ?? 0, data[i + 1] ?? 0, data[i + 2] ?? 0);
    const C = Math.hypot(a, b);
    if (C < 0.04 || L < 0.2 || L > 0.96)
      continue;
    chromatic++;
    const bin = Math.floor((Math.atan2(b, a) * 180 / Math.PI + 360) % 360 / (360 / BINS)) % BINS;
    weight[bin] = (weight[bin] ?? 0) + C;
    sumA[bin] = (sumA[bin] ?? 0) + a;
    sumB[bin] = (sumB[bin] ?? 0) + b;
  }
  if (pixels === 0 || chromatic / pixels < 0.02)
    return null;
  const near = (i) => [(i + BINS - 1) % BINS, i, (i + 1) % BINS];
  const score = (i) => near(i).reduce((sum, j) => sum + (weight[j] ?? 0), 0);
  const hueOf = (i) => {
    let a = 0;
    let b = 0;
    for (const j of near(i)) {
      a += sumA[j] ?? 0;
      b += sumB[j] ?? 0;
    }
    return Math.round((Math.atan2(b, a) * 180 / Math.PI + 360) % 360);
  };
  let best = 0;
  for (let i = 1;i < BINS; i++)
    if (score(i) > score(best))
      best = i;
  let second = -1;
  for (let i = 0;i < BINS; i++) {
    const apart = Math.min(Math.abs(i - best), BINS - Math.abs(i - best));
    if (apart >= BINS / 4 && (second < 0 || score(i) > score(second)))
      second = i;
  }
  const hue = hueOf(best);
  return [hue, second >= 0 && score(second) >= score(best) * 0.15 ? hueOf(second) : (hue + SECOND_HUE_OFFSET) % 360];
}
function seedHueFromPixels(data) {
  return seedHuesFromPixels(data)?.[0] ?? null;
}
async function seedHuesFromImage(source) {
  const blob = typeof source === "string" ? await (await fetch(source)).blob() : source;
  const bitmap = await createImageBitmap(blob, { resizeWidth: 64, resizeHeight: 64 });
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx)
    throw new Error("Canvas 2D is unavailable");
  ctx.drawImage(bitmap, 0, 0);
  bitmap.close();
  return seedHuesFromPixels(ctx.getImageData(0, 0, 64, 64).data);
}
async function seedHueFromImage(source) {
  return (await seedHuesFromImage(source))?.[0] ?? null;
}
var LMS_TO_RGB = {
  srgb: [
    [4.0767416621, -3.3077115913, 0.2309699292],
    [-1.2684380046, 2.6097574011, -0.3413193965],
    [-0.0041960863, -0.7034186147, 1.707614701]
  ],
  p3: [
    [3.1277689713618737, -2.2571357625916386, 0.12936679122976494],
    [-1.0910090184377979, 2.413331710306922, -0.32232269186912466],
    [-0.02601080193857045, -0.5080413317041669, 1.5340521336427373]
  ]
};
var SEED_ACCENT_TOKENS = [
  ["clay-soft", 0.948, 0.032, 2, "accent"],
  ["clay-edge", 0.82, 0.075, 2, "accent"],
  ["clay-solid", 0.47, 0.2, 0, "accent"],
  ["clay-hover", 0.42, 0.2, 0, "accent"],
  ["clay-ink", 0.44, 0.18, 0, "accent"],
  ["play-clay-shade", 0.42, 0.19, 0, "accent"],
  ["play-clay-base", 0.53, 0.215, -3, "accent"],
  ["play-clay-light", 0.68, 0.15, -8, "accent"],
  ["play-clay-outline", 0.32, 0.15, 0, "accent"],
  ["accent-2-ink", 0.46, 0.15, 0, "accent-2"],
  ["ink-clay-soft", 0.265, 0.06, 0, "accent"],
  ["ink-clay-edge", 0.44, 0.11, 0, "accent"],
  ["ink-clay-solid", 0.68, 0.15, 0, "accent"],
  ["ink-clay-hover", 0.73, 0.14, 0, "accent"],
  ["ink-clay-ink", 0.79, 0.11, 0, "accent"],
  ["ink-play-clay-outline", 0.8, 0.1, -4, "accent"],
  ["ink-accent-2-ink", 0.79, 0.11, 0, "accent-2"]
];
function inGamut(L, C, hue, gamut) {
  const h = hue * Math.PI / 180;
  const a = C * Math.cos(h);
  const b = C * Math.sin(h);
  const lms = [
    (L + 0.3963377774 * a + 0.2158037573 * b) ** 3,
    (L - 0.1055613458 * a - 0.0638541728 * b) ** 3,
    (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  ];
  return LMS_TO_RGB[gamut].every(([x, y, z]) => {
    const v = x * lms[0] + y * lms[1] + z * lms[2];
    return v >= -0.000001 && v <= 1 + 0.000001;
  });
}
function maxChroma(L, hue, gamut) {
  let lo = 0;
  let hi = 0.5;
  for (let i = 0;i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (inGamut(L, mid, hue, gamut))
      lo = mid;
    else
      hi = mid;
  }
  return Math.floor(lo * 1000) / 1000;
}
function seedChromaLimits(hue, gamut, hue2 = (hue + SECOND_HUE_OFFSET) % 360) {
  return Object.fromEntries(SEED_ACCENT_TOKENS.map(([name, L, , offset, seat]) => [`--poetic-seed-max-${name}`, maxChroma(L, ((seat === "accent" ? hue : hue2) + offset + 360) % 360, gamut)]));
}

// src/components/theme.tsx
import { jsxDEV as jsxDEV43 } from "react/jsx-dev-runtime";
"use client";
var STORAGE_KEY = "poetic-theme";
var SEED_KEY = "poetic-seed";
var themeListeners = new Set;
var prefListeners = new Set;
var resolveSystemTheme = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "ink" : "paper";
function readPoeticThemePreference() {
  if (typeof document === "undefined")
    return "paper";
  try {
    const s = window.localStorage.getItem(STORAGE_KEY);
    if (s === "ink" || s === "paper" || s === "system")
      return s;
  } catch {}
  const attr = document.documentElement.getAttribute("data-theme");
  return attr === "ink" || attr === "paper" ? attr : "paper";
}
function readPoeticTheme() {
  if (typeof document === "undefined")
    return "paper";
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "ink" || attr === "paper")
    return attr;
  const pref = readPoeticThemePreference();
  return pref === "system" ? resolveSystemTheme() : pref;
}
function applyResolvedTheme(resolved) {
  if (typeof document === "undefined")
    return;
  const root = document.documentElement;
  root.setAttribute("data-theme-switching", "");
  if (resolved === "ink")
    root.setAttribute("data-theme", "ink");
  else
    root.removeAttribute("data-theme");
  root.offsetHeight;
  const schedule = typeof globalThis.requestAnimationFrame === "function" ? globalThis.requestAnimationFrame : (cb) => setTimeout(cb, 0);
  schedule(() => root.removeAttribute("data-theme-switching"));
  for (const fn of themeListeners)
    fn(resolved);
}
function applyPoeticThemePreference(pref) {
  if (typeof document === "undefined")
    return;
  try {
    window.localStorage.setItem(STORAGE_KEY, pref);
  } catch {}
  applyResolvedTheme(pref === "system" ? resolveSystemTheme() : pref);
  for (const fn of prefListeners)
    fn(pref);
}
var applyPoeticTheme = (theme) => applyPoeticThemePreference(theme);
var HUE_PROPS = ["--poetic-hue-accent", "--poetic-hue-ink", "--poetic-hue-stock"];
var LIMIT_PROPS = Object.keys(seedChromaLimits(0, "srgb"));
var wrapHue = (h) => (h % 360 + 360) % 360;
function paintSeed(seed) {
  const root = document.documentElement, { style } = root;
  root.toggleAttribute("data-poetic-seed", seed !== null);
  if (!seed) {
    for (const p of [...HUE_PROPS, "--poetic-hue-accent-2", "--poetic-seed-chroma", ...LIMIT_PROPS])
      style.removeProperty(p);
    return;
  }
  for (const p of HUE_PROPS)
    style.setProperty(p, String(seed.hue));
  style.setProperty("--poetic-hue-accent-2", String(seed.hue2));
  style.setProperty("--poetic-seed-chroma", String(seed.chroma));
  const gamut = window.matchMedia?.("(color-gamut: p3)").matches ? "p3" : "srgb";
  for (const [p, max] of Object.entries(seedChromaLimits(seed.hue, gamut, seed.hue2)))
    style.setProperty(p, String(max));
}
function readPoeticSeed() {
  if (typeof window === "undefined")
    return null;
  try {
    const raw = JSON.parse(window.localStorage.getItem(SEED_KEY) ?? "null");
    if (!raw || typeof raw !== "object")
      return null;
    const { hue, hue2, chroma } = raw;
    if (typeof hue !== "number" || typeof chroma !== "number" || !Number.isFinite(hue) || !Number.isFinite(chroma))
      return null;
    return {
      hue: wrapHue(hue),
      hue2: wrapHue(typeof hue2 === "number" && Number.isFinite(hue2) ? hue2 : hue + SECOND_HUE_OFFSET),
      chroma: Math.min(1, Math.max(0, chroma))
    };
  } catch {
    return null;
  }
}
function applyPoeticSeed(hue, options = {}) {
  if (typeof document === "undefined")
    return hue;
  const seed = hue === null ? null : { hue: wrapHue(hue), hue2: wrapHue(options.hue2 ?? hue + SECOND_HUE_OFFSET), chroma: Math.min(1, Math.max(0, options.chroma ?? 1)) };
  paintSeed(seed);
  try {
    if (seed)
      window.localStorage.setItem(SEED_KEY, JSON.stringify(seed));
    else
      window.localStorage.removeItem(SEED_KEY);
  } catch {}
  return hue;
}
function usePoeticTheme() {
  const [theme, setThemeState] = useState10("paper");
  const [preference, setPreferenceState] = useState10("paper");
  useEffect6(() => {
    const pref = readPoeticThemePreference();
    const resolved = pref === "system" ? resolveSystemTheme() : readPoeticTheme();
    setPreferenceState(pref);
    setThemeState(resolved);
    if (resolved === "ink")
      document.documentElement.setAttribute("data-theme", "ink");
    const seed = readPoeticSeed();
    if (seed)
      paintSeed(seed);
    themeListeners.add(setThemeState);
    prefListeners.add(setPreferenceState);
    const mq = window.matchMedia?.("(prefers-color-scheme: dark)");
    const onSys = () => {
      if (readPoeticThemePreference() === "system")
        applyResolvedTheme(resolveSystemTheme());
    };
    mq?.addEventListener?.("change", onSys);
    return () => {
      themeListeners.delete(setThemeState);
      prefListeners.delete(setPreferenceState);
      mq?.removeEventListener?.("change", onSys);
    };
  }, []);
  const setTheme = useCallback5((next) => {
    setPreferenceState(next);
    setThemeState(next);
    applyPoeticThemePreference(next);
  }, []);
  const setPreference = useCallback5((next) => {
    setPreferenceState(next);
    setThemeState(next === "system" ? resolveSystemTheme() : next);
    applyPoeticThemePreference(next);
  }, []);
  return { theme, setTheme, preference, setPreference };
}
function ThemeToggle({ className }) {
  const { theme, setTheme } = usePoeticTheme();
  return /* @__PURE__ */ jsxDEV43(SegmentedControl, {
    "aria-label": "Theme",
    value: theme,
    onValueChange: (next) => {
      if (next === "paper" || next === "ink")
        setTheme(next);
    },
    className,
    children: [
      /* @__PURE__ */ jsxDEV43(SegmentedControlItem, {
        value: "paper",
        children: "Paper"
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV43(SegmentedControlItem, {
        value: "ink",
        children: "Ink"
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
// src/components/tide.tsx
import { jsxDEV as jsxDEV44 } from "react/jsx-dev-runtime";
"use client";
function cellNoise(x, y, frame) {
  const n = Math.sin(x * 127.1 + y * 311.7 + frame * 74.7) * 43758.5453;
  return n - Math.floor(n);
}
function shorelineCells(columns, rows, frame = 0) {
  const reach = frame === 0 ? 1 : 0.85 + cellNoise(frame, 0, frame) * 0.3;
  const cells = [];
  for (let y = 0;y < rows; y++) {
    for (let x = 0;x < columns; x++) {
      const jitter = frame === 0 ? 0 : (cellNoise(x, y, frame) - 0.5) * 0.6 * (x / columns);
      if (isInked2("bayer4", x, y, 1 - x / (columns * reach) + jitter))
        cells.push([x, y]);
    }
  }
  return cells;
}
var FOAM_FRAMES = 6;
function Shoreline({
  columns = 12,
  cell = 2,
  rows = 8,
  foam = false,
  className,
  style,
  ...props
}) {
  const paths = Array.from({ length: foam ? FOAM_FRAMES : 1 }, (_, f) => shorelineCells(columns, rows, f).map(([x, y]) => `M${x * cell} ${y * cell}h${cell}v${cell}h-${cell}z`).join(""));
  return /* @__PURE__ */ jsxDEV44("svg", {
    "aria-hidden": "true",
    width: columns * cell,
    height: rows * cell,
    shapeRendering: "crispEdges",
    className: cn2("pointer-events-none fill-current", foam && "poetic-foam", className),
    style,
    ...props,
    children: paths.map((d, f) => /* @__PURE__ */ jsxDEV44("path", {
      d,
      style: { ["--poetic-foam-i"]: f }
    }, f, false, undefined, this))
  }, undefined, false, undefined, this);
}
function TideLoader({ label = "Loading", className, ...props }) {
  return /* @__PURE__ */ jsxDEV44("span", {
    role: "status",
    "aria-label": label,
    className: cn2("inline-flex w-10 text-accent", className),
    ...props,
    children: /* @__PURE__ */ jsxDEV44("span", {
      className: "relative block w-full",
      children: [
        /* @__PURE__ */ jsxDEV44("svg", {
          viewBox: POETIC_MARK_VIEWBOX,
          className: "block w-full fill-current opacity-15",
          "aria-hidden": "true",
          children: /* @__PURE__ */ jsxDEV44("path", {
            d: POETIC_MARK_PATH
          }, undefined, false, undefined, this)
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV44("svg", {
          viewBox: POETIC_MARK_VIEWBOX,
          className: "poetic-tide absolute inset-0 block w-full fill-current",
          "aria-hidden": "true",
          children: /* @__PURE__ */ jsxDEV44("path", {
            d: POETIC_MARK_PATH
          }, undefined, false, undefined, this)
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this)
  }, undefined, false, undefined, this);
}
// src/components/toast.tsx
import {
  createToaster,
  toast,
  Toast as SdkToast,
  ToastAction as SdkToastAction,
  ToastClose as SdkToastClose,
  ToastDescription as SdkToastDescription,
  ToastRegion as SdkToastRegion,
  ToastTitle as SdkToastTitle
} from "@ui-sdk/react/toast";
import { jsxDEV as jsxDEV45 } from "react/jsx-dev-runtime";
"use client";
function ToastRegion({ side = "bottom", align = "center", className, children, ...props }) {
  return /* @__PURE__ */ jsxDEV45(SdkToastRegion, {
    side,
    align,
    className: cn2("z-50 m-0 w-[min(calc(100vw-2rem),22rem)] border-0 bg-transparent p-0", className),
    ...props,
    children: children ?? (() => /* @__PURE__ */ jsxDEV45(Toast, {
      children: [
        /* @__PURE__ */ jsxDEV45("div", {
          className: "min-w-0 flex-1",
          children: [
            /* @__PURE__ */ jsxDEV45(ToastTitle, {}, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV45(ToastDescription, {}, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV45(ToastAction, {}, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this))
  }, undefined, false, undefined, this);
}
function Toast({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV45(SdkToast, {
    className: cn2("flex items-center gap-3 rounded-xl border border-transparent bg-overlay px-3.5 py-2.5 text-[13px] text-ink shadow-overlay data-[type=danger]:border-danger-edge data-[type=danger]:bg-danger-soft data-[type=danger]:text-danger-ink data-[type=danger]:shadow-banner data-[type=error]:border-danger-edge data-[type=error]:bg-danger-soft data-[type=error]:text-danger-ink data-[type=error]:shadow-banner data-[type=info]:border-info-edge data-[type=info]:bg-info-soft data-[type=info]:text-info-ink data-[type=info]:shadow-banner data-[type=success]:border-success-edge data-[type=success]:bg-success-soft data-[type=success]:text-success-ink data-[type=success]:shadow-banner data-[type=warning]:border-warning-edge data-[type=warning]:bg-warning-soft data-[type=warning]:text-warning-ink data-[type=warning]:shadow-banner", className),
    ...props
  }, undefined, false, undefined, this);
}
function ToastTitle({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV45(SdkToastTitle, {
    className: cn2("text-[13px] font-medium leading-snug tracking-[-0.01em]", className),
    ...props
  }, undefined, false, undefined, this);
}
function ToastDescription({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV45(SdkToastDescription, {
    className: cn2("mt-0.5 text-xs leading-relaxed text-ink-muted", className),
    ...props
  }, undefined, false, undefined, this);
}
function ToastAction({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV45(SdkToastAction, {
    className: cn2("poetic-tl-primary inline-flex min-h-7 shrink-0 cursor-pointer items-center justify-center rounded-[8px] px-2.5 text-xs font-medium tracking-[-0.01em] transition-[background-color,scale] duration-150 active:scale-(--poetic-press-scale) motion-reduce:active:scale-100", className),
    ...props
  }, undefined, false, undefined, this);
}
function ToastClose({ className, children, ...props }) {
  return /* @__PURE__ */ jsxDEV45(SdkToastClose, {
    "aria-label": "Dismiss",
    className: cn2("inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-ink-muted transition-colors duration-150 hover:bg-well hover:text-ink", className),
    ...props,
    children: children ?? /* @__PURE__ */ jsxDEV45(Icon, {
      name: "close",
      size: 14
    }, undefined, false, undefined, this)
  }, undefined, false, undefined, this);
}
var BANNER_TONE = {
  neutral: "border-0 bg-primary text-primary-fg shadow-banner-neutral",
  success: "border border-success-edge bg-success-soft text-success-ink shadow-banner",
  warning: "border border-warning-edge bg-warning-soft text-warning-ink shadow-banner",
  danger: "border border-danger-edge bg-danger-soft text-danger-ink shadow-banner",
  info: "border border-info-edge bg-info-soft text-info-ink shadow-banner"
};
function StatusBanner({ tone = "neutral", floating = true, open = true, action, className, children, ...props }) {
  if (!open)
    return null;
  return /* @__PURE__ */ jsxDEV45("div", {
    role: "status",
    "aria-live": "polite",
    className: cn2("poetic-banner-enter inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-xs font-medium tracking-[-0.01em]", floating && "fixed bottom-5 left-1/2 z-50 -translate-x-1/2", BANNER_TONE[tone], className),
    ...props,
    children: [
      /* @__PURE__ */ jsxDEV45("span", {
        className: "truncate",
        children
      }, undefined, false, undefined, this),
      action && /* @__PURE__ */ jsxDEV45("span", {
        className: "shrink-0",
        children: action
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
// src/components/toggle.tsx
import {
  Toggle as SdkToggle,
  ToggleGroup as SdkToggleGroup,
  ToggleIcon as SdkToggleIcon
} from "@ui-sdk/react/toggle";
import { jsxDEV as jsxDEV46 } from "react/jsx-dev-runtime";
"use client";
function Toggle({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV46(SdkToggle, {
    className: cn2("poetic-tl-secondary inline-flex min-h-8 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] px-2.5 text-[13px] font-medium tracking-[-0.01em] text-ink-muted transition-[color,background-color,box-shadow,scale] duration-150 ease-out will-change-[scale] select-none hover:text-ink enabled:active:scale-(--poetic-press-scale) enabled:active:duration-100 motion-reduce:active:scale-100 data-pressed:border-transparent data-pressed:bg-primary data-pressed:bg-none data-pressed:text-primary-fg data-pressed:shadow-(--poetic-tl-primary-shadow) data-disabled:cursor-not-allowed data-disabled:opacity-45", className),
    ...props
  }, undefined, false, undefined, this);
}
function ToggleGroup({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV46(SdkToggleGroup, {
    className: cn2("inline-flex items-center gap-1.5", className),
    ...props
  }, undefined, false, undefined, this);
}
// src/components/toolbar.tsx
import {
  createToolbarController,
  Toolbar as SdkToolbar,
  ToolbarButton as SdkToolbarButton,
  ToolbarGroup as SdkToolbarGroup,
  ToolbarInput as SdkToolbarInput,
  ToolbarLink as SdkToolbarLink,
  ToolbarSeparator as SdkToolbarSeparator
} from "@ui-sdk/react/toolbar";
import { createContext as createContext3, useContext as useContext3 } from "react";
import { jsxDEV as jsxDEV47 } from "react/jsx-dev-runtime";
"use client";
var BAR_HEIGHT = { sm: 34, md: 40, lg: 48 };
var BAR_CAP = { sm: 11, md: 14, lg: 16 };
var ITEM_SHAPE = { sm: "min-h-7 rounded-[8px] px-2 text-[12.5px] gap-1.5", md: "min-h-8 rounded-[10px] px-2.5 text-[13.5px] gap-1.5", lg: "min-h-10 rounded-[12px] px-3.5 text-[14.5px] gap-2" };
var ITEM_ICON = { sm: "size-7 min-h-0 rounded-[8px] p-0", md: "size-8 min-h-0 rounded-[10px] p-0", lg: "size-10 min-h-0 rounded-[12px] p-0" };
var ACTION_SIZE = { sm: "h-7 px-3.5 text-[13.5px] gap-1.5", md: "h-8 px-4 text-[14.5px] gap-1.5", lg: "h-10 px-5 text-[15.5px] gap-2" };
var END_RADII = {
  h: {
    cap: { start: { sm: "rounded-s-[11px]", md: "rounded-s-[14px]", lg: "rounded-s-[16px]" }, end: { sm: "rounded-e-[11px]", md: "rounded-e-[14px]", lg: "rounded-e-[16px]" } },
    open: { start: { sm: "rounded-s-[17px]", md: "rounded-s-[20px]", lg: "rounded-s-[24px]" }, end: { sm: "rounded-e-[17px]", md: "rounded-e-[20px]", lg: "rounded-e-[24px]" } }
  },
  v: {
    cap: { start: { sm: "rounded-t-[11px]", md: "rounded-t-[14px]", lg: "rounded-t-[16px]" }, end: { sm: "rounded-b-[11px]", md: "rounded-b-[14px]", lg: "rounded-b-[16px]" } },
    open: { start: { sm: "rounded-t-[17px]", md: "rounded-t-[20px]", lg: "rounded-t-[24px]" }, end: { sm: "rounded-b-[17px]", md: "rounded-b-[20px]", lg: "rounded-b-[24px]" } }
  }
};
var ToolbarContext = createContext3({ size: "sm", vertical: false });
function Toolbar({ size = "sm", material = "bar", start = "cap", end = "cap", orientation, className, ...props }) {
  const vertical = orientation === "vertical";
  const axis = vertical ? "v" : "h";
  return /* @__PURE__ */ jsxDEV47(ToolbarContext.Provider, {
    value: { size, vertical },
    children: /* @__PURE__ */ jsxDEV47(SdkToolbar, {
      ...orientation !== undefined ? { orientation } : {},
      className: cn2(material === "bar" ? "poetic-tl-bar" : "poetic-tl-secondary", "relative isolate inline-flex flex-wrap items-center gap-0.5 data-[orientation=vertical]:flex-col", size === "sm" ? "p-[2px]" : "p-[3px]", END_RADII[axis][start].start[size], END_RADII[axis][end].end[size], className),
      ...props
    }, undefined, false, undefined, this)
  }, undefined, false, undefined, this);
}
function ToolbarButton({ size: sizeProp, icon = false, selected = false, className, ...props }) {
  const size = sizeProp ?? useContext3(ToolbarContext).size;
  return /* @__PURE__ */ jsxDEV47(SdkToolbarButton, {
    "aria-pressed": selected ? true : props["aria-pressed"],
    className: cn2("inline-flex shrink-0 cursor-pointer items-center justify-center border border-transparent bg-transparent font-medium tracking-[-0.01em] whitespace-nowrap text-ink-muted transition-[color,background-color,box-shadow,scale] duration-150 ease-out select-none hover:bg-well/75 hover:text-ink enabled:active:scale-(--poetic-press-scale) enabled:active:duration-100 motion-reduce:active:scale-100 data-pressed:bg-well data-pressed:text-ink data-disabled:cursor-not-allowed data-disabled:opacity-40", icon ? ITEM_ICON[size] : ITEM_SHAPE[size], selected && "poetic-tl-selected hover:bg-accent hover:text-accent-fg", className),
    ...props
  }, undefined, false, undefined, this);
}
function ToolbarAction({ size: sizeProp, className, ...props }) {
  const size = sizeProp ?? useContext3(ToolbarContext).size;
  return /* @__PURE__ */ jsxDEV47(SdkToolbarButton, {
    className: cn2("poetic-tl-well inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full font-medium tracking-[-0.015em] whitespace-nowrap transition-[color,background-color,box-shadow,scale] duration-150 ease-out select-none enabled:active:scale-(--poetic-press-scale) enabled:active:duration-100 motion-reduce:active:scale-100 data-disabled:cursor-not-allowed data-disabled:opacity-45", ACTION_SIZE[size], className),
    ...props
  }, undefined, false, undefined, this);
}
function ToolbarHandle({ size = "md", className, style, ...props }) {
  const h = BAR_HEIGHT[size], cap = BAR_CAP[size];
  return /* @__PURE__ */ jsxDEV47("div", {
    "aria-hidden": "true",
    "data-slot": "toolbar-handle",
    className: cn2("poetic-tl-handle relative -mr-3 flex shrink-0 cursor-grab touch-none items-center justify-center pr-3 select-none active:cursor-grabbing", className),
    style: { height: h, width: Math.round(h * 0.72) + 12, borderStartStartRadius: cap, borderEndStartRadius: cap, ...style },
    ...props,
    children: /* @__PURE__ */ jsxDEV47("span", {
      className: "grid grid-cols-2 gap-[3px]",
      children: Array.from({ length: 6 }, (_, i) => /* @__PURE__ */ jsxDEV47("span", {
        className: "size-[3px] rounded-full bg-current"
      }, i, false, undefined, this))
    }, undefined, false, undefined, this)
  }, undefined, false, undefined, this);
}
function ToolbarGroup({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV47(SdkToolbarGroup, {
    className: cn2("inline-flex items-center gap-0.5", className),
    ...props
  }, undefined, false, undefined, this);
}
function ToolbarLink({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV47(SdkToolbarLink, {
    className: cn2("inline-flex min-h-7 items-center gap-1.5 rounded-[8px] px-2 text-xs font-medium text-ink-muted transition-colors duration-150 hover:bg-well/75 hover:text-ink", className),
    ...props
  }, undefined, false, undefined, this);
}
function ToolbarInput({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV47(SdkToolbarInput, {
    className: cn2("poetic-dew-well h-7 rounded-[8px] border border-transparent px-2 text-xs text-ink placeholder:text-ink-subtle focus:bg-well-focus focus:outline-none", className),
    ...props
  }, undefined, false, undefined, this);
}
function ToolbarSeparator({ dashed = false, size: sizeProp, className, style, ...props }) {
  const ctx = useContext3(ToolbarContext);
  const len = Math.round(BAR_HEIGHT[sizeProp ?? ctx.size] * 0.6);
  if (dashed) {
    return /* @__PURE__ */ jsxDEV47(SdkToolbarSeparator, {
      className: cn2("poetic-tl-divider-dashed", ctx.vertical ? "my-1.5 mx-0" : "mx-1.5", className),
      style: ctx.vertical ? { width: len, ...style } : { height: len, ...style },
      ...props
    }, undefined, false, undefined, this);
  }
  return /* @__PURE__ */ jsxDEV47(SdkToolbarSeparator, {
    className: cn2("mx-1 h-4 w-px shrink-0 bg-border data-[orientation=horizontal]:my-1 data-[orientation=horizontal]:mx-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full", className),
    ...style !== undefined ? { style } : {},
    ...props
  }, undefined, false, undefined, this);
}
function FormattingBar({ "aria-label": ariaLabel = "Formatting", material = "secondary", className, ...props }) {
  return /* @__PURE__ */ jsxDEV47(Toolbar, {
    "aria-label": ariaLabel,
    material,
    className: cn2("w-fit", className),
    ...props
  }, undefined, false, undefined, this);
}
// src/components/tooltip.tsx
import {
  createTooltipController,
  Tooltip as SdkTooltip,
  TooltipArrow as SdkTooltipArrow,
  TooltipContent as SdkTooltipContent,
  TooltipShortcut as SdkTooltipShortcut,
  TooltipTrigger as SdkTooltipTrigger
} from "@ui-sdk/react/tooltip";
import {
  createContext as createContext4,
  useCallback as useCallback6,
  useContext as useContext4,
  useEffect as useEffect7,
  useId as useId3,
  useLayoutEffect as useLayoutEffect4,
  useMemo as useMemo2,
  useRef as useRef10,
  useState as useState11
} from "react";
import { jsxDEV as jsxDEV48, Fragment as Fragment13 } from "react/jsx-dev-runtime";
"use client";
var CONTENT_CLS2 = "isolate z-50 overflow-visible rounded-lg border border-transparent bg-transparent px-2.5 py-1.5 text-[11px] font-medium leading-snug text-primary-fg";
function TooltipArrow({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV48(SdkTooltipArrow, {
    className: cn2(className),
    ...props
  }, undefined, false, undefined, this);
}
function TooltipShortcut({ className, ...props }) {
  return /* @__PURE__ */ jsxDEV48(SdkTooltipShortcut, {
    className: cn2("ml-1.5 inline-flex items-center font-mono text-[10px] opacity-65", className),
    ...props
  }, undefined, false, undefined, this);
}
function TooltipContent({ className, arrow = true, sideOffset, collisionPadding = 10, arrowPadding = 10, children, ...props }) {
  return /* @__PURE__ */ jsxDEV48(SdkTooltipContent, {
    sideOffset: sideOffset ?? (arrow ? 8 : 6),
    collisionPadding,
    arrowPadding,
    className: cn2(CONTENT_CLS2, className),
    ...props,
    children: typeof children === "function" ? (state) => /* @__PURE__ */ jsxDEV48(Fragment13, {
      children: [
        /* @__PURE__ */ jsxDEV48(PopupBubble, {
          tone: "tooltip",
          arrow
        }, undefined, false, undefined, this),
        children(state)
      ]
    }, undefined, true, undefined, this) : /* @__PURE__ */ jsxDEV48(Fragment13, {
      children: [
        /* @__PURE__ */ jsxDEV48(PopupBubble, {
          tone: "tooltip",
          arrow
        }, undefined, false, undefined, this),
        children
      ]
    }, undefined, true, undefined, this)
  }, undefined, false, undefined, this);
}
var TooltipGroupContext = createContext4(null);
function TooltipGroup({
  children,
  side = "top",
  align = "center",
  sideOffset,
  alignOffset,
  collisionPadding = 10,
  arrowPadding = 10,
  arrow = true,
  anchor = "trigger",
  delay = 250,
  closeDelay = 100,
  disabled = false,
  contentClassName
}) {
  const [controller] = useState11(() => createTooltipController());
  const triggersRef = useRef10(new Set);
  const contentRef = useRef10(null);
  const isOpenRef = useRef10(false);
  const prevIdRef = useRef10(null);
  const timerRef = useRef10(null);
  const [activePayload, setActivePayload] = useState11(undefined);
  const [switching, setSwitching] = useState11(false);
  const registerTrigger = useCallback6((el) => {
    triggersRef.current.add(el);
  }, []);
  const unregisterTrigger = useCallback6((el) => {
    triggersRef.current.delete(el);
  }, []);
  const groupAnchor = useMemo2(() => {
    if (anchor !== "group")
      return;
    return {
      getBoundingClientRect() {
        let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
        for (const el of triggersRef.current) {
          const r = el.getBoundingClientRect();
          if (!r.width && !r.height)
            continue;
          left = Math.min(left, r.left);
          top = Math.min(top, r.top);
          right = Math.max(right, r.right);
          bottom = Math.max(bottom, r.bottom);
        }
        const rect = Number.isFinite(left) ? { left, top, right, bottom, width: right - left, height: bottom - top, x: left, y: top } : { left: 0, top: 0, right: 0, bottom: 0, width: 0, height: 0, x: 0, y: 0 };
        return { ...rect, toJSON() {
          return this;
        } };
      }
    };
  }, [anchor]);
  const updateArrow = useCallback6(() => {
    if (anchor !== "group")
      return;
    const cEl = contentRef.current, tEl = activePayload?.getTriggerEl();
    if (!cEl || !tEl)
      return;
    const cr = cEl.getBoundingClientRect(), tr = tEl.getBoundingClientRect();
    if (!cr.width && !cr.height)
      return;
    const s = cEl.getAttribute("data-side") ?? "top";
    const vert = s === "top" || s === "bottom";
    const target = vert ? tr.left + tr.width / 2 - cr.left : tr.top + tr.height / 2 - cr.top;
    const span = vert ? cr.width : cr.height;
    cEl.style.setProperty("--poetic-group-arrow-pos", `${Math.min(Math.max(target, arrowPadding), Math.max(arrowPadding, span - arrowPadding))}px`);
  }, [anchor, activePayload, arrowPadding]);
  useLayoutEffect4(() => {
    if (anchor !== "group" || !activePayload)
      return;
    updateArrow();
    const frame = requestAnimationFrame(updateArrow);
    return () => cancelAnimationFrame(frame);
  }, [anchor, activePayload, updateArrow]);
  useEffect7(() => () => {
    if (timerRef.current)
      clearTimeout(timerRef.current);
  }, []);
  const ctx = useMemo2(() => ({ controller, registerTrigger, unregisterTrigger }), [controller, registerTrigger, unregisterTrigger]);
  return /* @__PURE__ */ jsxDEV48(TooltipGroupContext.Provider, {
    value: ctx,
    children: [
      children,
      /* @__PURE__ */ jsxDEV48(SdkTooltip, {
        controller,
        delay,
        closeDelay,
        disabled,
        onOpenChange: (open) => {
          isOpenRef.current = open;
          if (!open) {
            prevIdRef.current = null;
            setSwitching(false);
          }
        },
        onPayloadChange: (raw) => {
          const next = raw;
          if (isOpenRef.current && prevIdRef.current && next && next.id !== prevIdRef.current) {
            setSwitching(true);
            if (timerRef.current)
              clearTimeout(timerRef.current);
            timerRef.current = setTimeout(() => setSwitching(false), 220);
          } else
            setSwitching(false);
          prevIdRef.current = next?.id ?? null;
          setActivePayload(next);
        },
        children: /* @__PURE__ */ jsxDEV48(SdkTooltipContent, {
          ref: contentRef,
          side,
          align,
          sideOffset: sideOffset ?? (arrow ? 8 : 6),
          ...alignOffset !== undefined ? { alignOffset } : {},
          collisionPadding,
          arrowPadding,
          ...groupAnchor !== undefined ? { anchor: groupAnchor } : {},
          "data-group-arrow": anchor === "group" ? "" : undefined,
          "data-switching": switching ? "" : undefined,
          className: cn2(CONTENT_CLS2, contentClassName),
          children: ({ payload }) => /* @__PURE__ */ jsxDEV48(Fragment13, {
            children: [
              /* @__PURE__ */ jsxDEV48(PopupBubble, {
                tone: "tooltip",
                arrow
              }, undefined, false, undefined, this),
              payload && /* @__PURE__ */ jsxDEV48(Fragment13, {
                children: [
                  payload.content,
                  payload.shortcut && /* @__PURE__ */ jsxDEV48(TooltipShortcut, {
                    shortcut: payload.shortcut
                  }, undefined, false, undefined, this)
                ]
              }, undefined, true, undefined, this)
            ]
          }, undefined, true, undefined, this)
        }, undefined, false, undefined, this)
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
function TooltipGroupTrigger({ tooltip, shortcut, id: explicitId, ref, ...props }) {
  const ctx = useContext4(TooltipGroupContext);
  if (!ctx)
    throw new Error("TooltipGroupTrigger must be used inside a TooltipGroup");
  const id = explicitId ?? useId3();
  const elRef = useRef10(null);
  const setRef = useCallback6((node) => {
    if (elRef.current && elRef.current !== node)
      ctx.unregisterTrigger(elRef.current);
    elRef.current = node;
    if (node)
      ctx.registerTrigger(node);
    if (typeof ref === "function")
      ref(node);
    else if (ref && "current" in ref)
      ref.current = node;
  }, [ctx, ref]);
  useEffect7(() => () => {
    if (elRef.current) {
      ctx.unregisterTrigger(elRef.current);
      elRef.current = null;
    }
  }, [ctx]);
  const payload = useMemo2(() => ({ id, content: tooltip, shortcut, getTriggerEl: () => elRef.current }), [id, tooltip, shortcut]);
  return /* @__PURE__ */ jsxDEV48(SdkTooltipTrigger, {
    ref: setRef,
    controller: ctx.controller,
    payload,
    ...props
  }, undefined, false, undefined, this);
}
// src/components/top-bar.tsx
import { forwardRef as forwardRef2 } from "react";
import { jsxDEV as jsxDEV49 } from "react/jsx-dev-runtime";
"use client";
var SOFT_BLUR_MASK = "linear-gradient(to bottom, black 0%, black 65%, transparent 100%)";
var STRONG_BLUR_MASK = "linear-gradient(to bottom, black 0%, black 42%, transparent 82%)";
var CANVAS_FADE = "linear-gradient(to bottom, color-mix(in oklch, var(--poetic-canvas) 92%, transparent) 0%, color-mix(in oklch, var(--poetic-canvas) 74%, transparent) 52%, transparent 100%)";
var ROW_BASE = "flex min-h-15 items-center gap-2.5 px-7 pt-3.5 pb-2";
var LAYER_TRANSITION = "transition-[opacity,transform] duration-200 ease-(--poetic-ease) motion-reduce:transition-none";
var TopBar = forwardRef2(function TopBar({
  blur = true,
  sticky = true,
  scrolled = false,
  scrolledContent,
  contentClassName,
  className,
  children,
  ...props
}, ref) {
  return /* @__PURE__ */ jsxDEV49("header", {
    ref,
    "data-slot": "top-bar",
    "data-scrolled": scrolled ? "" : undefined,
    className: cn2("relative z-30 w-full shrink-0", sticky && "sticky top-0", className),
    ...props,
    children: [
      blur && /* @__PURE__ */ jsxDEV49("div", {
        "data-slot": "top-bar-backdrop",
        "aria-hidden": "true",
        className: "pointer-events-none select-none absolute inset-x-0 top-0 -bottom-6 z-0 overflow-hidden",
        children: [
          /* @__PURE__ */ jsxDEV49("div", {
            className: "absolute inset-0 backdrop-blur-[6px]",
            style: { maskImage: SOFT_BLUR_MASK, WebkitMaskImage: SOFT_BLUR_MASK }
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV49("div", {
            className: "absolute inset-0 backdrop-blur-[14px]",
            style: { maskImage: STRONG_BLUR_MASK, WebkitMaskImage: STRONG_BLUR_MASK }
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV49("div", {
            className: "absolute inset-0",
            style: { background: CANVAS_FADE }
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this),
      scrolledContent === undefined ? /* @__PURE__ */ jsxDEV49("div", {
        className: cn2("relative z-10", ROW_BASE, contentClassName),
        children
      }, undefined, false, undefined, this) : /* @__PURE__ */ jsxDEV49("div", {
        className: "relative z-10 grid [&>*]:col-start-1 [&>*]:row-start-1",
        children: [
          /* @__PURE__ */ jsxDEV49("div", {
            "data-slot": "top-bar-default",
            "aria-hidden": scrolled || undefined,
            inert: scrolled || undefined,
            className: cn2(ROW_BASE, LAYER_TRANSITION, scrolled ? "pointer-events-none opacity-0 -translate-y-1" : "opacity-100 translate-y-0", contentClassName),
            children
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV49("div", {
            "data-slot": "top-bar-scrolled",
            "aria-hidden": !scrolled || undefined,
            inert: !scrolled || undefined,
            className: cn2(ROW_BASE, LAYER_TRANSITION, scrolled ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-1", contentClassName),
            children: scrolledContent
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this)
    ]
  }, undefined, true, undefined, this);
});
// src/lib/caret-rect.ts
var COPIED = [
  "boxSizing",
  "width",
  "borderTopWidth",
  "borderRightWidth",
  "borderBottomWidth",
  "borderLeftWidth",
  "paddingTop",
  "paddingRight",
  "paddingBottom",
  "paddingLeft",
  "fontFamily",
  "fontSize",
  "fontWeight",
  "fontStyle",
  "fontVariant",
  "fontStretch",
  "fontFeatureSettings",
  "lineHeight",
  "letterSpacing",
  "wordSpacing",
  "textIndent",
  "textTransform",
  "tabSize",
  "direction"
];
var mirror = null;
function caretRect(field, index = field.selectionStart ?? 0) {
  mirror ??= document.createElement("div");
  const style = getComputedStyle(field);
  const m = mirror.style;
  for (const key of COPIED)
    m[key] = style[key];
  m.position = "absolute";
  m.visibility = "hidden";
  m.top = "0";
  m.left = "-9999px";
  m.overflow = "hidden";
  m.whiteSpace = field instanceof HTMLTextAreaElement ? "pre-wrap" : "pre";
  m.overflowWrap = "break-word";
  m.height = "auto";
  mirror.textContent = field.value.slice(0, index);
  const marker = document.createElement("span");
  marker.textContent = "​";
  mirror.appendChild(marker);
  document.body.appendChild(mirror);
  const box = field.getBoundingClientRect();
  const lineHeight = Number.parseFloat(style.lineHeight) || Number.parseFloat(style.fontSize) * 1.2;
  const rect = {
    x: box.left + field.clientLeft + marker.offsetLeft - field.scrollLeft,
    y: box.top + field.clientTop + marker.offsetTop - field.scrollTop,
    height: lineHeight
  };
  mirror.remove();
  return rect;
}
export {
  AccountMenu,
  Alert,
  SdkAlertDialog as AlertDialog,
  AlertDialogBackdrop,
  SdkAlertDialogClose as AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  SdkAlertDialogShortcut as AlertDialogShortcut,
  AlertDialogTitle,
  SdkAlertDialogTrigger as AlertDialogTrigger,
  AnimatedModalOutlet,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Card,
  CardStack,
  Checkbox,
  CheckboxGroup,
  CheckboxIndicator,
  CheckboxRow,
  Chip,
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
  ConfirmDialog,
  CopyButton,
  SdkDialog as Dialog,
  DialogBackdrop,
  SdkDialogClose as DialogClose,
  DialogContent,
  DialogDescription,
  SdkDialogShortcut as DialogShortcut,
  DialogTitle,
  SdkDialogTrigger as DialogTrigger,
  SdkMenu as DropdownMenu,
  EditableList,
  EmptyState,
  Field,
  SdkFieldControl as FieldControl,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FileDropzone,
  FileInput,
  FileUpload,
  FileUploadItem,
  FileUploadItemRemove,
  FileUploadList,
  FileUploadTrigger,
  FloatingPreview,
  Flow,
  FormRow,
  FormattingBar,
  ICON_NAMES,
  Icon,
  IconButton,
  Input,
  InputClear,
  InputGroup,
  Kbd,
  Label,
  LayeredCard,
  SdkMenu as Menu,
  MenuCheckboxItem,
  MenuContent,
  SdkMenuContextTrigger as MenuContextTrigger,
  SdkMenuGroup as MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemIcon,
  MenuItemIndicator,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  SdkMenuSub as MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  SdkMenuTrigger as MenuTrigger,
  Modal,
  PLAY_BANNER_PATTERNS,
  PLAY_HUES,
  POETIC_APP_ICON_PATH,
  POETIC_APP_ICON_VIEWBOX,
  POETIC_MARK_PATH,
  POETIC_MARK_VIEWBOX,
  POETIC_WORDMARK_PATH,
  POETIC_WORDMARK_VIEWBOX,
  PlayBanner,
  PoeticAppIcon,
  PoeticDot,
  PoeticMark,
  PoeticWordmark,
  SdkPopover as Popover,
  PopoverArrow,
  SdkPopoverClose as PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  SdkPopoverTrigger as PopoverTrigger,
  Progress,
  ProgressBar,
  ProgressIndicator,
  ProgressLabel,
  ProgressRing,
  ProgressTrack,
  ProgressValue,
  SplitPane as Resizable,
  SplitPaneHandle as ResizableHandle,
  SplitPanePanel as ResizablePanel,
  ResizableSidebar,
  SearchInput,
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
  SdkSelect as Select,
  SelectContent,
  SelectItem,
  SdkSelectItemIndicator as SelectItemIndicator,
  SelectLabel,
  SelectTrigger,
  SdkSelectValue as SelectValue,
  Separator,
  SettingRow,
  SettingSection,
  SettingsSidebar,
  SettingsSidebarGroup,
  SettingsSidebarItem,
  SettingsSidebarNav,
  TabsPanel as SettingsSidebarPanel,
  Shoreline,
  SplitPane,
  SplitPaneHandle,
  SplitPanePanel,
  StackedProgressBar,
  StatBar,
  StatCard,
  StatusBanner,
  Switch,
  SwitchThumb,
  Tabs,
  TabsIndicator,
  TabsList,
  TabsPanel,
  TabsTab,
  Textarea,
  ThemeToggle,
  TideLoader,
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastRegion,
  ToastTitle,
  Toggle,
  ToggleGroup,
  SdkToggleIcon as ToggleIcon,
  Toolbar,
  ToolbarAction,
  ToolbarButton,
  ToolbarGroup,
  ToolbarHandle,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
  SdkTooltip as Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipGroup,
  TooltipGroupTrigger,
  TooltipShortcut,
  SdkTooltipTrigger as TooltipTrigger,
  TopBar,
  TransitionStage,
  applyPoeticSeed,
  applyPoeticTheme,
  applyPoeticThemePreference,
  avatarInitials,
  avatarToneClass,
  caretRect,
  cn2 as cn,
  confirm,
  createAlertDialogController,
  createCheckboxController,
  createCheckboxGroupController,
  createCollapsibleController,
  createConfirm,
  createFileInputController,
  createInputController,
  createMenuController,
  createResizableController,
  createSegmentedControlController,
  createTabsController,
  createToaster,
  createToolbarController,
  createTooltipController,
  formatFileSize,
  generatePlayBanner,
  pickPlayBannerPattern,
  pickPlayHue,
  placeFloating,
  readPoeticSeed,
  readPoeticTheme,
  readPoeticThemePreference,
  seedHueFromImage,
  seedHueFromPixels,
  seedHuesFromImage,
  seedHuesFromPixels,
  shorelineCells,
  spreadPlayHues,
  stepSpring,
  toast,
  useFieldControl,
  useModalOpen,
  usePoeticTheme
};
