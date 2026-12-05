'use client';

// src/components/account-menu.tsx
import { PopoverContent as SdkPopoverContent2 } from "@ui-sdk/react/popover";
import { Fragment as Fragment2, useCallback, useRef as useRef2, useState } from "react";

// src/lib/cn.ts
import { extendTailwindMerge } from "tailwind-merge";
var twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      shadow: [
        {
          shadow: [
            "control",
            "control-hover",
            "primary",
            "well",
            "well-checked",
            "checkbox-checked",
            "thumb",
            "thumb-checked",
            "card",
            "card-hover",
            "overlay",
            "frame"
          ]
        }
      ]
    }
  }
});
function cn(...values) {
  return twMerge(values);
}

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
import Check from "kubai-icons-react/line/icons/check";
import ChevronDown from "kubai-icons-react/line/icons/chevron-down";
import ChevronLeft from "kubai-icons-react/line/icons/chevron-left";
import ChevronRight from "kubai-icons-react/line/icons/chevron-right";
import Minus from "kubai-icons-react/line/icons/minus";
import MoreHorizontal from "kubai-icons-react/line/icons/more-horizontal";
import Play from "kubai-icons-react/line/icons/play";
import Plus from "kubai-icons-react/line/icons/plus";
import RotateCw from "kubai-icons-react/line/icons/rotate-cw";
import Undo from "kubai-icons-react/line/icons/undo";
import X from "kubai-icons-react/line/icons/x";
import { forwardRef } from "react";
import { jsx } from "react/jsx-runtime";
"use client";
var layered = (component) => ({ component, kind: "layered" });
var line = (component) => ({ component, kind: "line" });
var ICON_REGISTRY = {
  add: line(Plus),
  alert: layered(TriangleAlert),
  attach: layered(Paperclip),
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
  logout: layered(LogOut),
  minus: line(Minus),
  moon: layered(Moon),
  more: line(MoreHorizontal),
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
  tag: layered(Tag),
  terminal: layered(Terminal),
  undo: line(Undo),
  upload: layered(CloudUpload)
};
var ICON_NAMES = Object.keys(ICON_REGISTRY);
var Icon = forwardRef(function Icon({ name, size = 16, trigger = "none", variant, strokeWidth, className, ...props }, ref) {
  const { component: Component, kind } = ICON_REGISTRY[name];
  if (kind === "line") {
    return /* @__PURE__ */ jsx(Component, {
      ref,
      size,
      trigger,
      variant: variant ?? "outline",
      strokeWidth: strokeWidth ?? 1.75,
      focusable: "false",
      className: cn("poetic-icon poetic-icon-line shrink-0", className),
      ...props
    });
  }
  return /* @__PURE__ */ jsx(Component, {
    ref,
    size,
    trigger,
    ...variant !== undefined ? { variant } : {},
    focusable: "false",
    className: cn("poetic-icon poetic-icon-layered shrink-0", className),
    ...props
  });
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
import { jsx as jsx2 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsx2("svg", {
    ref: svgRef,
    "aria-hidden": "true",
    "data-slot": "popup-bubble",
    "data-tone": tone,
    "data-arrow": arrow ? "" : undefined,
    className: "poetic-popup-bubble pointer-events-none absolute inset-0 -z-10 h-full w-full overflow-visible",
    children: /* @__PURE__ */ jsx2("path", {
      ref: pathRef,
      vectorEffect: "non-scaling-stroke"
    })
  });
}

// src/components/popover.tsx
import { jsx as jsx3, jsxs, Fragment } from "react/jsx-runtime";
"use client";
function PopoverArrow({ className, ...props }) {
  return /* @__PURE__ */ jsx3(SdkPopoverArrow, {
    className: cn(className),
    ...props
  });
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
  return /* @__PURE__ */ jsx3(SdkPopoverContent, {
    sideOffset: resolvedSideOffset,
    collisionPadding,
    arrowPadding,
    className: cn("isolate z-50 w-72 overflow-visible overscroll-contain rounded-xl border border-transparent bg-transparent p-4 text-ink", className),
    ...props,
    children: typeof children === "function" ? (state) => /* @__PURE__ */ jsxs(Fragment, {
      children: [
        /* @__PURE__ */ jsx3(PopupBubble, {
          tone: "overlay",
          arrow
        }),
        children(state)
      ]
    }) : /* @__PURE__ */ jsxs(Fragment, {
      children: [
        /* @__PURE__ */ jsx3(PopupBubble, {
          tone: "overlay",
          arrow
        }),
        children
      ]
    })
  });
}
function PopoverTitle({ className, ...props }) {
  return /* @__PURE__ */ jsx3(SdkPopoverTitle, {
    className: cn("text-sm font-medium tracking-[-0.01em] text-ink", className),
    ...props
  });
}
function PopoverDescription({ className, ...props }) {
  return /* @__PURE__ */ jsx3(SdkPopoverDescription, {
    className: cn("mt-1 text-xs leading-relaxed text-ink-muted", className),
    ...props
  });
}

// src/components/separator.tsx
import { Separator as SdkSeparator } from "@ui-sdk/react/separator";
import { jsx as jsx4 } from "react/jsx-runtime";
"use client";
function Separator({ className, ...props }) {
  return /* @__PURE__ */ jsx4(SdkSeparator, {
    className: cn("shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-4 data-[orientation=vertical]:w-px", className),
    ...props
  });
}

// src/components/account-menu.tsx
import { jsx as jsx5, jsxs as jsxs2, Fragment as Fragment3 } from "react/jsx-runtime";
"use client";
function CheckIcon({ visible }) {
  return /* @__PURE__ */ jsx5(Icon, {
    name: "checkmark",
    size: 14,
    "data-checked": visible ? "" : undefined,
    className: cn("poetic-account-check ml-auto text-ink", visible ? "opacity-100 scale-100" : "pointer-events-none opacity-0 scale-50")
  });
}
function HoverGroup({
  children,
  className
}) {
  const groupRef = useRef2(null);
  const [rect, setRect] = useState({
    top: 0,
    height: 0,
    visible: false,
    instant: true
  });
  const moveTo = useCallback((el) => {
    const group = groupRef.current;
    if (!group)
      return;
    let top;
    let height;
    if (el.offsetHeight > 0) {
      top = 0;
      let node = el;
      while (node && node !== group) {
        top += node.offsetTop;
        node = node.offsetParent;
      }
      height = el.offsetHeight;
    } else {
      const groupBox = group.getBoundingClientRect();
      const itemBox = el.getBoundingClientRect();
      top = itemBox.top - groupBox.top;
      height = itemBox.height;
    }
    setRect((prev) => ({
      top,
      height,
      visible: true,
      instant: !prev.visible
    }));
  }, []);
  const hide = useCallback(() => {
    setRect((prev) => prev.visible ? { ...prev, visible: false } : prev);
  }, []);
  return /* @__PURE__ */ jsxs2("div", {
    ref: groupRef,
    onPointerLeave: hide,
    onBlur: (e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) {
        hide();
      }
    },
    className: cn("relative", className),
    children: [
      /* @__PURE__ */ jsx5("div", {
        "aria-hidden": "true",
        "data-visible": rect.visible ? "" : undefined,
        "data-instant": rect.instant ? "" : undefined,
        className: "poetic-account-hover-pill pointer-events-none absolute inset-x-1 top-0 z-[1] rounded-xl bg-ink/[0.06]",
        style: {
          transform: `translateY(${rect.top}px)`,
          height: `${rect.height}px`,
          opacity: rect.visible ? 1 : 0
        }
      }),
      children({ onItemEnter: moveTo, onItemFocus: moveTo })
    ]
  });
}
var WORKSPACE_ITEMS = [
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
  workspace: controlledWorkspace,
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
  const [uncontrolledWorkspace, setUncontrolledWorkspace] = useState(defaultWorkspace);
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen ?? false);
  const workspace = controlledWorkspace ?? uncontrolledWorkspace;
  const isOpen = controlledOpen ?? uncontrolledOpen;
  function handleOpenChange(next) {
    if (controlledOpen === undefined)
      setUncontrolledOpen(next);
    onOpenChange?.(next);
  }
  function selectWorkspace(next) {
    if (controlledWorkspace === undefined)
      setUncontrolledWorkspace(next);
    onWorkspaceChange?.(next);
  }
  function triggerAction(action) {
    onAction?.(action);
    handleOpenChange(false);
  }
  const resolvedSections = sections ?? [
    {
      id: "workspaces",
      items: WORKSPACE_ITEMS.map((item) => ({
        id: item.id,
        label: item.label,
        checked: workspace === item.id,
        closeOnSelect: false,
        onSelect: () => selectWorkspace(item.id)
      }))
    },
    {
      id: "account",
      items: [
        { id: "profile", label: "Profile", onSelect: () => triggerAction("profile") },
        { id: "preferences", label: "Preferences", onSelect: () => triggerAction("preferences") }
      ]
    },
    {
      id: "session",
      items: [
        { id: "billing", label: "Billing", onSelect: () => triggerAction("billing") },
        { id: "help", label: "Help", onSelect: () => triggerAction("help") },
        { id: "signout", label: "Sign out", onSelect: () => triggerAction("signout") }
      ]
    }
  ];
  const visibleSections = resolvedSections.filter((section) => section.items.length > 0);
  return /* @__PURE__ */ jsxs2(SdkPopover, {
    open: isOpen,
    onOpenChange: handleOpenChange,
    children: [
      /* @__PURE__ */ jsx5(SdkPopoverTrigger, {
        disabled,
        "aria-label": userLabel,
        "data-testid": triggerTestId,
        className: cn("group relative inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-transparent bg-surface p-[2.5px] shadow-control transition-[box-shadow,scale] duration-200 ease-(--poetic-ease) will-change-[scale] select-none hover:shadow-control-hover enabled:active:scale-(--poetic-press-scale) enabled:active:duration-75 motion-reduce:active:scale-100 data-open:shadow-[0_0_0_1.5px_var(--poetic-ink),0_1px_2px_0_oklch(0_0_0/0.10)] data-disabled:cursor-not-allowed data-disabled:opacity-50", className),
        children: trigger ?? /* @__PURE__ */ jsx5("span", {
          className: "inline-flex h-full w-full items-center justify-center rounded-full bg-well text-xs font-semibold leading-none text-ink transition-colors duration-150 group-hover:bg-well-focus",
          children: initial
        })
      }),
      /* @__PURE__ */ jsxs2(SdkPopoverContent2, {
        "data-account-menu": "",
        side,
        align,
        sideOffset: 10,
        alignOffset: align === "center" ? 0 : -12,
        collisionPadding: 12,
        arrowPadding: 16,
        className: cn("isolate z-50 w-52 overflow-visible rounded-2xl border border-transparent bg-transparent p-0 text-ink", contentClassName),
        children: [
          /* @__PURE__ */ jsx5(PopupBubble, {
            tone: "overlay"
          }),
          /* @__PURE__ */ jsx5(PopoverTitle, {
            className: "sr-only",
            children: userLabel
          }),
          /* @__PURE__ */ jsx5("div", {
            className: "max-h-(--available-height) overscroll-contain overflow-x-hidden overflow-y-auto rounded-[inherit]",
            children: /* @__PURE__ */ jsx5(HoverGroup, {
              children: ({ onItemEnter, onItemFocus }) => /* @__PURE__ */ jsx5(Fragment3, {
                children: visibleSections.map((section, sectionIndex) => /* @__PURE__ */ jsxs2(Fragment2, {
                  children: [
                    sectionIndex > 0 ? /* @__PURE__ */ jsx5(Separator, {
                      className: "relative z-0"
                    }) : null,
                    /* @__PURE__ */ jsx5("div", {
                      className: "flex flex-col p-1",
                      children: section.items.map((item) => /* @__PURE__ */ jsxs2("button", {
                        type: "button",
                        disabled: item.disabled,
                        "aria-pressed": item.checked !== undefined ? item.checked : undefined,
                        "data-testid": item.testId,
                        onPointerEnter: (e) => {
                          if (!item.disabled)
                            onItemEnter(e.currentTarget);
                        },
                        onFocus: (e) => {
                          if (!item.disabled)
                            onItemFocus(e.currentTarget);
                        },
                        onClick: () => {
                          item.onSelect?.();
                          if (item.closeOnSelect !== false)
                            handleOpenChange(false);
                        },
                        className: cn("relative z-10 flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-left text-[13px] font-normal tracking-[-0.01em] text-ink transition-transform duration-150 ease-out select-none active:scale-(--poetic-press-scale) motion-reduce:active:scale-100 disabled:cursor-not-allowed disabled:opacity-40", item.tone === "danger" && "text-danger-ink"),
                        children: [
                          item.description ? /* @__PURE__ */ jsxs2("span", {
                            className: "flex min-w-0 flex-1 flex-col",
                            children: [
                              /* @__PURE__ */ jsx5("span", {
                                className: "truncate",
                                children: item.label
                              }),
                              /* @__PURE__ */ jsx5("span", {
                                className: "truncate text-[11px] leading-tight text-ink-muted",
                                children: item.description
                              })
                            ]
                          }) : /* @__PURE__ */ jsx5("span", {
                            children: item.label
                          }),
                          item.trailing,
                          item.checked !== undefined ? /* @__PURE__ */ jsx5(CheckIcon, {
                            visible: item.checked
                          }) : null
                        ]
                      }, item.id))
                    })
                  ]
                }, section.id ?? sectionIndex))
              })
            })
          })
        ]
      })
    ]
  });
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
import { jsx as jsx6, jsxs as jsxs3 } from "react/jsx-runtime";
"use client";
function AlertDialogBackdrop({ className, ...props }) {
  return /* @__PURE__ */ jsx6(SdkAlertDialogBackdrop, {
    className: cn("fixed inset-0 bg-backdrop backdrop-blur-[2px]", className),
    ...props
  });
}
function AlertDialogContent({ className, ...props }) {
  return /* @__PURE__ */ jsx6(SdkAlertDialogContent, {
    className: cn("fixed top-1/2 left-1/2 max-h-[85vh] w-[min(92vw,26rem)] -translate-x-1/2 -translate-y-1/2 overscroll-contain overflow-y-auto rounded-2xl border-0 bg-overlay p-5 text-ink shadow-overlay", className),
    ...props
  });
}
function AlertDialogTitle({ className, ...props }) {
  return /* @__PURE__ */ jsx6(SdkAlertDialogTitle, {
    className: cn("text-[15px] font-semibold tracking-[-0.015em] text-ink", className),
    ...props
  });
}
function AlertDialogDescription({ className, ...props }) {
  return /* @__PURE__ */ jsx6(SdkAlertDialogDescription, {
    className: cn("mt-1.5 text-[13px] leading-relaxed text-ink-muted", className),
    ...props
  });
}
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
  return /* @__PURE__ */ jsxs3(SdkAlertDialog, {
    ...open !== undefined ? { open } : {},
    ...defaultOpen !== undefined ? { defaultOpen } : {},
    onOpenChange: (next) => onOpenChange?.(next),
    children: [
      trigger && /* @__PURE__ */ jsx6(SdkAlertDialogTrigger, {
        render: /* @__PURE__ */ jsx6("span", {
          className: "inline-flex"
        }),
        children: trigger
      }),
      /* @__PURE__ */ jsx6(AlertDialogBackdrop, {}),
      /* @__PURE__ */ jsxs3(AlertDialogContent, {
        className,
        children: [
          /* @__PURE__ */ jsx6(AlertDialogTitle, {
            children: title
          }),
          description && /* @__PURE__ */ jsx6(AlertDialogDescription, {
            children: description
          }),
          children && /* @__PURE__ */ jsx6("div", {
            className: "mt-4",
            children
          }),
          /* @__PURE__ */ jsxs3("div", {
            className: "mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
            children: [
              /* @__PURE__ */ jsx6(SdkAlertDialogClose, {
                disabled: pending,
                className: "inline-flex min-h-9 cursor-pointer items-center justify-center rounded-lg border border-transparent bg-surface-raised px-3.5 text-[13px] font-medium tracking-[-0.01em] text-ink shadow-control transition-[background-color,box-shadow,scale] duration-200 ease-(--poetic-ease) hover:shadow-control-hover enabled:active:scale-(--poetic-press-scale) enabled:active:duration-75 motion-reduce:active:scale-100 disabled:cursor-not-allowed disabled:opacity-50",
                children: cancelLabel
              }),
              /* @__PURE__ */ jsx6(SdkAlertDialogClose, {
                value: "confirm",
                disabled: pending || confirmDisabled,
                action: () => onConfirm(),
                className: cn("inline-flex min-h-9 cursor-pointer items-center justify-center rounded-lg border border-transparent px-3.5 text-[13px] font-medium tracking-[-0.01em] shadow-primary transition-[background-color,box-shadow,scale] duration-200 ease-(--poetic-ease) enabled:active:scale-(--poetic-press-scale) enabled:active:duration-75 motion-reduce:active:scale-100 disabled:cursor-not-allowed disabled:opacity-50", tone === "danger" ? "bg-danger-solid text-danger-fg hover:bg-danger-hover" : "bg-primary text-primary-fg hover:bg-primary-hover"),
                children: confirmLabel
              })
            ]
          })
        ]
      })
    ]
  });
}
// src/components/avatar.tsx
import {
  Avatar as SdkAvatar,
  AvatarFallback as SdkAvatarFallback,
  AvatarImage as SdkAvatarImage
} from "@ui-sdk/react/avatar";
import { jsx as jsx7, jsxs as jsxs4, Fragment as Fragment4 } from "react/jsx-runtime";
"use client";
var AVATAR_SIZES = {
  xs: "h-6 w-6 p-[2px] text-[10px]",
  sm: "h-8 w-8 p-[2.5px] text-xs",
  md: "h-10 w-10 p-[3px] text-sm",
  lg: "h-12 w-12 p-[3.5px] text-base"
};
var DETERMINISTIC_TONES = [
  "bg-well text-ink",
  "bg-info-soft text-info-ink",
  "bg-success-soft text-success-ink",
  "bg-warning-soft text-warning-ink",
  "bg-danger-soft text-danger-ink"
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
function avatarToneClass(seed) {
  if (!seed)
    return DETERMINISTIC_TONES[0];
  let hash = 0;
  for (let i = 0;i < seed.length; i += 1) {
    hash = hash * 31 + seed.charCodeAt(i) | 0;
  }
  return DETERMINISTIC_TONES[Math.abs(hash) % DETERMINISTIC_TONES.length];
}
function Avatar({
  src,
  alt,
  name,
  initials,
  size = "sm",
  deterministicColor = true,
  className,
  children,
  ...props
}) {
  const label = alt ?? name ?? "";
  const resolvedInitials = initials ?? avatarInitials(name ?? alt);
  const toneClass = deterministicColor ? avatarToneClass(name ?? alt ?? initials) : "bg-well text-ink";
  return /* @__PURE__ */ jsx7(SdkAvatar, {
    className: cn("relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-transparent bg-surface shadow-control select-none", AVATAR_SIZES[size], className),
    ...props,
    children: children ?? /* @__PURE__ */ jsxs4(Fragment4, {
      children: [
        src && /* @__PURE__ */ jsx7(AvatarImage, {
          src,
          alt: label
        }),
        /* @__PURE__ */ jsxs4(AvatarFallback, {
          className: toneClass,
          children: [
            /* @__PURE__ */ jsx7("span", {
              "aria-hidden": "true",
              children: resolvedInitials
            }),
            label && /* @__PURE__ */ jsx7("span", {
              className: "sr-only",
              children: label
            })
          ]
        })
      ]
    })
  });
}
function AvatarImage({ className, ...props }) {
  return /* @__PURE__ */ jsx7(SdkAvatarImage, {
    className: cn("h-full w-full rounded-full object-cover", className),
    ...props
  });
}
function AvatarFallback({ className, ...props }) {
  return /* @__PURE__ */ jsx7(SdkAvatarFallback, {
    className: cn("inline-flex h-full w-full items-center justify-center rounded-full bg-well font-semibold leading-none tracking-[-0.01em] text-ink", className),
    ...props
  });
}
// src/components/badge.tsx
import { jsx as jsx8 } from "react/jsx-runtime";
var TONE_CLASSES = {
  neutral: "border-transparent bg-surface-raised text-ink-muted shadow-control",
  inverted: "border-transparent bg-primary-fg/18 text-primary-fg",
  success: "border-success-edge bg-success-soft text-success-ink",
  warning: "border-warning-edge bg-warning-soft text-warning-ink",
  danger: "border-danger-edge bg-danger-soft text-danger-ink",
  info: "border-info-edge bg-info-soft text-info-ink",
  accent: "border-accent-edge bg-accent-soft text-accent-ink"
};
var SIZE_CLASSES = {
  xs: "px-2 py-0.5 text-[10px]",
  sm: "px-2 py-0.5 text-[11px]"
};
function Badge({
  tone = "neutral",
  size = "sm",
  mono = false,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx8("span", {
    className: cn("inline-flex items-center gap-1 rounded-full border font-medium leading-tight", TONE_CLASSES[tone], SIZE_CLASSES[size], mono ? "font-mono tabular-nums" : "poetic-playful", className),
    ...props
  });
}
// src/components/brand.tsx
import { jsx as jsx9 } from "react/jsx-runtime";
var POETIC_MARK_VIEWBOX = "0 0 164.706 92.109";
var POETIC_MARK_PATH = "M141.925 0H25.6102C11.7782 0 1.04785 11.6524 1.04785 25.736V45.017C16.0954 29.0054 35.5022 19.1343 54.6994 19.1343C70.7949 19.2601 82.6569 25.1492 92.9261 31.5412C103.216 38.1219 116.378 44.8703 131.865 44.996C149.512 44.996 164.706 34.8316 164.706 21.5444C164.706 9.68242 153.724 0 141.925 0ZM164.706 45.017C149.491 61.9088 131.446 70.0194 113.402 70.0404C97.6207 69.8727 86.094 63.6902 75.8457 57.7592C64.5495 51.0737 51.43 45.6247 36.9902 45.6038C17.4787 45.7086 0 56.7952 0 70.2709C0 82.3844 11.883 92.1088 23.6821 92.1088H140.793C153.913 92.1088 164.706 81.0851 164.706 69.4536V45.017Z";
var POETIC_APP_ICON_VIEWBOX = "84.75 92.94 342.5 326.12";
var POETIC_APP_ICON_PATH = "M364.973 92.9444H146.787C112.554 92.9444 84.7864 120.431 84.7864 155.11V240.158C107.732 198.115 151.946 172.882 193.605 172.882C229.802 172.882 255.323 188.957 277.554 206.668C300.005 224.701 327.244 241.882 356.214 241.882C398.298 241.882 427.248 207.403 427.248 179.999V155.13C427.248 120.444 399.15 92.965 364.918 92.965L364.973 92.9444ZM326.502 306.164C294.234 305.755 269.324 289.518 246.399 273.12C221.737 255.492 193.68 239.746 161.9 239.746C115.927 239.746 84.752 275.043 84.752 300.606V347.678C84.752 388.004 117.638 419.056 152.928 419.056H358.336C396.21 419.056 427.241 386.582 427.241 347.678V238.241C405.443 282.002 363.805 306.583 326.46 306.136L326.502 306.164Z";
var POETIC_WORDMARK_VIEWBOX = "0 0 446 129";
var POETIC_WORDMARK_PATH = "M62.78 0.0039978H1.15V2.82001C7.87 3.78001 13.63 6.72401 13.63 13.12V112.58C13.63 120.388 6.462 123.91 0 124.68V127.624H53.82V124.68C46.844 123.912 39.36 120.2 39.36 112.58V73.73H58.82C90.12 73.73 108.16 56.64 108.16 35.07C108.16 13.5 89.28 0 62.78 0V0.0039978ZM49.6 68.864H39.36V5.37401H52.35C70.53 5.37401 78.85 18.044 78.85 35.714C78.85 56.574 67.33 68.864 49.6 68.864ZM172.75 88.804C164.302 102.694 155.09 120.104 140.62 120.104C126.03 119.592 116.11 102.564 116.11 84.004C116.11 64.484 125.502 52.9171 138.108 52.9171C152.318 52.9171 163.72 67.304 174.73 84.454C187.59 106.024 203.85 128.994 229.19 128.994C247.24 128.994 262.6 115.494 267.78 102.174L264.068 100.318C258.18 108.83 248.008 114.208 237.888 114.208C219.648 114.208 207.808 99.938 198.718 85.148C185.658 62.878 169.088 44.448 142.398 44.448C115.778 44.448 92.0278 65.188 92.0278 89.568C92.0278 113.248 114.168 128.868 138.108 128.868C157.948 128.868 173.688 117.478 183.288 104.808C179.64 99.56 175.992 93.928 172.728 88.808L172.75 88.804ZM230.05 44.4039C212.64 44.4039 198.69 54.3879 189.92 66.1639C193.824 70.9639 197.472 76.5339 200.54 81.2639C207.068 66.0939 214.851 52.9171 228.611 52.9171C241.791 52.9171 249.5 64.3039 249.76 78.3239H233.06C220.52 78.3239 209.19 80.3719 202.15 84.2119L205.798 89.2679C212.518 86.1959 222.118 85.1079 231.458 85.1079H272.288C274.656 61.4879 254.238 44.4079 230.048 44.4079L230.05 44.4039ZM325.25 109.704C322.114 114.632 317.506 117.384 312.51 117.384C305.342 117.384 301.05 111.88 301.05 102.724V50.4339H322.43V45.3139H301.05V17.924H295.61C294.33 17.924 293.562 18.8839 293.114 20.2279C289.018 34.1779 278.264 43.6479 266.424 45.3179V50.4379H277.044C277.812 50.4379 278.196 50.8859 278.196 51.6539V101.954C278.196 119.684 289.776 128.964 302.136 128.964C313.596 128.964 324.026 121.028 327.866 111.424L325.242 109.696L325.25 109.704ZM346.35 36.174C354.457 36.174 361.03 29.9194 361.03 22.204C361.03 14.4886 354.457 8.23401 346.35 8.23401C338.242 8.23401 331.67 14.4886 331.67 22.204C331.67 29.9194 338.242 36.174 346.35 36.174ZM359.65 114.404V44.004L325.86 51.556V53.604C331.556 54.244 335.844 57.316 335.844 62.564V114.404C335.844 121.444 329.7 124.196 325.024 124.834V127.65H370.844V124.834C365.532 124.194 359.644 121.25 359.644 114.404H359.65ZM442.45 104.804C436.69 111.844 427.86 116.324 418.71 116.324C400.98 116.324 387.93 100.644 387.93 80.1039C387.93 60.2039 396.442 49.5739 407.83 49.5739C419.73 49.5739 426.33 64.2939 429.72 76.3939H430.744L445.974 63.6539C441.558 51.5539 427.034 44.3939 410.904 44.3939C386.004 44.3939 365.144 63.6539 365.144 88.1039C365.144 112.934 385.434 128.804 407.964 128.804C423.834 128.804 438.234 119.076 445.214 106.854L442.462 104.806L442.45 104.804Z";
function PoeticMark({ className, ...props }) {
  return /* @__PURE__ */ jsx9("svg", {
    viewBox: POETIC_MARK_VIEWBOX,
    fill: "currentColor",
    "aria-hidden": "true",
    className: cn("h-6 w-auto shrink-0 select-none", className),
    ...props,
    children: /* @__PURE__ */ jsx9("path", {
      d: POETIC_MARK_PATH
    })
  });
}
function PoeticAppIcon({ className, ...props }) {
  return /* @__PURE__ */ jsx9("svg", {
    viewBox: POETIC_APP_ICON_VIEWBOX,
    fill: "currentColor",
    "aria-hidden": "true",
    className: cn("h-6 w-auto shrink-0 select-none", className),
    ...props,
    children: /* @__PURE__ */ jsx9("path", {
      d: POETIC_APP_ICON_PATH
    })
  });
}
function PoeticWordmark({ className, ...props }) {
  return /* @__PURE__ */ jsx9("svg", {
    viewBox: POETIC_WORDMARK_VIEWBOX,
    fill: "currentColor",
    role: "img",
    "aria-label": "Poetic",
    className: cn("h-6 w-auto shrink-0 select-none", className),
    ...props,
    children: /* @__PURE__ */ jsx9("path", {
      d: POETIC_WORDMARK_PATH
    })
  });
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
  return /* @__PURE__ */ jsx9("span", {
    "aria-hidden": "true",
    className: cn("inline-block shrink-0 rounded-full", DOT_TONE_CLASSES[tone], DOT_SIZE_CLASSES[size], className),
    ...props
  });
}
// src/components/breadcrumb.tsx
import { jsx as jsx10 } from "react/jsx-runtime";
function Breadcrumb({ "aria-label": ariaLabel = "Breadcrumb", className, ...props }) {
  return /* @__PURE__ */ jsx10("nav", {
    "aria-label": ariaLabel,
    className: cn("min-w-0", className),
    ...props
  });
}
function BreadcrumbList({ className, ...props }) {
  return /* @__PURE__ */ jsx10("ol", {
    className: cn("flex flex-wrap items-center gap-1.5 text-[13px] tracking-[-0.01em] text-ink-muted", className),
    ...props
  });
}
function BreadcrumbItem({ className, ...props }) {
  return /* @__PURE__ */ jsx10("li", {
    className: cn("inline-flex min-w-0 items-center gap-1.5", className),
    ...props
  });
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
  const shared = cn("inline-flex cursor-pointer items-center truncate rounded-md px-1 py-0.5 text-ink-muted transition-colors duration-150 hover:bg-well/70 hover:text-ink", className);
  if (asButton || !href && onPress) {
    return /* @__PURE__ */ jsx10("button", {
      type: "button",
      onClick: (e) => {
        onPress?.();
        onClick?.(e);
      },
      className: shared,
      children
    });
  }
  return /* @__PURE__ */ jsx10("a", {
    href,
    onClick,
    className: shared,
    ...props,
    children
  });
}
function BreadcrumbPage({ className, ...props }) {
  return /* @__PURE__ */ jsx10("span", {
    role: "link",
    "aria-disabled": "true",
    "aria-current": "page",
    className: cn("truncate px-1 py-0.5 font-medium text-ink", className),
    ...props
  });
}
function BreadcrumbSeparator({
  children,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx10("li", {
    role: "presentation",
    "aria-hidden": "true",
    className: cn("inline-flex shrink-0 items-center text-ink-subtle select-none", className),
    ...props,
    children: children ?? /* @__PURE__ */ jsx10("svg", {
      viewBox: "0 0 16 16",
      fill: "none",
      className: "h-3.5 w-3.5",
      "aria-hidden": "true",
      children: /* @__PURE__ */ jsx10("path", {
        d: "M6.25 4.25 9.75 8l-3.5 3.75",
        stroke: "currentColor",
        strokeWidth: "1.4",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      })
    })
  });
}
function BreadcrumbEllipsis({ className, ...props }) {
  return /* @__PURE__ */ jsx10("span", {
    role: "presentation",
    "aria-hidden": "true",
    className: cn("inline-flex h-6 w-6 items-center justify-center text-ink-subtle", className),
    ...props,
    children: "…"
  });
}
// src/components/button.tsx
import { Button as SdkButton } from "@ui-sdk/react/button";
import { jsx as jsx11 } from "react/jsx-runtime";
"use client";
var VARIANT_CLASSES = {
  primary: "border-transparent bg-primary text-primary-fg shadow-primary hover:bg-primary-hover",
  accent: "border-transparent bg-accent text-accent-fg shadow-primary hover:bg-accent-hover",
  secondary: "border-transparent bg-surface-raised text-ink shadow-control hover:shadow-control-hover",
  outline: "border-transparent bg-surface text-ink shadow-control hover:bg-surface-raised hover:shadow-control-hover",
  ghost: "border-transparent bg-transparent text-ink-muted hover:bg-well/75 hover:text-ink",
  pill: "poetic-playful rounded-full! border-transparent bg-surface-raised text-ink shadow-control hover:shadow-control-hover",
  success: "border-success-edge bg-success-soft text-success-ink hover:brightness-97",
  danger: "border-danger-edge bg-danger-soft text-danger-ink hover:brightness-97",
  warning: "border-warning-edge bg-warning-soft text-warning-ink hover:brightness-97",
  info: "border-info-edge bg-info-soft text-info-ink hover:brightness-97"
};
var SIZE_CLASSES2 = {
  xs: "min-h-7 gap-1.5 rounded-md px-2.5 text-[11px]",
  sm: "min-h-8 gap-1.5 rounded-md px-3 text-[13px]",
  md: "min-h-9 gap-2 rounded-lg px-3.5 text-[13px]"
};
function Button({
  variant = "outline",
  size = "sm",
  staticPress = false,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx11(SdkButton, {
    className: cn("inline-flex shrink-0 cursor-pointer items-center justify-center border font-medium tracking-[-0.01em] transition-[color,background-color,box-shadow,scale] duration-200 ease-(--poetic-ease) select-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-pending:cursor-wait data-pending:opacity-75", !staticPress && "will-change-[scale] enabled:active:scale-(--poetic-press-scale) enabled:active:duration-75 motion-reduce:active:scale-100", VARIANT_CLASSES[variant], SIZE_CLASSES2[size], className),
    ...props
  });
}
// src/components/card.tsx
import { jsx as jsx12 } from "react/jsx-runtime";
var CARD_VARIANTS = {
  raised: "rounded-xl border border-transparent bg-surface shadow-card",
  well: "rounded-xl border border-border bg-well/65",
  frame: "rounded-2xl border border-transparent bg-surface shadow-frame"
};
function Card({
  interactive = false,
  variant = "raised",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx12("div", {
    className: cn(CARD_VARIANTS[variant], interactive && "transition-[box-shadow,transform,background-color] duration-200 ease-out hover:shadow-card-hover", className),
    ...props
  });
}
function EmptyState({ className, ...props }) {
  return /* @__PURE__ */ jsx12("div", {
    className: cn("poetic-playful rounded-xl border border-dashed border-border-strong bg-surface-subtle p-8 text-[13px] font-medium leading-relaxed text-ink-muted", className),
    ...props
  });
}
var ALERT_TONE_CLASSES = {
  danger: "border-danger-edge bg-danger-soft text-danger-ink",
  warning: "border-warning-edge bg-warning-soft text-warning-ink",
  info: "border-info-edge bg-info-soft text-info-ink",
  success: "border-success-edge bg-success-soft text-success-ink"
};
function Alert({ tone = "danger", className, ...props }) {
  return /* @__PURE__ */ jsx12("div", {
    role: "alert",
    className: cn("rounded-lg border px-4 py-3 text-xs leading-relaxed", ALERT_TONE_CLASSES[tone], className),
    ...props
  });
}
// src/components/card-stack.tsx
import {
  useCallback as useCallback2,
  useEffect,
  useRef as useRef3,
  useState as useState2
} from "react";
import { jsx as jsx13, jsxs as jsxs5 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsxs5("div", {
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
    className: cn("group flex flex-col overflow-hidden rounded-xl border border-transparent bg-surface text-left shadow-card transition-[box-shadow,transform,opacity] duration-200 ease-(--poetic-ease) data-dragging:opacity-55", interactive && "cursor-pointer hover:shadow-card-hover", isDraggable && "cursor-grab active:cursor-grabbing", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs5("div", {
        className: cn("relative h-40 w-full overflow-hidden bg-well/65", stageClassName),
        style: stageBackground ? { background: stageBackground } : undefined,
        children: [
          layers >= 3 && /* @__PURE__ */ jsx13("div", {
            "aria-hidden": "true",
            className: "pointer-events-none absolute inset-x-7 top-1.5 bottom-0 rounded-t-[10px] border border-b-0 border-border bg-surface-subtle opacity-70 transition-transform duration-200 ease-(--poetic-ease) group-hover:-translate-y-0.5 motion-reduce:transition-none"
          }),
          layers >= 2 && /* @__PURE__ */ jsx13("div", {
            "aria-hidden": "true",
            className: "pointer-events-none absolute top-2.5 right-3.5 left-6 bottom-0 rounded-t-[10px] border border-b-0 border-border bg-surface-subtle transition-transform duration-200 ease-(--poetic-ease) group-hover:-translate-y-0.5 motion-reduce:transition-none"
          }),
          /* @__PURE__ */ jsx13("div", {
            className: cn("absolute top-4 right-5 left-3.5 bottom-0 flex flex-col overflow-hidden rounded-t-[10px] border border-b-0 border-border bg-surface-raised p-3 shadow-control transition-transform duration-200 ease-(--poetic-ease) group-hover:-translate-y-1 motion-reduce:transition-none", sheetClassName),
            children
          })
        ]
      }),
      footer && /* @__PURE__ */ jsx13("div", {
        className: "px-3 py-2.5",
        children: footer
      })
    ]
  });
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
  const clearDropHighlight = useCallback2(() => {
    if (activeTargetRef.current) {
      activeTargetRef.current.removeAttribute("data-drop-active");
      activeTargetRef.current = null;
    }
  }, []);
  const findDropTarget = useCallback2((x, y) => {
    if (!onDropTarget || typeof document.elementsFromPoint !== "function")
      return null;
    const els = document.elementsFromPoint(x, y);
    for (const el of els) {
      const match = el.closest(dropTargetSelector);
      if (match)
        return match;
    }
    return null;
  }, [dropTargetSelector, onDropTarget]);
  const cycleTop = useCallback2((direction) => {
    if (items.length === 0)
      return;
    const top = items[0];
    const label = getLabel?.(top) ?? getKey(top);
    if (direction && onSwipe) {
      onSwipe(top, direction);
      announce(`Swiped ${label} ${direction}`);
    }
    if (onCycle) {
      const nextItems = [...items.slice(1), top];
      onCycle(top, nextItems);
      if (!direction)
        announce(`Sent ${label} to back of stack`);
    }
  }, [announce, getKey, getLabel, items, onCycle, onSwipe]);
  const resetDrag = useCallback2(() => {
    pointerIdRef.current = null;
    setDragging(false);
    setOffset({ x: 0, y: 0 });
    clearDropHighlight();
    document.documentElement.removeAttribute("data-poetic-dragging");
  }, [clearDropHighlight]);
  useEffect(() => {
    if (!dragging)
      return;
    const onPointerMove = (e) => {
      if (pointerIdRef.current !== e.pointerId)
        return;
      const dx = e.clientX - originRef.current.x;
      const dy = e.clientY - originRef.current.y;
      setOffset({ x: dx, y: dy });
      const target = findDropTarget(e.clientX, e.clientY);
      if (target !== activeTargetRef.current) {
        clearDropHighlight();
        if (target) {
          target.setAttribute("data-drop-active", "");
          activeTargetRef.current = target;
        }
      }
    };
    const onPointerUp = (e) => {
      if (pointerIdRef.current !== e.pointerId)
        return;
      const dx = e.clientX - originRef.current.x;
      const dy = e.clientY - originRef.current.y;
      const target = findDropTarget(e.clientX, e.clientY);
      const top = items[0];
      resetDrag();
      if (!top)
        return;
      if (target && onDropTarget) {
        const targetId = target.getAttribute("data-poetic-drop-target") ?? "";
        if (targetId) {
          onDropTarget(top, targetId);
          const label = getLabel?.(top) ?? getKey(top);
          announce(`Dropped ${label} onto ${targetId}`);
          return;
        }
      }
      const absX = Math.abs(dx);
      const absY = Math.abs(dy);
      if (absX >= swipeThreshold && absX >= absY) {
        cycleTop(dx > 0 ? "right" : "left");
      } else if (allowVerticalSwipe && absY >= swipeThreshold && absY > absX) {
        cycleTop(dy > 0 ? "down" : "up");
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        resetDrag();
        announce("Drag canceled");
      }
    };
    document.addEventListener("pointermove", onPointerMove);
    document.addEventListener("pointerup", onPointerUp);
    document.addEventListener("pointercancel", resetDrag);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("pointercancel", resetDrag);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [
    allowVerticalSwipe,
    announce,
    clearDropHighlight,
    cycleTop,
    dragging,
    findDropTarget,
    getKey,
    getLabel,
    items,
    onDropTarget,
    resetDrag,
    swipeThreshold
  ]);
  const handlePointerDown = useCallback2((e) => {
    if (e.button !== 0 || items.length === 0)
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
    if (items.length === 0)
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
    } else if (e.key === " " || e.key === "Enter") {
      if (onCycle) {
        e.preventDefault();
        cycleTop();
      }
    }
  }, [allowVerticalSwipe, cycleTop, items.length, onCycle]);
  if (items.length === 0) {
    return /* @__PURE__ */ jsx13("div", {
      role: "region",
      "aria-label": ariaLabel,
      "data-slot": "card-stack",
      className: cn("relative flex min-h-44 items-center justify-center", className),
      children: empty ?? null
    });
  }
  const visible = items.slice(0, Math.max(1, maxVisible));
  const dragProgress = Math.min(1, Math.hypot(offset.x, offset.y) / Math.max(1, swipeThreshold));
  return /* @__PURE__ */ jsxs5("div", {
    role: "region",
    "aria-label": ariaLabel,
    "data-slot": "card-stack",
    "data-dragging": dragging ? "" : undefined,
    className: cn("relative min-h-52 w-full select-none", className),
    children: [
      /* @__PURE__ */ jsx13("div", {
        role: "status",
        "aria-live": "polite",
        className: "sr-only",
        children: announcement
      }),
      [...visible].reverse().map((item, reversedIdx) => {
        const depth = visible.length - 1 - reversedIdx;
        const isTop = depth === 0;
        const key = getKey(item);
        const baseScale = 1 - depth * 0.04;
        const baseY = -depth * 8;
        const scale = isTop ? dragging ? 1.01 : 1 : baseScale + dragProgress * 0.04;
        const translateY = isTop ? offset.y : baseY + dragProgress * 8;
        const translateX = isTop ? offset.x : 0;
        const rotate = isTop && dragging ? Math.max(-8, Math.min(8, offset.x * 0.04)) : 0;
        return /* @__PURE__ */ jsx13("div", {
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
            transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale}) rotate(${rotate}deg)`,
            opacity: isTop ? 1 : Math.max(0.55, 1 - depth * 0.16),
            touchAction: isTop ? "none" : undefined,
            WebkitUserSelect: isTop ? "none" : undefined,
            userSelect: isTop ? "none" : undefined
          },
          className: cn("absolute inset-0 rounded-2xl border border-transparent bg-surface p-4 text-ink shadow-card outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus", isTop && "cursor-grab bg-surface-raised shadow-card-hover active:cursor-grabbing", isTop && dragging && "shadow-overlay", !dragging && "transition-[transform,opacity,box-shadow] duration-260 ease-(--poetic-ease) motion-reduce:transition-none", cardClassName),
          children: renderItem(item, {
            index: depth,
            isTop,
            isDragging: isTop && dragging,
            dragX: isTop ? offset.x : 0,
            dragY: isTop ? offset.y : 0
          })
        }, key);
      })
    ]
  });
}
// src/components/checkbox.tsx
import {
  Checkbox as SdkCheckbox,
  CheckboxGroup as SdkCheckboxGroup,
  CheckboxIndicator as SdkCheckboxIndicator,
  createCheckboxController,
  createCheckboxGroupController
} from "@ui-sdk/react/checkbox";
import { jsx as jsx14, jsxs as jsxs6 } from "react/jsx-runtime";
"use client";
function Checkbox({ className, children, ...props }) {
  return /* @__PURE__ */ jsx14(SdkCheckbox, {
    className: cn("group inline-flex h-[18px] w-[18px] shrink-0 cursor-pointer items-center justify-center rounded-[5px] border border-transparent bg-well text-primary-fg shadow-well transition-[background-color,box-shadow,scale] duration-180 ease-(--poetic-ease) will-change-[scale] select-none hover:bg-well-focus enabled:active:scale-[0.94] enabled:active:duration-75 motion-reduce:active:scale-100 data-checked:bg-primary data-checked:shadow-checkbox-checked data-checked:hover:bg-primary-hover data-indeterminate:bg-primary data-indeterminate:shadow-checkbox-checked data-indeterminate:hover:bg-primary-hover data-disabled:cursor-not-allowed data-disabled:opacity-50", className),
    ...props,
    children: children ?? /* @__PURE__ */ jsx14(CheckboxIndicator, {})
  });
}
function CheckboxIndicator({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsx14(SdkCheckboxIndicator, {
    className: cn("inline-flex items-center justify-center text-current", className),
    ...props,
    children: (state) => children ?? (state.indeterminate ? /* @__PURE__ */ jsx14("svg", {
      viewBox: "0 0 12 12",
      fill: "none",
      className: "h-3 w-3",
      "aria-hidden": "true",
      children: /* @__PURE__ */ jsx14("path", {
        d: "M2.5 6h7",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round"
      })
    }) : /* @__PURE__ */ jsx14("svg", {
      viewBox: "0 0 12 12",
      fill: "none",
      className: "h-3 w-3",
      "aria-hidden": "true",
      children: /* @__PURE__ */ jsx14("path", {
        d: "M2.5 6.3 4.9 8.7 9.5 3.5",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      })
    }))
  });
}
function CheckboxGroup({ className, ...props }) {
  return /* @__PURE__ */ jsx14(SdkCheckboxGroup, {
    className: cn("flex flex-col gap-2", className),
    ...props
  });
}
function CheckboxRow({
  label,
  description,
  trailing,
  rowClassName,
  disabled,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs6("label", {
    "data-disabled": disabled ? "" : undefined,
    className: cn("flex cursor-pointer items-start gap-2.5 rounded-lg px-2 py-1.5 text-[13px] transition-colors duration-150 select-none hover:bg-well/55 data-disabled:cursor-not-allowed data-disabled:opacity-50", rowClassName),
    children: [
      /* @__PURE__ */ jsx14(Checkbox, {
        ...disabled !== undefined ? { disabled } : {},
        className: cn("mt-[2px]", className),
        ...props
      }),
      /* @__PURE__ */ jsxs6("span", {
        className: "flex min-w-0 flex-1 flex-col gap-0.5",
        children: [
          /* @__PURE__ */ jsx14("span", {
            className: "font-medium leading-snug tracking-[-0.01em] text-ink",
            children: label
          }),
          description && /* @__PURE__ */ jsx14("span", {
            className: "text-xs leading-relaxed text-ink-muted",
            children: description
          })
        ]
      }),
      trailing && /* @__PURE__ */ jsx14("span", {
        className: "shrink-0 self-center",
        children: trailing
      })
    ]
  });
}
// src/components/collapsible.tsx
import {
  Collapsible as SdkCollapsible,
  CollapsiblePanel as SdkCollapsiblePanel,
  CollapsibleTrigger as SdkCollapsibleTrigger,
  createCollapsibleController
} from "@ui-sdk/react/collapsible";
import { jsx as jsx15, jsxs as jsxs7 } from "react/jsx-runtime";
"use client";
function Collapsible({ className, ...props }) {
  return /* @__PURE__ */ jsx15(SdkCollapsible, {
    className: cn('rounded-xl border border-transparent bg-surface shadow-card transition-[scale] duration-200 ease-(--poetic-ease) will-change-[scale] has-[[data-slot="collapsible-trigger"]:enabled:active]:scale-(--poetic-press-scale) has-[[data-slot="collapsible-trigger"]:enabled:active]:duration-75 motion-reduce:has-[[data-slot="collapsible-trigger"]:active]:scale-100', className),
    ...props
  });
}
function CollapsibleTrigger({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs7(SdkCollapsibleTrigger, {
    className: cn("group flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left text-[13px] font-medium tracking-[-0.01em] text-ink transition-colors duration-150 hover:text-ink-muted", className),
    ...props,
    children: [
      /* @__PURE__ */ jsx15("span", {
        className: "min-w-0 flex-1",
        children
      }),
      /* @__PURE__ */ jsx15("svg", {
        viewBox: "0 0 16 16",
        fill: "none",
        className: "h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform duration-200 group-data-open:rotate-180",
        "aria-hidden": "true",
        children: /* @__PURE__ */ jsx15("path", {
          d: "M4.5 6.5L8 10l3.5-3.5",
          stroke: "currentColor",
          strokeWidth: "1.5",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        })
      })
    ]
  });
}
function CollapsiblePanel({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsx15(SdkCollapsiblePanel, {
    ...props,
    children: /* @__PURE__ */ jsx15("div", {
      className: cn("px-4 pb-3.5 text-[13px] leading-relaxed text-ink-muted", className),
      children
    })
  });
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
import { jsx as jsx16 } from "react/jsx-runtime";
"use client";
function DialogBackdrop({ className, ...props }) {
  return /* @__PURE__ */ jsx16(SdkDialogBackdrop, {
    className: cn("fixed inset-0 bg-backdrop backdrop-blur-[2px]", className),
    ...props
  });
}
function DialogContent({ className, ...props }) {
  return /* @__PURE__ */ jsx16(SdkDialogContent, {
    className: cn("fixed top-1/2 left-1/2 max-h-[85vh] w-[min(92vw,32rem)] -translate-x-1/2 -translate-y-1/2 overscroll-contain overflow-y-auto rounded-2xl border-0 bg-overlay p-5 text-ink shadow-overlay", className),
    ...props
  });
}
function DialogTitle({ className, ...props }) {
  return /* @__PURE__ */ jsx16(SdkDialogTitle, {
    className: cn("text-[15px] font-semibold tracking-[-0.015em] text-ink", className),
    ...props
  });
}
function DialogDescription({ className, ...props }) {
  return /* @__PURE__ */ jsx16(SdkDialogDescription, {
    className: cn("mt-1.5 text-[13px] leading-relaxed text-ink-muted", className),
    ...props
  });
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
import { jsx as jsx17, jsxs as jsxs8 } from "react/jsx-runtime";
"use client";
function Field({ className, ...props }) {
  return /* @__PURE__ */ jsx17(SdkField, {
    className: cn("flex flex-col gap-1.5 data-disabled:opacity-60", className),
    ...props
  });
}
function FieldLabel({ className, ...props }) {
  return /* @__PURE__ */ jsx17(SdkFieldLabel, {
    className: cn("text-xs font-medium tracking-[-0.01em] text-ink select-none data-disabled:cursor-not-allowed", className),
    ...props
  });
}
function FieldDescription({ className, ...props }) {
  return /* @__PURE__ */ jsx17(SdkFieldDescription, {
    className: cn("text-xs leading-relaxed text-ink-muted", className),
    ...props
  });
}
function FieldError({ className, ...props }) {
  return /* @__PURE__ */ jsx17(SdkFieldError, {
    className: cn("text-xs font-medium leading-snug text-danger-ink", className),
    ...props
  });
}
function FieldSet({ className, ...props }) {
  return /* @__PURE__ */ jsx17(SdkFieldSet, {
    className: cn("flex flex-col gap-3 border-0 p-0", className),
    ...props
  });
}
function FieldLegend({ className, ...props }) {
  return /* @__PURE__ */ jsx17(SdkFieldLegend, {
    className: cn("text-sm font-medium tracking-[-0.01em] text-ink", className),
    ...props
  });
}
function FieldGroup({ className, ...props }) {
  return /* @__PURE__ */ jsx17(SdkFieldGroup, {
    className: cn("flex flex-col gap-3", className),
    ...props
  });
}
function Label({ className, ...props }) {
  return /* @__PURE__ */ jsx17(SdkLabel, {
    className: cn("text-xs font-medium tracking-[-0.01em] text-ink select-none", className),
    ...props
  });
}
function FormRow({
  label,
  description,
  error,
  htmlFor,
  control,
  align = "center",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs8("div", {
    className: cn("flex justify-between gap-4 py-2", align === "center" ? "items-center" : "items-start", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs8("div", {
        className: "flex min-w-0 flex-1 flex-col gap-0.5",
        children: [
          htmlFor ? /* @__PURE__ */ jsx17(Label, {
            htmlFor,
            className: "text-[13px] font-medium text-ink",
            children: label
          }) : /* @__PURE__ */ jsx17("span", {
            className: "text-[13px] font-medium tracking-[-0.01em] text-ink",
            children: label
          }),
          description && /* @__PURE__ */ jsx17("p", {
            className: "text-xs leading-relaxed text-ink-muted",
            children: description
          }),
          error && /* @__PURE__ */ jsx17("p", {
            role: "alert",
            className: "text-xs font-medium leading-snug text-danger-ink",
            children: error
          })
        ]
      }),
      /* @__PURE__ */ jsx17("div", {
        className: "flex shrink-0 items-center gap-2",
        children: control
      })
    ]
  });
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
import { jsx as jsx18, jsxs as jsxs9, Fragment as Fragment5 } from "react/jsx-runtime";
"use client";
function FileInput({ className, ...props }) {
  return /* @__PURE__ */ jsx18(SdkFileInput, {
    className: cn("flex flex-col gap-2.5", className),
    ...props
  });
}
function FileDropzone({ className, ...props }) {
  return /* @__PURE__ */ jsx18(SdkFileInputDropzone, {
    className: cn("flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border-strong bg-surface-subtle px-5 py-7 text-center text-[13px] text-ink-muted transition-[background-color,border-color,box-shadow] duration-150 data-drag-over:border-ink data-drag-over:bg-well data-drag-reject:border-danger-ink data-drag-reject:bg-danger-soft data-drag-reject:text-danger-ink data-disabled:cursor-not-allowed data-disabled:opacity-50", className),
    ...props
  });
}
function FileUploadTrigger({ className, ...props }) {
  return /* @__PURE__ */ jsx18(SdkFileInputTrigger, {
    className: cn("inline-flex min-h-8 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-transparent bg-surface-raised px-3 text-[13px] font-medium tracking-[-0.01em] text-ink shadow-control transition-[box-shadow,background-color,scale] duration-200 ease-(--poetic-ease) select-none hover:shadow-control-hover enabled:active:scale-(--poetic-press-scale) enabled:active:duration-75 motion-reduce:active:scale-100 data-disabled:cursor-not-allowed data-disabled:opacity-50", className),
    ...props
  });
}
function FileUploadList({ className, ...props }) {
  return /* @__PURE__ */ jsx18(SdkFileInputList, {
    className: cn("flex flex-col gap-1.5", className),
    ...props
  });
}
function FileUploadItem({ className, ...props }) {
  return /* @__PURE__ */ jsx18(SdkFileInputItem, {
    className: cn("flex items-center justify-between gap-2.5 rounded-lg border border-transparent bg-surface px-3 py-2 text-[13px] text-ink shadow-control", className),
    ...props
  });
}
function FileUploadItemRemove({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsx18(SdkFileInputItemRemove, {
    className: cn("inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-ink-muted transition-colors duration-150 hover:bg-well hover:text-ink", className),
    ...props,
    children: children ?? /* @__PURE__ */ jsx18(Icon, {
      name: "close",
      size: 14
    })
  });
}
function FileUpload({
  prompt = "Drag and drop files here",
  hint,
  browseLabel = "Browse files",
  listLabel = "Selected files",
  showList = true,
  dropzoneClassName,
  ...props
}) {
  return /* @__PURE__ */ jsxs9(FileInput, {
    ...props,
    children: [
      /* @__PURE__ */ jsxs9(FileDropzone, {
        className: dropzoneClassName,
        children: [
          /* @__PURE__ */ jsx18(Icon, {
            name: "upload",
            size: 20,
            className: "text-ink-subtle"
          }),
          /* @__PURE__ */ jsx18("p", {
            className: "font-medium text-ink",
            children: prompt
          }),
          hint && /* @__PURE__ */ jsx18("p", {
            className: "text-xs text-ink-subtle",
            children: hint
          }),
          /* @__PURE__ */ jsx18(FileUploadTrigger, {
            className: "mt-1",
            children: browseLabel
          })
        ]
      }),
      showList && /* @__PURE__ */ jsx18(FileUploadList, {
        "aria-label": listLabel,
        children: /* @__PURE__ */ jsx18(FileUploadItem, {
          children: ({ file }) => /* @__PURE__ */ jsxs9(Fragment5, {
            children: [
              /* @__PURE__ */ jsx18("span", {
                className: "min-w-0 flex-1 truncate font-medium",
                children: file.name
              }),
              /* @__PURE__ */ jsx18("span", {
                className: "poetic-data shrink-0 text-xs text-ink-muted",
                children: formatFileSize(file.size)
              }),
              /* @__PURE__ */ jsx18(FileUploadItemRemove, {})
            ]
          })
        })
      })
    ]
  });
}
// src/components/floating-preview.tsx
import { useEffect as useEffect2, useLayoutEffect as useLayoutEffect2, useRef as useRef4, useState as useState3 } from "react";
import { createPortal } from "react-dom";
import { jsx as jsx19 } from "react/jsx-runtime";
"use client";
var STIFFNESS = 420;
var DAMPING = 32;
var TILT_PER_VELOCITY = 0.012;
var MAX_TILT = 6;
function stepSpring(s, target, dt, stiffness = STIFFNESS, damping = DAMPING) {
  const velocity = s.velocity + (stiffness * (target - s.value) - damping * s.velocity) * dt;
  return { value: s.value + velocity * dt, velocity };
}
function placeFloating(anchor, size, viewport, side = "top", offset = 10, padding = 8) {
  const above = anchor.y - offset - size.height;
  const below = anchor.y + anchor.height + offset;
  const fitsAbove = above >= padding;
  const fitsBelow = below + size.height <= viewport.height - padding;
  const placed = side === "top" ? fitsAbove || !fitsBelow ? "top" : "bottom" : fitsBelow || !fitsAbove ? "bottom" : "top";
  const maxX = Math.max(padding, viewport.width - padding - size.width);
  const x = Math.min(Math.max(anchor.x - size.width / 2, padding), maxX);
  return { x, y: placed === "top" ? above : below, side: placed };
}
var reducedMotion = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
function FloatingPreview({
  anchor,
  side = "top",
  offset = 10,
  padding = 8,
  className,
  style,
  children,
  ...props
}) {
  const open = anchor !== null;
  const [mounted, setMounted] = useState3(open);
  const ref = useRef4(null);
  const anchorRef = useRef4(anchor);
  const lastChildren = useRef4(children);
  const kick = useRef4(() => {});
  if (open) {
    anchorRef.current = anchor;
    lastChildren.current = children;
  }
  const openRef = useRef4(open);
  openRef.current = open;
  if (open && !mounted)
    setMounted(true);
  useLayoutEffect2(() => {
    if (!mounted)
      return;
    const el = ref.current;
    if (!el)
      return;
    let x = null;
    let y = { value: 0, velocity: 0 };
    let tilt = { value: 0, velocity: 0 };
    let presence = { value: 0, velocity: 0 };
    let lastAnchor = null;
    let frame = 0;
    let last = 0;
    const tick = (now) => {
      const dt = Math.min((now - (last || now)) / 1000 || 1 / 60, 1 / 30);
      last = now;
      const reduce = reducedMotion();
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
      const lean = reduce ? 0 : Math.max(-MAX_TILT, Math.min(MAX_TILT, -x.velocity * TILT_PER_VELOCITY));
      tilt = stepSpring(tilt, lean, dt, 600, 40);
      presence = reduce ? { value: visible ? 1 : 0, velocity: 0 } : stepSpring(presence, visible ? 1 : 0, dt, 500, 38);
      const scale = 0.94 + 0.06 * Math.min(presence.value, 1.02);
      el.dataset.side = target.side;
      el.style.opacity = String(Math.max(0, Math.min(1, presence.value)));
      el.style.transformOrigin = target.side === "top" ? "50% 100%" : "50% 0%";
      el.style.transform = `translate3d(${x.value}px, ${y.value}px, 0) rotate(${tilt.value}deg) scale(${scale})`;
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
  useEffect2(() => kick.current());
  if (!mounted || typeof document === "undefined")
    return null;
  return createPortal(/* @__PURE__ */ jsx19("div", {
    ref,
    popover: "manual",
    ...props,
    "data-state": open ? "open" : "closed",
    className: cn(className),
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
  }), document.body);
}
// src/components/icon-button.tsx
import { jsx as jsx20 } from "react/jsx-runtime";
"use client";
var ICON_SIZE_CLASSES = {
  xs: "h-6 w-6 min-h-0 rounded-md p-0",
  sm: "h-8 w-8 min-h-0 rounded-md p-0",
  md: "h-9 w-9 min-h-0 rounded-lg p-0"
};
function IconButton({
  variant = "ghost",
  size = "sm",
  shape = "square",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx20(Button, {
    variant,
    size,
    className: cn(ICON_SIZE_CLASSES[size], shape === "round" && "rounded-full", className),
    ...props
  });
}
// src/components/input.tsx
import {
  createInputController,
  Input as SdkInput,
  InputClear as SdkInputClear,
  InputGroup as SdkInputGroup
} from "@ui-sdk/react/input";

// src/components/kbd.tsx
import { jsx as jsx21 } from "react/jsx-runtime";
var TONE_CLASSES2 = {
  default: "bg-surface-raised text-ink-muted shadow-control",
  inverted: "bg-[color-mix(in_srgb,currentColor_18%,transparent)] text-inherit shadow-none"
};
function Kbd({ tone = "default", className, ...props }) {
  return /* @__PURE__ */ jsx21("kbd", {
    className: cn("inline-flex min-h-4.5 min-w-4.5 items-center justify-center rounded-[5px] border border-transparent px-1.5 py-0.5 font-mono text-[10px] font-medium leading-none", TONE_CLASSES2[tone], className),
    ...props
  });
}

// src/components/input.tsx
import { jsx as jsx22, jsxs as jsxs10 } from "react/jsx-runtime";
"use client";
function Input({ className, ...props }) {
  return /* @__PURE__ */ jsx22(SdkInput, {
    className: cn("w-full rounded-lg border border-border bg-well px-3.5 py-2 text-[13px] text-ink placeholder:text-ink-subtle transition-[background-color,border-color] duration-150 focus:border-border-strong focus:bg-well-focus focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus data-disabled:cursor-not-allowed data-disabled:opacity-50", className),
    ...props
  });
}
function InputGroup({ className, ...props }) {
  return /* @__PURE__ */ jsx22(SdkInputGroup, {
    className: cn("relative flex w-full items-center rounded-lg border border-border bg-well transition-[background-color,border-color] duration-150 focus-within:border-border-strong focus-within:bg-well-focus has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-focus data-disabled:opacity-50", className),
    ...props
  });
}
function InputClear({ className, children, ...props }) {
  return /* @__PURE__ */ jsx22(SdkInputClear, {
    className: cn("inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-ink-muted transition-colors duration-150 hover:bg-surface-raised hover:text-ink", className),
    ...props,
    children: children ?? /* @__PURE__ */ jsx22(Icon, {
      name: "close",
      size: 14
    })
  });
}
function SearchInput({
  shortcut,
  clearLabel = "Clear search",
  groupClassName,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs10(InputGroup, {
    className: cn("px-3", groupClassName),
    children: [
      /* @__PURE__ */ jsx22(SdkInput, {
        type: "search",
        className: cn("w-full bg-transparent py-2 text-[13px] text-ink placeholder:text-ink-subtle focus:outline-none [&::-webkit-search-cancel-button]:hidden", className),
        ...props
      }),
      /* @__PURE__ */ jsxs10("div", {
        className: "flex shrink-0 items-center gap-1.5 pl-2",
        children: [
          /* @__PURE__ */ jsx22(InputClear, {
            "aria-label": clearLabel
          }),
          shortcut && /* @__PURE__ */ jsx22(Kbd, {
            className: "pointer-events-none",
            children: shortcut
          })
        ]
      })
    ]
  });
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
import { useEffect as useEffect3, useRef as useRef5, useState as useState4 } from "react";
import { jsx as jsx23 } from "react/jsx-runtime";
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
  const pillRef = useRef5(null);
  const [pill, setPill] = useState4(HIDDEN_PILL);
  useEffect3(() => {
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
  return /* @__PURE__ */ jsx23("div", {
    ref: pillRef,
    "aria-hidden": "true",
    "data-highlight-pill": "",
    "data-visible": pill.visible ? "" : undefined,
    "data-instant": pill.instant ? "" : undefined,
    "data-tone": pill.danger ? "danger" : undefined,
    className: cn("poetic-highlight-pill pointer-events-none absolute inset-x-1 top-0 z-[-1] rounded-md", pill.danger ? "bg-danger-soft" : "bg-well", className),
    style: {
      transform: `translateY(${pill.top}px)`,
      height: `${pill.height}px`,
      opacity: pill.visible ? 1 : 0
    }
  });
}

// src/components/menu.tsx
import { jsx as jsx24, jsxs as jsxs11, Fragment as Fragment6 } from "react/jsx-runtime";
"use client";
var RadioGroupScopeContext = createContext(null);
function encodeScopedValue(scope, value) {
  return `${scope}::${value}`;
}
function decodeScopedValue(scope, value) {
  const prefix = `${scope}::`;
  return value.startsWith(prefix) ? value.slice(prefix.length) : value;
}
function MenuRadioGroup({
  value,
  defaultValue,
  onValueChange,
  children,
  ...props
}) {
  const scope = useId();
  return /* @__PURE__ */ jsx24(RadioGroupScopeContext.Provider, {
    value: scope,
    children: /* @__PURE__ */ jsx24(SdkMenuRadioGroup, {
      ...props,
      ...value !== undefined ? { value: value === null ? null : encodeScopedValue(scope, value) } : {},
      ...defaultValue !== undefined ? { defaultValue: defaultValue === null ? null : encodeScopedValue(scope, defaultValue) } : {},
      ...onValueChange !== undefined ? {
        onValueChange: (next, details) => onValueChange(decodeScopedValue(scope, next), details)
      } : {},
      children
    })
  });
}
var ITEM_BASE = "group relative flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[13px] font-normal tracking-[-0.01em] text-ink outline-none transition-colors duration-100 select-none data-highlighted:text-ink data-disabled:cursor-not-allowed data-disabled:opacity-40";
var MENU_CONTENT_CLASS = "isolate z-50 max-h-(--available-height) min-w-44 overscroll-contain overflow-y-auto rounded-xl border border-transparent bg-overlay p-1 text-ink shadow-overlay outline-none";
function withHighlightPill(children) {
  if (typeof children === "function") {
    return (state) => /* @__PURE__ */ jsxs11(Fragment6, {
      children: [
        /* @__PURE__ */ jsx24(HighlightPill, {
          className: "rounded-lg"
        }),
        children(state)
      ]
    });
  }
  return /* @__PURE__ */ jsxs11(Fragment6, {
    children: [
      /* @__PURE__ */ jsx24(HighlightPill, {
        className: "rounded-lg"
      }),
      children
    ]
  });
}
function MenuContent({
  sideOffset = 6,
  collisionPadding = 12,
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsx24(SdkMenuContent, {
    sideOffset,
    collisionPadding,
    className: cn(MENU_CONTENT_CLASS, className),
    ...props,
    children: withHighlightPill(children)
  });
}
function MenuSubContent({
  sideOffset = 4,
  collisionPadding = 12,
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsx24(SdkMenuSubContent, {
    sideOffset,
    collisionPadding,
    className: cn(MENU_CONTENT_CLASS, className),
    ...props,
    children: withHighlightPill(children)
  });
}
function MenuItem({
  tone = "default",
  destructive,
  shortcut,
  className,
  children,
  ...props
}) {
  const isDanger = destructive ?? tone === "danger";
  const formattedShortcut = shortcut ? formatShortcut(shortcut) : undefined;
  return /* @__PURE__ */ jsx24(SdkMenuItem, {
    destructive: isDanger,
    "aria-keyshortcuts": shortcut ? ariaKeyshortcuts(shortcut) : undefined,
    className: cn(ITEM_BASE, isDanger && "text-danger-ink data-highlighted:text-danger-ink", className),
    ...props,
    children: typeof children === "function" ? (state) => /* @__PURE__ */ jsxs11(Fragment6, {
      children: [
        children(state),
        formattedShortcut ? /* @__PURE__ */ jsx24(MenuShortcut, {
          children: formattedShortcut
        }) : null
      ]
    }) : /* @__PURE__ */ jsxs11(Fragment6, {
      children: [
        children,
        formattedShortcut ? /* @__PURE__ */ jsx24(MenuShortcut, {
          children: formattedShortcut
        }) : null
      ]
    })
  });
}
function MenuCheckboxItem({ className, children, ...props }) {
  return /* @__PURE__ */ jsxs11(SdkMenuCheckboxItem, {
    className: cn(ITEM_BASE, "justify-between", className),
    ...props,
    children: [
      /* @__PURE__ */ jsx24("span", {
        className: "flex min-w-0 flex-1 items-center gap-2 truncate",
        children
      }),
      /* @__PURE__ */ jsx24(SdkMenuItemIndicator, {
        className: "ml-auto inline-flex shrink-0 items-center text-ink",
        children: /* @__PURE__ */ jsx24(Icon, {
          name: "checkmark",
          size: 14
        })
      })
    ]
  });
}
function MenuRadioItem({ value, className, children, ...props }) {
  const scope = useContext(RadioGroupScopeContext);
  return /* @__PURE__ */ jsxs11(SdkMenuRadioItem, {
    value: scope === null ? value : encodeScopedValue(scope, value),
    className: cn(ITEM_BASE, "justify-between data-checked:font-medium", className),
    ...props,
    children: [
      /* @__PURE__ */ jsx24("span", {
        className: "flex min-w-0 flex-1 items-center gap-2 truncate",
        children
      }),
      /* @__PURE__ */ jsx24(SdkMenuItemIndicator, {
        className: "ml-auto inline-flex shrink-0 items-center text-accent",
        children: /* @__PURE__ */ jsx24("span", {
          className: "block h-1.5 w-1.5 rounded-full bg-current",
          "aria-hidden": "true"
        })
      })
    ]
  });
}
function MenuSubTrigger({ className, children, ...props }) {
  return /* @__PURE__ */ jsxs11(SdkMenuSubTrigger, {
    className: cn(ITEM_BASE, "justify-between data-open:bg-well", className),
    ...props,
    children: [
      /* @__PURE__ */ jsx24("span", {
        className: "flex min-w-0 flex-1 items-center gap-2 truncate",
        children
      }),
      /* @__PURE__ */ jsx24("svg", {
        viewBox: "0 0 16 16",
        fill: "none",
        className: "ml-auto h-3.5 w-3.5 shrink-0 text-ink-muted",
        "aria-hidden": "true",
        children: /* @__PURE__ */ jsx24("path", {
          d: "M6.5 4.5 10 8l-3.5 3.5",
          stroke: "currentColor",
          strokeWidth: "1.5",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        })
      })
    ]
  });
}
function MenuGroupLabel({ className, ...props }) {
  return /* @__PURE__ */ jsx24(SdkMenuGroupLabel, {
    className: cn("px-2.5 pt-2 pb-1 text-[11px] font-medium text-ink-subtle select-none", className),
    ...props
  });
}
function MenuSeparator({ className, ...props }) {
  return /* @__PURE__ */ jsx24(SdkMenuSeparator, {
    className: cn("my-1 h-px bg-border", className),
    ...props
  });
}
function MenuShortcut({ className, ...props }) {
  return /* @__PURE__ */ jsx24(SdkMenuShortcut, {
    render: /* @__PURE__ */ jsx24(Kbd, {}),
    className: cn("ml-auto", className),
    ...props
  });
}
function MenuItemIcon({ className, ...props }) {
  return /* @__PURE__ */ jsx24(SdkMenuItemIcon, {
    className: cn("inline-flex h-4 w-4 shrink-0 items-center justify-center text-ink-muted group-data-highlighted:text-ink group-data-destructive:text-danger-ink", className),
    ...props
  });
}
function MenuItemIndicator({ className, ...props }) {
  return /* @__PURE__ */ jsx24(SdkMenuItemIndicator, {
    className: cn("ml-auto inline-flex shrink-0 items-center text-ink", className),
    ...props
  });
}
// src/components/progress.tsx
import {
  Progress as SdkProgress,
  ProgressIndicator as SdkProgressIndicator,
  ProgressLabel as SdkProgressLabel,
  ProgressTrack as SdkProgressTrack,
  ProgressValue as SdkProgressValue
} from "@ui-sdk/react/progress";
import { jsx as jsx25, jsxs as jsxs12 } from "react/jsx-runtime";
"use client";
var TRACK_SIZE = {
  xs: "h-1",
  sm: "h-1.5",
  md: "h-2.5"
};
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
function Progress({ className, ...props }) {
  return /* @__PURE__ */ jsx25(SdkProgress, {
    className: cn("flex w-full flex-col gap-1.5", className),
    ...props
  });
}
function ProgressLabel({ className, ...props }) {
  return /* @__PURE__ */ jsx25(SdkProgressLabel, {
    className: cn("text-xs font-medium tracking-[-0.01em] text-ink", className),
    ...props
  });
}
function ProgressValue({ className, ...props }) {
  return /* @__PURE__ */ jsx25(SdkProgressValue, {
    className: cn("poetic-data text-xs text-ink-muted", className),
    ...props
  });
}
function ProgressTrack({ size = "sm", className, ...props }) {
  return /* @__PURE__ */ jsx25(SdkProgressTrack, {
    className: cn("relative w-full overflow-hidden rounded-full bg-well", TRACK_SIZE[size], className),
    ...props
  });
}
function ProgressIndicator({
  tone = "primary",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx25(SdkProgressIndicator, {
    className: cn("h-full rounded-full transition-[width] duration-300 ease-(--poetic-ease) motion-reduce:transition-none", INDICATOR_TONE[tone], className),
    ...props
  });
}
function ProgressBar({
  label,
  showValue = false,
  size = "sm",
  tone = "primary",
  ...props
}) {
  return /* @__PURE__ */ jsxs12(Progress, {
    ...props,
    children: [
      (label || showValue) && /* @__PURE__ */ jsxs12("div", {
        className: "flex items-center justify-between gap-2",
        children: [
          label ? /* @__PURE__ */ jsx25(ProgressLabel, {
            children: label
          }) : /* @__PURE__ */ jsx25("span", {}),
          showValue && /* @__PURE__ */ jsx25(ProgressValue, {})
        ]
      }),
      /* @__PURE__ */ jsx25(ProgressTrack, {
        size,
        children: /* @__PURE__ */ jsx25(ProgressIndicator, {
          tone
        })
      })
    ]
  });
}
function StackedProgressBar({
  segments,
  total,
  size = "sm",
  className,
  ...props
}) {
  const sum = total ?? segments.reduce((acc, s) => acc + Math.max(0, s.value), 0);
  const denom = sum > 0 ? sum : 1;
  return /* @__PURE__ */ jsx25("div", {
    role: "img",
    className: cn("flex w-full gap-0.5 overflow-hidden rounded-full bg-well", TRACK_SIZE[size], className),
    ...props,
    children: segments.map((seg, i) => {
      const pct = Math.max(0, Math.min(100, Math.max(0, seg.value) / denom * 100));
      if (pct <= 0)
        return null;
      return /* @__PURE__ */ jsx25("span", {
        title: seg.label ? `${seg.label}: ${seg.value}` : undefined,
        className: cn("h-full first:rounded-l-full last:rounded-r-full transition-[width] duration-300 ease-(--poetic-ease) motion-reduce:transition-none", !seg.color && INDICATOR_TONE[seg.tone ?? "primary"]),
        style: {
          width: `${pct}%`,
          backgroundColor: seg.color
        }
      }, seg.label ?? i);
    })
  });
}
function ProgressRing({
  value = 0,
  max = 100,
  size = 28,
  strokeWidth = 3,
  tone = "primary",
  color,
  empty = false,
  children,
  className,
  ...props
}) {
  const safeMax = max > 0 ? max : 100;
  const clamped = value == null ? 0 : Math.max(0, Math.min(safeMax, value));
  const ratio = clamped / safeMax;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - ratio);
  return /* @__PURE__ */ jsxs12("div", {
    role: "progressbar",
    "aria-valuemin": 0,
    "aria-valuemax": safeMax,
    "aria-valuenow": value == null ? undefined : clamped,
    className: cn("relative inline-flex shrink-0 items-center justify-center", className),
    style: { width: size, height: size },
    ...props,
    children: [
      /* @__PURE__ */ jsxs12("svg", {
        width: size,
        height: size,
        viewBox: `0 0 ${size} ${size}`,
        className: "-rotate-90",
        "aria-hidden": "true",
        children: [
          /* @__PURE__ */ jsx25("circle", {
            cx: size / 2,
            cy: size / 2,
            r: radius,
            fill: "none",
            strokeWidth,
            strokeDasharray: empty ? "2.5 2.5" : undefined,
            className: "stroke-well-focus"
          }),
          !empty && ratio > 0 && /* @__PURE__ */ jsx25("circle", {
            cx: size / 2,
            cy: size / 2,
            r: radius,
            fill: "none",
            strokeWidth,
            strokeLinecap: "round",
            strokeDasharray: circumference,
            strokeDashoffset: dashOffset,
            style: color ? { stroke: color } : undefined,
            className: cn("transition-[stroke-dashoffset] duration-300 ease-(--poetic-ease) motion-reduce:transition-none", !color && RING_STROKE_TONE[tone])
          })
        ]
      }),
      children && /* @__PURE__ */ jsx25("span", {
        className: "absolute inset-0 flex items-center justify-center",
        children
      })
    ]
  });
}
// src/components/resizable.tsx
import {
  createResizableController,
  Resizable as SdkResizable,
  ResizableHandle as SdkResizableHandle,
  ResizablePanel as SdkResizablePanel
} from "@ui-sdk/react/resizable";
import { jsx as jsx26, jsxs as jsxs13 } from "react/jsx-runtime";
"use client";
function SplitPane({ className, ...props }) {
  return /* @__PURE__ */ jsx26(SdkResizable, {
    className: cn("flex h-full w-full min-h-0 min-w-0 data-[orientation=vertical]:flex-col", className),
    ...props
  });
}
function SplitPanePanel({ className, ...props }) {
  return /* @__PURE__ */ jsx26(SdkResizablePanel, {
    className: cn("min-h-0 min-w-0 overflow-hidden data-collapsed:pointer-events-none", className),
    ...props
  });
}
function SplitPaneHandle({ className, children, ...props }) {
  return /* @__PURE__ */ jsx26(SdkResizableHandle, {
    className: cn("group relative flex shrink-0 items-center justify-center bg-transparent outline-none select-none data-[orientation=horizontal]:w-px data-[orientation=horizontal]:cursor-col-resize data-[orientation=vertical]:h-px data-[orientation=vertical]:cursor-row-resize", className),
    ...props,
    children: children ?? /* @__PURE__ */ jsx26("span", {
      "aria-hidden": "true",
      className: "pointer-events-none block bg-border transition-[background-color,width,height] duration-150 group-hover:bg-border-strong group-focus-visible:bg-focus group-data-dragging:bg-ink group-data-[orientation=horizontal]:h-full group-data-[orientation=horizontal]:w-px group-hover:group-data-[orientation=horizontal]:w-[2px] group-data-dragging:group-data-[orientation=horizontal]:w-[2px] group-data-[orientation=vertical]:h-px group-data-[orientation=vertical]:w-full group-hover:group-data-[orientation=vertical]:h-[2px] group-data-dragging:group-data-[orientation=vertical]:h-[2px]"
    })
  });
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
  return /* @__PURE__ */ jsxs13(SplitPane, {
    orientation: "horizontal",
    className,
    ...props,
    children: [
      /* @__PURE__ */ jsx26(SplitPanePanel, {
        defaultSize,
        minSize,
        maxSize,
        collapsible,
        collapsedSize,
        className: cn("bg-surface-subtle", sidebarClassName),
        children: sidebar
      }),
      /* @__PURE__ */ jsx26(SplitPaneHandle, {
        "aria-label": handleLabel
      }),
      /* @__PURE__ */ jsx26(SplitPanePanel, {
        className: cn("flex-1 bg-canvas", mainClassName),
        children
      })
    ]
  });
}
// src/components/segmented-control.tsx
import {
  createSegmentedControlController,
  SegmentedControl as SdkSegmentedControl,
  SegmentedControlIndicator as SdkSegmentedControlIndicator,
  SegmentedControlItem as SdkSegmentedControlItem
} from "@ui-sdk/react/segmented-control";
import { jsx as jsx27, jsxs as jsxs14 } from "react/jsx-runtime";
"use client";
function SegmentedControl({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs14(SdkSegmentedControl, {
    className: cn("inline-flex items-center rounded-lg border border-border bg-well p-0.5 text-xs data-disabled:opacity-50", className),
    ...props,
    children: [
      /* @__PURE__ */ jsx27(SegmentedControlIndicator, {}),
      children
    ]
  });
}
function SegmentedControlIndicator({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx27(SdkSegmentedControlIndicator, {
    className: cn("rounded-[6px] border border-transparent bg-surface-raised shadow-control", className),
    ...props
  });
}
function SegmentedControlItem({
  size = "sm",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx27(SdkSegmentedControlItem, {
    className: cn("relative inline-flex cursor-pointer items-center justify-center rounded-[6px] px-2.5 font-medium tracking-[-0.01em] text-ink-muted transition-colors duration-150 select-none hover:text-ink data-checked:text-ink data-disabled:cursor-not-allowed data-disabled:opacity-40", size === "sm" ? "min-h-7 text-xs" : "min-h-8 text-[13px]", className),
    ...props
  });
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
import { jsx as jsx28, jsxs as jsxs15, Fragment as Fragment7 } from "react/jsx-runtime";
"use client";
function SelectLabel({ className, ...props }) {
  return /* @__PURE__ */ jsx28(SdkSelectLabel, {
    className: cn("text-xs font-medium text-ink-muted", className),
    ...props
  });
}
function SelectTrigger({ className, children, ...props }) {
  return /* @__PURE__ */ jsxs15(SdkSelectTrigger, {
    className: cn("group inline-flex min-h-8 cursor-pointer items-center justify-between gap-2 rounded-md border border-transparent bg-surface-raised px-3 text-[13px] font-medium tracking-[-0.01em] text-ink shadow-control transition-[box-shadow,background-color,scale] duration-200 ease-(--poetic-ease) will-change-[scale] hover:shadow-control-hover enabled:active:scale-(--poetic-press-scale) enabled:active:duration-75 motion-reduce:active:scale-100 data-disabled:cursor-not-allowed data-disabled:opacity-45", className),
    ...props,
    children: [
      /* @__PURE__ */ jsx28("span", {
        className: "truncate",
        children
      }),
      /* @__PURE__ */ jsx28("svg", {
        viewBox: "0 0 16 16",
        fill: "none",
        className: "h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform duration-150 group-data-open:rotate-180",
        "aria-hidden": "true",
        children: /* @__PURE__ */ jsx28("path", {
          d: "M4.5 6.5L8 10l3.5-3.5",
          stroke: "currentColor",
          strokeWidth: "1.5",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        })
      })
    ]
  });
}
function SelectContent({ className, children, ...props }) {
  return /* @__PURE__ */ jsx28(SdkSelectContent, {
    className: cn("isolate z-50 max-h-72 min-w-(--anchor-width) overscroll-contain overflow-y-auto rounded-lg border border-transparent bg-overlay p-1 text-[13px] text-ink shadow-overlay", className),
    ...props,
    children: typeof children === "function" ? (state) => /* @__PURE__ */ jsxs15(Fragment7, {
      children: [
        /* @__PURE__ */ jsx28(HighlightPill, {
          className: "rounded-md"
        }),
        children(state)
      ]
    }) : /* @__PURE__ */ jsxs15(Fragment7, {
      children: [
        /* @__PURE__ */ jsx28(HighlightPill, {
          className: "rounded-md"
        }),
        children
      ]
    })
  });
}
function SelectItem({ className, children, ...props }) {
  return /* @__PURE__ */ jsxs15(SdkSelectItem, {
    className: cn("group flex cursor-pointer items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-ink-muted outline-none transition-colors duration-100 select-none data-highlighted:text-ink data-selected:font-medium data-selected:text-ink data-disabled:cursor-not-allowed data-disabled:opacity-40", className),
    ...props,
    children: [
      /* @__PURE__ */ jsx28("span", {
        className: "truncate",
        children
      }),
      /* @__PURE__ */ jsx28("span", {
        "aria-hidden": "true",
        "data-highlight-indicator": "",
        className: "block h-1.5 w-1.5 shrink-0 rounded-full bg-ink-subtle opacity-0 transition-opacity duration-100 group-data-highlighted:opacity-100 group-data-selected:hidden"
      }),
      /* @__PURE__ */ jsx28(SdkSelectItemIndicator, {
        className: "shrink-0 text-accent",
        children: /* @__PURE__ */ jsx28("span", {
          className: "block h-1.5 w-1.5 rounded-full bg-current",
          "aria-hidden": "true"
        })
      })
    ]
  });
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
import { useCallback as useCallback3, useRef as useRef6, useState as useState5 } from "react";
import { jsx as jsx29, jsxs as jsxs16 } from "react/jsx-runtime";
"use client";
function Tabs({ className, ...props }) {
  return /* @__PURE__ */ jsx29(SdkTabs, {
    className: cn("flex flex-col data-[orientation=vertical]:flex-row data-[orientation=vertical]:items-start data-[orientation=vertical]:gap-6", className),
    ...props
  });
}
function isTabDisabled(tab) {
  return tab.hasAttribute("data-disabled") || tab.getAttribute("aria-disabled") === "true" || tab.matches(":disabled");
}
function TabsList({
  className,
  children,
  ref: forwardedRef,
  onPointerOver,
  onPointerLeave,
  onFocus,
  onBlur,
  ...props
}) {
  const listRef = useRef6(null);
  const [hoverRect, setHoverRect] = useState5({
    top: 0,
    height: 0,
    visible: false,
    instant: true
  });
  const setRef = useCallback3((node) => {
    listRef.current = node;
    if (typeof forwardedRef === "function") {
      forwardedRef(node);
    } else if (forwardedRef) {
      forwardedRef.current = node;
    }
  }, [forwardedRef]);
  const hideHover = useCallback3(() => {
    setHoverRect((prev) => prev.visible ? { ...prev, visible: false } : prev);
  }, []);
  const moveHoverTo = useCallback3((target) => {
    const list = listRef.current;
    if (!list || list.getAttribute("data-orientation") !== "vertical")
      return;
    const tab = target instanceof HTMLElement ? target.closest('[role="tab"]') : null;
    if (!tab || !list.contains(tab))
      return;
    if (isTabDisabled(tab)) {
      hideHover();
      return;
    }
    let top;
    let height;
    if (tab.offsetHeight > 0) {
      top = 0;
      let node = tab;
      while (node && node !== list) {
        top += node.offsetTop;
        node = node.offsetParent;
      }
      if (node === list) {
        height = tab.offsetHeight;
      } else {
        const listBox = list.getBoundingClientRect();
        const tabBox = tab.getBoundingClientRect();
        top = tabBox.top - listBox.top - list.clientTop + list.scrollTop;
        height = tabBox.height;
      }
    } else {
      const listBox = list.getBoundingClientRect();
      const tabBox = tab.getBoundingClientRect();
      top = tabBox.top - listBox.top - list.clientTop + list.scrollTop;
      height = tabBox.height;
    }
    setHoverRect((prev) => prev.visible && prev.top === top && prev.height === height ? prev : { top, height, visible: true, instant: !prev.visible });
  }, [hideHover]);
  return /* @__PURE__ */ jsxs16(SdkTabsList, {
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
      if (!e.currentTarget.contains(e.relatedTarget)) {
        hideHover();
      }
      onBlur?.(e);
    },
    className: cn("inline-flex flex-wrap items-center gap-1 rounded-lg border border-border bg-well p-0.5 data-[orientation=vertical]:flex data-[orientation=vertical]:flex-col data-[orientation=vertical]:flex-nowrap data-[orientation=vertical]:items-stretch data-[orientation=vertical]:gap-0.5 data-[orientation=vertical]:rounded-none data-[orientation=vertical]:border-transparent data-[orientation=vertical]:bg-transparent data-[orientation=vertical]:p-0", className),
    ...props,
    children: [
      /* @__PURE__ */ jsx29("div", {
        "aria-hidden": "true",
        "data-tabs-hover-pill": "",
        "data-visible": hoverRect.visible ? "" : undefined,
        "data-instant": hoverRect.instant ? "" : undefined,
        className: "poetic-tabs-hover-pill pointer-events-none absolute inset-x-0 top-0 z-[-2] rounded-lg bg-well/55",
        style: {
          transform: `translateY(${hoverRect.top}px)`,
          height: `${hoverRect.height}px`,
          opacity: hoverRect.visible ? 1 : 0
        }
      }),
      children,
      /* @__PURE__ */ jsx29(TabsIndicator, {})
    ]
  });
}
function TabsIndicator({ className, ...props }) {
  return /* @__PURE__ */ jsx29(SdkTabsIndicator, {
    className: cn("rounded-[6px] border border-transparent bg-surface-raised shadow-control data-[orientation=vertical]:rounded-lg data-[orientation=vertical]:bg-well data-[orientation=vertical]:shadow-none", className),
    ...props
  });
}
function TabsTab({ className, ...props }) {
  return /* @__PURE__ */ jsx29(SdkTabsTab, {
    className: cn("inline-flex min-h-8 cursor-pointer items-center gap-2 rounded-[6px] px-3 text-[13px] font-medium tracking-[-0.01em] text-ink-muted transition-colors duration-150 select-none hover:text-ink data-selected:text-ink data-[orientation=vertical]:w-full data-[orientation=vertical]:justify-start data-[orientation=vertical]:rounded-lg data-[orientation=vertical]:px-2.5 data-disabled:cursor-not-allowed data-disabled:opacity-45", className),
    ...props
  });
}
function TabsPanel({ className, ...props }) {
  return /* @__PURE__ */ jsx29(SdkTabsPanel, {
    className: cn("outline-none", className),
    ...props
  });
}

// src/components/settings-sidebar.tsx
import { jsx as jsx30, jsxs as jsxs17 } from "react/jsx-runtime";
"use client";
function SettingsSidebar({ className, ...props }) {
  return /* @__PURE__ */ jsx30(Tabs, {
    orientation: "vertical",
    className: cn("w-full", className),
    ...props
  });
}
function SettingsSidebarNav({
  "aria-label": ariaLabel,
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsx30("div", {
    className: cn("w-52 shrink-0", className),
    ...props,
    children: /* @__PURE__ */ jsx30(TabsList, {
      "aria-label": ariaLabel,
      className: "w-full",
      children
    })
  });
}
function SettingsSidebarGroup({
  label,
  divided = false,
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs17("div", {
    className: cn("flex flex-col gap-0.5", className),
    ...props,
    children: [
      divided && /* @__PURE__ */ jsx30(Separator, {
        className: "my-2"
      }),
      label && /* @__PURE__ */ jsx30("div", {
        className: "px-2.5 pt-1.5 pb-1 text-[11px] font-medium text-ink-subtle select-none",
        children: label
      }),
      children
    ]
  });
}
function SettingsSidebarItem({
  icon,
  trailing,
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs17(TabsTab, {
    className: cn("justify-between", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs17("span", {
        className: "flex min-w-0 items-center gap-2 truncate",
        children: [
          icon && /* @__PURE__ */ jsx30("span", {
            "aria-hidden": "true",
            className: "inline-flex h-4 w-4 shrink-0 items-center justify-center text-ink-subtle group-data-selected:text-ink",
            children: icon
          }),
          /* @__PURE__ */ jsx30("span", {
            className: "truncate",
            children
          })
        ]
      }),
      trailing && /* @__PURE__ */ jsx30("span", {
        className: "ml-auto shrink-0",
        children: trailing
      })
    ]
  });
}
// src/components/sortable-tree.tsx
import {
  useCallback as useCallback4,
  useEffect as useEffect4,
  useLayoutEffect as useLayoutEffect3,
  useRef as useRef7,
  useState as useState6
} from "react";
import { createPortal as createPortal2 } from "react-dom";
import { jsx as jsx31, jsxs as jsxs18 } from "react/jsx-runtime";
"use client";
function getSubtreeRange(items, startIndex) {
  const rootDepth = items[startIndex]?.depth ?? 0;
  let end = startIndex + 1;
  while (end < items.length && (items[end]?.depth ?? 0) > rootDepth) {
    end += 1;
  }
  return [startIndex, end];
}
function reorderTreeItems(items, sourceId, targetId, position, maxDepth = 4) {
  if (sourceId === targetId)
    return [...items];
  const srcIdx = items.findIndex((it) => it.id === sourceId);
  const tgtIdx = items.findIndex((it) => it.id === targetId);
  if (srcIdx === -1 || tgtIdx === -1)
    return [...items];
  const [subStart, subEnd] = getSubtreeRange(items, srcIdx);
  if (tgtIdx >= subStart && tgtIdx < subEnd)
    return [...items];
  const subtree = items.slice(subStart, subEnd);
  const rest = [...items.slice(0, subStart), ...items.slice(subEnd)];
  const newTargetIdx = rest.findIndex((it) => it.id === targetId);
  if (newTargetIdx === -1)
    return [...items];
  const targetItem = rest[newTargetIdx];
  const targetDepth = targetItem.depth ?? 0;
  const baseDepth = subtree[0]?.depth ?? 0;
  let insertIndex = newTargetIdx;
  let nextBaseDepth = targetDepth;
  if (position === "inside") {
    const [, targetSubEnd] = getSubtreeRange(rest, newTargetIdx);
    insertIndex = targetSubEnd;
    nextBaseDepth = Math.min(maxDepth, targetDepth + 1);
  } else if (position === "after") {
    const [, targetSubEnd] = getSubtreeRange(rest, newTargetIdx);
    insertIndex = targetSubEnd;
    nextBaseDepth = targetDepth;
  }
  const depthDelta = nextBaseDepth - baseDepth;
  const maxSubtreeDepth = subtree.reduce((m, it) => Math.max(m, it.depth ?? 0), baseDepth);
  const clampedDelta = maxSubtreeDepth + depthDelta > maxDepth ? maxDepth - maxSubtreeDepth : depthDelta;
  const movedSubtree = subtree.map((it) => ({
    ...it,
    depth: Math.max(0, (it.depth ?? 0) + clampedDelta)
  }));
  rest.splice(insertIndex, 0, ...movedSubtree);
  return rest;
}
function moveTreeSubtreeAt(items, sourceId, insertIndex, targetDepth, maxDepth = 4) {
  const srcIdx = items.findIndex((it) => it.id === sourceId);
  if (srcIdx === -1)
    return [...items];
  const [subStart, subEnd] = getSubtreeRange(items, srcIdx);
  const subtree = items.slice(subStart, subEnd);
  const rest = [...items.slice(0, subStart), ...items.slice(subEnd)];
  const clampedInsert = Math.max(0, Math.min(rest.length, insertIndex));
  const baseDepth = subtree[0]?.depth ?? 0;
  const maxSubtreeDepth = subtree.reduce((m, it) => Math.max(m, it.depth ?? 0), baseDepth);
  const clampedTarget = Math.max(0, Math.min(maxDepth - (maxSubtreeDepth - baseDepth), targetDepth));
  const delta = clampedTarget - baseDepth;
  const movedSubtree = subtree.map((it) => ({
    ...it,
    depth: Math.max(0, (it.depth ?? 0) + delta)
  }));
  rest.splice(clampedInsert, 0, ...movedSubtree);
  return rest;
}
function prefersReducedMotion() {
  return typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function SortableTree({
  items,
  onMove,
  onExternalDrop,
  allowNesting = true,
  maxDepth = 4,
  indentPx = 16,
  "aria-label": ariaLabel = "Reorderable list",
  className,
  itemClassName,
  renderItem
}) {
  const listRef = useRef7(null);
  const itemRefs = useRef7(new Map);
  const overlayRef = useRef7(null);
  const dragRef = useRef7(null);
  const prevRectsRef = useRef7(null);
  const settlingIdRef = useRef7(null);
  const dropTargetRef = useRef7(null);
  const indicatorMountedRef = useRef7(false);
  const [draggingId, setDraggingId] = useState6(null);
  const [draggingSubtreeIds, setDraggingSubtreeIds] = useState6(null);
  const [overlay, setOverlay] = useState6(null);
  const [dropTarget, setDropTarget] = useState6(null);
  const [grabbedId, setGrabbedId] = useState6(null);
  const [grabbedSnapshot, setGrabbedSnapshot] = useState6(null);
  const [announcement, setAnnouncement] = useState6("");
  const announce = useCallback4((msg) => {
    setAnnouncement("");
    queueMicrotask(() => setAnnouncement(msg));
  }, []);
  const snapshotRects = useCallback4(() => {
    const rects = new Map;
    for (const [id, el] of itemRefs.current) {
      rects.set(id, el.getBoundingClientRect());
    }
    prevRectsRef.current = rects;
  }, []);
  const computeDropProjection = useCallback4((clientX, clientY, sourceId, originX, initialDepth) => {
    const listEl = listRef.current;
    if (!listEl)
      return null;
    const srcIdx = items.findIndex((it) => it.id === sourceId);
    if (srcIdx === -1)
      return null;
    const [subStart, subEnd] = getSubtreeRange(items, srcIdx);
    const subtree = items.slice(subStart, subEnd);
    const rest = [...items.slice(0, subStart), ...items.slice(subEnd)];
    if (rest.length === 0)
      return null;
    const listRect = listEl.getBoundingClientRect();
    const entries = [];
    for (const item of rest) {
      const el = itemRefs.current.get(item.id);
      if (!el)
        continue;
      entries.push({ item, rect: el.getBoundingClientRect() });
    }
    if (entries.length === 0)
      return null;
    const dx = clientX - originX;
    const desiredDepth = allowNesting ? initialDepth + Math.round(dx / Math.max(1, indentPx)) : 0;
    let insertIndex = entries.length;
    for (let i = 0;i < entries.length; i++) {
      const { item, rect } = entries[i];
      const itemDepth = item.depth ?? 0;
      const splitRatio = allowNesting && desiredDepth > itemDepth ? 0.25 : 0.5;
      if (clientY < rect.top + rect.height * splitRatio) {
        insertIndex = i;
        break;
      }
    }
    const prevEntry = insertIndex > 0 ? entries[insertIndex - 1] : null;
    const nextEntry = insertIndex < entries.length ? entries[insertIndex] : null;
    const baseDepth = subtree[0]?.depth ?? 0;
    const maxSubtreeDepth = subtree.reduce((m, it) => Math.max(m, it.depth ?? 0), baseDepth);
    const subtreeSpan = maxSubtreeDepth - baseDepth;
    const ceiling = Math.max(0, maxDepth - subtreeSpan);
    const maxAllowedDepth = allowNesting && prevEntry ? Math.min(ceiling, (prevEntry.item.depth ?? 0) + 1) : 0;
    const minAllowedDepth = nextEntry ? Math.min(nextEntry.item.depth ?? 0, maxAllowedDepth) : 0;
    const projectedDepth = Math.max(minAllowedDepth, Math.min(maxAllowedDepth, desiredDepth));
    let indicatorY;
    if (!prevEntry) {
      indicatorY = nextEntry.rect.top - listRect.top - 1;
    } else if (!nextEntry) {
      indicatorY = prevEntry.rect.bottom - listRect.top + 1;
    } else {
      const gap = nextEntry.rect.top - prevEntry.rect.bottom;
      indicatorY = gap <= 12 ? (prevEntry.rect.bottom + nextEntry.rect.top) / 2 - listRect.top : prevEntry.rect.bottom - listRect.top + 1;
    }
    let targetId;
    let position;
    if (prevEntry && projectedDepth > (prevEntry.item.depth ?? 0)) {
      targetId = prevEntry.item.id;
      position = "inside";
    } else if (prevEntry) {
      let sibling = prevEntry.item;
      for (let i = insertIndex - 1;i >= 0; i--) {
        const candidate = entries[i].item;
        if ((candidate.depth ?? 0) <= projectedDepth) {
          sibling = candidate;
          break;
        }
      }
      targetId = sibling.id;
      position = "after";
    } else {
      targetId = nextEntry.item.id;
      position = "before";
    }
    return {
      insertIndex,
      projectedDepth,
      indicatorY,
      targetId,
      position
    };
  }, [allowNesting, indentPx, items, maxDepth]);
  const finishDrag = useCallback4((canceled) => {
    const drag = dragRef.current;
    if (!drag)
      return;
    const projection = canceled ? null : dropTargetRef.current;
    dragRef.current = null;
    dropTargetRef.current = null;
    indicatorMountedRef.current = false;
    document.documentElement.removeAttribute("data-poetic-dragging");
    const src = items.find((it) => it.id === drag.id);
    const shouldAnimateSettle = !prefersReducedMotion() && typeof HTMLElement !== "undefined" && typeof HTMLElement.prototype.animate === "function";
    if (projection && src) {
      const nextItems = moveTreeSubtreeAt(items, drag.id, projection.insertIndex, projection.projectedDepth, maxDepth);
      const changed = nextItems.length !== items.length || nextItems.some((it, i) => it.id !== items[i]?.id || (it.depth ?? 0) !== (items[i]?.depth ?? 0));
      if (changed) {
        snapshotRects();
        if (shouldAnimateSettle) {
          settlingIdRef.current = drag.id;
        }
        onMove({
          sourceId: drag.id,
          targetId: projection.targetId,
          position: projection.position,
          nextItems
        });
        const tgt = items.find((it) => it.id === projection.targetId);
        if (tgt) {
          announce(`Moved ${src.label} ${projection.position} ${tgt.label}`);
        }
      }
    }
    setDraggingId(null);
    setDraggingSubtreeIds(null);
    setDropTarget(null);
    if (src && shouldAnimateSettle) {
      settlingIdRef.current = drag.id;
      setOverlay({
        item: src,
        originRect: drag.originRect,
        x: drag.dx,
        y: drag.dy,
        tilt: drag.tilt,
        phase: "settling"
      });
    } else {
      settlingIdRef.current = null;
      setOverlay(null);
    }
  }, [announce, items, maxDepth, onMove, snapshotRects]);
  useLayoutEffect3(() => {
    const prevRects = prevRectsRef.current;
    if (!prevRects)
      return;
    prevRectsRef.current = null;
    if (prefersReducedMotion())
      return;
    for (const item of items) {
      if (item.id === settlingIdRef.current)
        continue;
      const prev = prevRects.get(item.id);
      const el = itemRefs.current.get(item.id);
      if (!prev || !el || typeof el.animate !== "function")
        continue;
      const next = el.getBoundingClientRect();
      const dx = prev.left - next.left;
      const dy = prev.top - next.top;
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5)
        continue;
      el.animate([
        { transform: `translate3d(${dx}px, ${dy}px, 0)` },
        { transform: "translate3d(0, 0, 0)" }
      ], {
        duration: 220,
        easing: "cubic-bezier(0.23, 1, 0.32, 1)"
      });
    }
  }, [items]);
  useLayoutEffect3(() => {
    if (!overlay || overlay.phase !== "settling")
      return;
    const overlayEl = overlayRef.current;
    const landedEl = itemRefs.current.get(overlay.item.id);
    const landedItem = items.find((it) => it.id === overlay.item.id);
    if (!overlayEl || !landedEl || !landedItem || typeof overlayEl.animate !== "function") {
      settlingIdRef.current = null;
      setOverlay(null);
      return;
    }
    const landedDepth = landedItem.depth ?? 0;
    const landedRect = landedEl.getBoundingClientRect();
    const targetLeft = landedRect.left + landedDepth * indentPx;
    const targetTop = landedRect.top;
    const targetWidth = Math.max(40, landedRect.width - landedDepth * indentPx);
    const endX = targetLeft - overlay.originRect.left;
    const endY = targetTop - overlay.originRect.top;
    let done = false;
    const cleanup = () => {
      if (done)
        return;
      done = true;
      settlingIdRef.current = null;
      setOverlay(null);
    };
    const anim = overlayEl.animate([
      {
        transform: `translate3d(${overlay.x}px, ${overlay.y}px, 0) scale(1.02) rotate(${overlay.tilt}deg)`,
        width: `${overlay.originRect.width}px`
      },
      {
        transform: `translate3d(${endX}px, ${endY}px, 0) scale(1) rotate(0deg)`,
        width: `${targetWidth}px`
      }
    ], {
      duration: 200,
      easing: "cubic-bezier(0.23, 1, 0.32, 1)",
      fill: "forwards"
    });
    anim.onfinish = cleanup;
    anim.oncancel = cleanup;
    const timer = window.setTimeout(cleanup, 260);
    return () => {
      window.clearTimeout(timer);
      anim.cancel();
    };
  }, [indentPx, items, overlay]);
  useEffect4(() => {
    if (!draggingId)
      return;
    const reduced = prefersReducedMotion();
    let rafId = 0;
    const applyTransform = (now) => {
      const drag = dragRef.current;
      const el = overlayRef.current;
      if (!drag || !el)
        return;
      const liftT = reduced ? 1 : Math.min(1, (now - drag.startTime) / 130);
      const easedLift = 1 - (1 - liftT) ** 3;
      const scale = reduced ? 1 : 1 + 0.02 * easedLift;
      if (!reduced) {
        const targetTilt = Math.max(-1.8, Math.min(1.8, drag.vx * 0.14));
        drag.tilt += (targetTilt - drag.tilt) * 0.22;
        drag.vx *= 0.8;
        if (Math.abs(drag.tilt) < 0.02)
          drag.tilt = 0;
      } else {
        drag.tilt = 0;
      }
      el.style.transform = `translate3d(${drag.dx}px, ${drag.dy}px, 0) scale(${scale}) rotate(${drag.tilt}deg)`;
    };
    const tick = (now) => {
      if (!dragRef.current)
        return;
      applyTransform(now);
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    const onPointerMove = (e) => {
      const drag = dragRef.current;
      if (!drag || drag.pointerId !== e.pointerId)
        return;
      drag.dx = e.clientX - drag.originX;
      drag.dy = e.clientY - drag.originY;
      drag.vx = e.clientX - drag.lastX;
      drag.lastX = e.clientX;
      applyTransform(performance.now());
      const next = computeDropProjection(e.clientX, e.clientY, drag.id, drag.originX, drag.initialDepth);
      const prev = dropTargetRef.current;
      const same = prev === next || prev !== null && next !== null && prev.insertIndex === next.insertIndex && prev.projectedDepth === next.projectedDepth && Math.abs(prev.indicatorY - next.indicatorY) < 0.5 && prev.targetId === next.targetId && prev.position === next.position;
      if (!same) {
        dropTargetRef.current = next;
        setDropTarget(next);
      }
    };
    const onPointerUp = (e) => {
      const drag = dragRef.current;
      if (!drag || drag.pointerId !== e.pointerId)
        return;
      drag.dx = e.clientX - drag.originX;
      drag.dy = e.clientY - drag.originY;
      dropTargetRef.current = computeDropProjection(e.clientX, e.clientY, drag.id, drag.originX, drag.initialDepth);
      finishDrag(false);
    };
    const onPointerCancel = () => {
      finishDrag(true);
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        finishDrag(true);
        announce("Reordering canceled");
      }
    };
    document.addEventListener("pointermove", onPointerMove);
    document.addEventListener("pointerup", onPointerUp);
    document.addEventListener("pointercancel", onPointerCancel);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("pointercancel", onPointerCancel);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [announce, computeDropProjection, draggingId, finishDrag]);
  const startPointerDrag = useCallback4((e, item) => {
    if (item.disabled || e.button !== 0)
      return;
    e.preventDefault();
    const idx = items.findIndex((it) => it.id === item.id);
    if (idx === -1)
      return;
    const [subStart, subEnd] = getSubtreeRange(items, idx);
    const subtreeIds = new Set(items.slice(subStart, subEnd).map((it) => it.id));
    const depth = item.depth ?? 0;
    const itemEl = itemRefs.current.get(item.id);
    const rect = itemEl?.getBoundingClientRect();
    const originRect = rect ? {
      left: rect.left + depth * indentPx,
      top: rect.top,
      width: Math.max(40, rect.width - depth * indentPx),
      height: rect.height
    } : { left: e.clientX, top: e.clientY, width: 200, height: 32 };
    settlingIdRef.current = null;
    indicatorMountedRef.current = false;
    dropTargetRef.current = null;
    dragRef.current = {
      id: item.id,
      pointerId: e.pointerId,
      originX: e.clientX,
      originY: e.clientY,
      originRect,
      initialDepth: depth,
      subtreeIds,
      dx: 0,
      dy: 0,
      lastX: e.clientX,
      vx: 0,
      tilt: 0,
      startTime: performance.now()
    };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
    document.documentElement.setAttribute("data-poetic-dragging", "");
    setDraggingId(item.id);
    setDraggingSubtreeIds(subtreeIds);
    setDropTarget(null);
    setOverlay({
      item,
      originRect,
      x: 0,
      y: 0,
      tilt: 0,
      phase: "dragging"
    });
  }, [indentPx, items]);
  const handleKeyDown = useCallback4((e, item) => {
    if (item.disabled)
      return;
    const idx = items.findIndex((it) => it.id === item.id);
    if (idx === -1)
      return;
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      if (grabbedId === item.id) {
        setGrabbedId(null);
        setGrabbedSnapshot(null);
        announce(`Dropped ${item.label} at position ${idx + 1} of ${items.length}`);
      } else {
        setGrabbedId(item.id);
        setGrabbedSnapshot(items);
        announce(`Picked up ${item.label}. Use arrow keys to move, Space to drop, Escape to cancel.`);
      }
      return;
    }
    if (grabbedId !== item.id)
      return;
    if (e.key === "Escape") {
      e.preventDefault();
      if (grabbedSnapshot) {
        snapshotRects();
        onMove({
          sourceId: item.id,
          targetId: item.id,
          position: "before",
          nextItems: [...grabbedSnapshot]
        });
      }
      setGrabbedId(null);
      setGrabbedSnapshot(null);
      announce(`Canceled moving ${item.label}`);
      return;
    }
    if (e.key === "ArrowUp" && idx > 0) {
      e.preventDefault();
      const prev = items[idx - 1];
      snapshotRects();
      const nextItems = reorderTreeItems(items, item.id, prev.id, "before", maxDepth);
      onMove({ sourceId: item.id, targetId: prev.id, position: "before", nextItems });
      announce(`Moved ${item.label} before ${prev.label}`);
    } else if (e.key === "ArrowDown" && idx < items.length - 1) {
      e.preventDefault();
      const [, subEnd] = getSubtreeRange(items, idx);
      if (subEnd < items.length) {
        const next = items[subEnd];
        snapshotRects();
        const nextItems = reorderTreeItems(items, item.id, next.id, "after", maxDepth);
        onMove({ sourceId: item.id, targetId: next.id, position: "after", nextItems });
        announce(`Moved ${item.label} after ${next.label}`);
      }
    } else if (allowNesting && e.key === "ArrowRight" && idx > 0) {
      e.preventDefault();
      const prev = items[idx - 1];
      snapshotRects();
      const nextItems = reorderTreeItems(items, item.id, prev.id, "inside", maxDepth);
      onMove({ sourceId: item.id, targetId: prev.id, position: "inside", nextItems });
      announce(`Nested ${item.label} inside ${prev.label}`);
    } else if (allowNesting && e.key === "ArrowLeft" && (item.depth ?? 0) > 0) {
      e.preventDefault();
      const [subStart, subEnd] = getSubtreeRange(items, idx);
      snapshotRects();
      const nextItems = items.map((it, i) => i >= subStart && i < subEnd ? { ...it, depth: Math.max(0, (it.depth ?? 0) - 1) } : it);
      onMove({ sourceId: item.id, targetId: item.id, position: "after", nextItems });
      announce(`Outdented ${item.label}`);
    }
  }, [allowNesting, announce, grabbedId, grabbedSnapshot, items, maxDepth, onMove, snapshotRects]);
  useEffect4(() => {
    if (dropTarget) {
      indicatorMountedRef.current = true;
    }
  }, [dropTarget]);
  const shouldAnimateIndicator = indicatorMountedRef.current;
  const activeDrag = dragRef.current;
  const overlayX = overlay?.phase === "dragging" && activeDrag ? activeDrag.dx : overlay?.x ?? 0;
  const overlayY = overlay?.phase === "dragging" && activeDrag ? activeDrag.dy : overlay?.y ?? 0;
  const overlayTilt = overlay?.phase === "dragging" && activeDrag ? activeDrag.tilt : overlay?.tilt ?? 0;
  return /* @__PURE__ */ jsxs18("div", {
    ref: listRef,
    role: "list",
    "aria-label": ariaLabel,
    "data-slot": "sortable-tree",
    className: cn("relative flex flex-col gap-0.5", className),
    children: [
      /* @__PURE__ */ jsx31("div", {
        role: "status",
        "aria-live": "polite",
        className: "sr-only",
        children: announcement
      }),
      dropTarget && /* @__PURE__ */ jsxs18("div", {
        "aria-hidden": "true",
        "data-slot": "sortable-tree-indicator",
        "data-depth": dropTarget.projectedDepth,
        style: {
          transform: `translate3d(0, ${dropTarget.indicatorY}px, 0)`,
          left: `${dropTarget.projectedDepth * indentPx + 4}px`,
          right: "4px"
        },
        className: cn("pointer-events-none absolute top-0 z-20 -mt-[1px] flex items-center", shouldAnimateIndicator && "transition-[transform,left,opacity] duration-150 ease-(--poetic-ease) motion-reduce:transition-none"),
        children: [
          /* @__PURE__ */ jsx31("span", {
            className: "-ml-[3px] h-[6px] w-[6px] shrink-0 rounded-full border-[1.5px] border-ink bg-canvas"
          }),
          /* @__PURE__ */ jsx31("span", {
            className: "h-[2px] flex-1 rounded-full bg-ink"
          })
        ]
      }),
      items.map((item) => {
        const isDragging = draggingId === item.id;
        const isInDraggedSubtree = draggingSubtreeIds?.has(item.id) ?? false;
        const isSettling = overlay?.phase === "settling" && overlay.item.id === item.id;
        const isGrabbed = grabbedId === item.id;
        const dropPosition = dropTarget?.targetId === item.id && dropTarget.position === "inside" ? "inside" : null;
        const depth = item.depth ?? 0;
        return /* @__PURE__ */ jsx31("div", {
          role: "listitem",
          ref: (node) => {
            if (node)
              itemRefs.current.set(item.id, node);
            else
              itemRefs.current.delete(item.id);
          },
          "data-poetic-drop-target": onExternalDrop ? item.id : undefined,
          "data-dragging": isDragging ? "" : undefined,
          "data-grabbed": isGrabbed ? "" : undefined,
          "data-drop-position": dropPosition ?? undefined,
          onDragOver: onExternalDrop ? (e) => {
            e.preventDefault();
            e.currentTarget.setAttribute("data-drop-active", "");
          } : undefined,
          onDragLeave: onExternalDrop ? (e) => {
            e.currentTarget.removeAttribute("data-drop-active");
          } : undefined,
          onDrop: onExternalDrop ? (e) => {
            e.preventDefault();
            e.currentTarget.removeAttribute("data-drop-active");
            const raw = e.dataTransfer?.getData("application/x-poetic-card");
            let payload = raw;
            if (raw) {
              try {
                payload = JSON.parse(raw);
              } catch {}
            }
            onExternalDrop(item.id, payload);
          } : undefined,
          style: {
            paddingLeft: depth > 0 ? `${depth * indentPx}px` : undefined,
            opacity: isSettling ? 0 : isInDraggedSubtree ? 0.3 : undefined
          },
          className: cn("relative rounded-lg transition-[padding-left,background-color,box-shadow,opacity] duration-150 ease-(--poetic-ease) motion-reduce:transition-none data-grabbed:bg-surface-raised data-grabbed:shadow-control data-drop-active:bg-accent-soft data-drop-active:ring-1 data-drop-active:ring-accent-edge data-[drop-position=inside]:bg-well/65", itemClassName),
          children: renderItem(item, {
            isDragging,
            isGrabbed,
            dropPosition,
            depth,
            handleProps: {
              role: "button",
              tabIndex: item.disabled ? -1 : 0,
              "aria-label": `Reorder ${item.label}`,
              "aria-pressed": isGrabbed,
              onPointerDown: (e) => startPointerDrag(e, item),
              onKeyDown: (e) => handleKeyDown(e, item),
              style: {
                touchAction: "none",
                WebkitUserSelect: "none",
                userSelect: "none"
              }
            }
          })
        }, item.id);
      }),
      overlay && typeof document !== "undefined" && createPortal2(/* @__PURE__ */ jsx31("div", {
        ref: overlayRef,
        "aria-hidden": "true",
        "data-slot": "sortable-tree-overlay",
        "data-dragging": "",
        style: {
          position: "fixed",
          left: `${overlay.originRect.left}px`,
          top: `${overlay.originRect.top}px`,
          width: `${overlay.originRect.width}px`,
          height: `${overlay.originRect.height}px`,
          transform: `translate3d(${overlayX}px, ${overlayY}px, 0) scale(${overlay.phase === "dragging" ? 1.02 : 1}) rotate(${overlayTilt}deg)`,
          willChange: "transform"
        },
        className: cn("pointer-events-none z-50 rounded-lg bg-surface-raised shadow-overlay ring-1 ring-border-strong/60", itemClassName),
        children: renderItem(overlay.item, {
          isDragging: true,
          isGrabbed: false,
          dropPosition: null,
          depth: 0,
          handleProps: {
            role: "button",
            tabIndex: -1,
            "aria-label": `Reorder ${overlay.item.label}`,
            "aria-pressed": false,
            onPointerDown: () => {},
            onKeyDown: () => {},
            style: {
              touchAction: "none",
              WebkitUserSelect: "none",
              userSelect: "none"
            }
          }
        })
      }), document.body)
    ]
  });
}
// src/components/switch.tsx
import {
  Switch as SdkSwitch,
  SwitchThumb as SdkSwitchThumb
} from "@ui-sdk/react/switch";
import { jsx as jsx32 } from "react/jsx-runtime";
"use client";
function Switch({ className, ...props }) {
  return /* @__PURE__ */ jsx32(SdkSwitch, {
    className: cn("group inline-flex h-6 w-10.5 shrink-0 cursor-pointer items-center rounded-[7.5px] border border-transparent bg-well p-0.5 shadow-well transition-[background-color,border-color,box-shadow] duration-300 ease-(--poetic-ease) select-none data-checked:bg-primary data-checked:shadow-well-checked data-disabled:cursor-not-allowed data-disabled:opacity-50", className),
    ...props,
    children: /* @__PURE__ */ jsx32(SwitchThumb, {})
  });
}
function SwitchThumb({ className, ...props }) {
  return /* @__PURE__ */ jsx32(SdkSwitchThumb, {
    className: cn("pointer-events-none block h-4.5 w-4.5 rounded-[4.5px] bg-surface shadow-thumb group-data-checked:translate-x-4.5 group-data-checked:bg-primary-fg group-data-checked:shadow-thumb-checked group-enabled:group-active:w-[21px] group-enabled:group-data-checked:group-active:translate-x-[15px] motion-reduce:group-active:w-4.5 motion-reduce:group-data-checked:group-active:translate-x-4.5", className),
    ...props
  });
}
// src/components/textarea.tsx
import { Textarea as SdkTextarea } from "@ui-sdk/react/textarea";
import { jsx as jsx33 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsx33(SdkTextarea, {
    spellCheck: spellCheck ?? (resolvedVariant === "code" ? false : undefined),
    className: cn("w-full rounded-lg border border-border bg-well px-3.5 py-2.5 text-[13px] leading-relaxed text-ink placeholder:text-ink-subtle transition-[background-color,border-color,box-shadow] duration-150 focus:border-border-strong focus:bg-well-focus focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus data-invalid:border-danger-ink data-disabled:cursor-not-allowed data-disabled:opacity-50", isMono && "font-mono text-[12.5px] leading-[1.55] tabular-nums", resolvedVariant === "code" && "bg-surface-subtle tracking-[-0.01em]", className),
    ...props
  });
}
// src/components/rich-editor/rich-editor.tsx
import { CodeHighlightNode, CodeNode } from "@lexical/code";
import { AutoLinkNode, LinkNode } from "@lexical/link";
import { ListItemNode, ListNode } from "@lexical/list";
import { CheckListPlugin } from "@lexical/react/LexicalCheckListPlugin";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { useLexicalComposerContext as useLexicalComposerContext3 } from "@lexical/react/LexicalComposerContext";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { LinkPlugin } from "@lexical/react/LexicalLinkPlugin";
import { ListPlugin } from "@lexical/react/LexicalListPlugin";
import { MarkdownShortcutPlugin } from "@lexical/react/LexicalMarkdownShortcutPlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { TabIndentationPlugin } from "@lexical/react/LexicalTabIndentationPlugin";
import { TablePlugin } from "@lexical/react/LexicalTablePlugin";
import { HeadingNode, QuoteNode } from "@lexical/rich-text";
import { INSERT_TABLE_COMMAND, TableCellNode as TableCellNode2, TableNode as TableNode2, TableRowNode as TableRowNode2 } from "@lexical/table";
import {
  $createParagraphNode as $createParagraphNode2,
  $createTextNode as $createTextNode2,
  $getRoot,
  $getSelection as $getSelection2,
  $isElementNode as $isElementNode2,
  $isRangeSelection as $isRangeSelection2,
  FORMAT_TEXT_COMMAND,
  SELECTION_CHANGE_COMMAND,
  COMMAND_PRIORITY_LOW
} from "lexical";
import {
  useCallback as useCallback6,
  useEffect as useEffect7,
  useImperativeHandle,
  useMemo as useMemo2,
  useRef as useRef9,
  useState as useState8
} from "react";

// src/components/rich-editor/highlights-plugin.tsx
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { useEffect as useEffect5 } from "react";
"use client";
var HIGHLIGHT_NAMES = {
  provenance: "poetic-hl-provenance",
  "cloze-hint": "poetic-hl-cloze-hint",
  "cloze-active": "poetic-hl-cloze-active",
  "entity-a": "poetic-hl-entity-a",
  "entity-b": "poetic-hl-entity-b",
  coach: "poetic-hl-coach",
  deck: "poetic-hl-deck",
  operator: "poetic-hl-operator"
};
var ALL_HIGHLIGHT_NAMES = Object.values(HIGHLIGHT_NAMES);
var activeInstanceHighlights = new Map;
function syncGlobalHighlights() {
  const css = globalThis.CSS;
  const HighlightCtor = globalThis.Highlight;
  if (!css?.highlights || !HighlightCtor)
    return;
  for (const name of ALL_HIGHLIGHT_NAMES) {
    const merged = [];
    for (const buckets of activeInstanceHighlights.values()) {
      const list = buckets.get(name);
      if (list?.length)
        merged.push(...list);
    }
    if (merged.length)
      css.highlights.set(name, new HighlightCtor(...merged));
    else
      css.highlights.delete(name);
  }
}
function collectTextSegments(root) {
  const segments = [];
  let offset = 0;
  let firstBlock = true;
  const walk = (el) => {
    if (el.nodeType === Node.TEXT_NODE) {
      const text = el.textContent ?? "";
      if (text.length > 0) {
        segments.push({ node: el, start: offset, end: offset + text.length });
        offset += text.length;
      }
      return;
    }
    if (el.nodeType !== Node.ELEMENT_NODE)
      return;
    const htmlEl = el;
    if (htmlEl.getAttribute("data-lexical-decorator") === "true") {
      const mathEl = htmlEl.querySelector("[data-poetic-math-len]");
      if (mathEl)
        offset += Number(mathEl.dataset.poeticMathLen ?? "0");
      return;
    }
    const tag = htmlEl.tagName;
    const isBlock = tag === "P" || tag === "DIV" || tag === "LI" || tag === "H1" || tag === "H2" || tag === "H3" || tag === "BLOCKQUOTE" || tag === "TR";
    if (isBlock && htmlEl !== root) {
      if (!firstBlock)
        offset += 1;
      firstBlock = false;
    }
    for (let i = 0;i < htmlEl.childNodes.length; i++) {
      walk(htmlEl.childNodes[i]);
    }
  };
  walk(root);
  return segments;
}
function buildRange(segments, start, end) {
  if (end <= start || !segments.length)
    return null;
  let startNode = null;
  let startOff = 0;
  let endNode = null;
  let endOff = 0;
  for (const seg of segments) {
    if (!startNode && start >= seg.start && start < seg.end) {
      startNode = seg.node;
      startOff = start - seg.start;
    }
    if (end > seg.start && end <= seg.end) {
      endNode = seg.node;
      endOff = end - seg.start;
      break;
    }
  }
  if (!startNode || !endNode)
    return null;
  const range = document.createRange();
  range.setStart(startNode, startOff);
  range.setEnd(endNode, endOff);
  return range;
}
function getOffsetFromPoint(root, x, y) {
  const doc = document;
  let targetNode = null;
  let targetOffset = 0;
  if (doc.caretPositionFromPoint) {
    const pos = doc.caretPositionFromPoint(x, y);
    if (pos) {
      targetNode = pos.offsetNode;
      targetOffset = pos.offset;
    }
  } else if (doc.caretRangeFromPoint) {
    const r = doc.caretRangeFromPoint(x, y);
    if (r) {
      targetNode = r.startContainer;
      targetOffset = r.startOffset;
    }
  }
  if (!targetNode || targetNode.nodeType !== Node.TEXT_NODE)
    return null;
  const segments = collectTextSegments(root);
  for (const seg of segments) {
    if (seg.node === targetNode)
      return seg.start + targetOffset;
  }
  return null;
}
function HighlightsPlugin({
  highlights,
  onHighlightClick
}) {
  const [editor] = useLexicalComposerContext();
  useEffect5(() => {
    const instanceKey = Symbol("highlights-plugin");
    let rafId = 0;
    const apply = () => {
      rafId = 0;
      const root = editor.getRootElement();
      if (!root || !highlights?.length) {
        if (activeInstanceHighlights.delete(instanceKey))
          syncGlobalHighlights();
        return;
      }
      const buckets = new Map;
      const segments = collectTextSegments(root);
      for (const h of highlights) {
        const range = buildRange(segments, h.start, h.end);
        if (!range)
          continue;
        const name = HIGHLIGHT_NAMES[h.tone];
        const list = buckets.get(name);
        if (list)
          list.push(range);
        else
          buckets.set(name, [range]);
      }
      if (buckets.size > 0)
        activeInstanceHighlights.set(instanceKey, buckets);
      else
        activeInstanceHighlights.delete(instanceKey);
      syncGlobalHighlights();
    };
    apply();
    const unregister = editor.registerUpdateListener(() => {
      if (!rafId)
        rafId = requestAnimationFrame(apply);
    });
    return () => {
      unregister();
      if (rafId)
        cancelAnimationFrame(rafId);
      if (activeInstanceHighlights.delete(instanceKey))
        syncGlobalHighlights();
    };
  }, [editor, highlights]);
  useEffect5(() => {
    if (!onHighlightClick || !highlights?.length)
      return;
    const root = editor.getRootElement();
    if (!root)
      return;
    const onClick = (e) => {
      const offset = getOffsetFromPoint(root, e.clientX, e.clientY);
      if (offset === null)
        return;
      const hit = highlights.find((h) => offset >= h.start && offset <= h.end && h.tone !== "provenance");
      if (hit)
        onHighlightClick(hit);
    };
    root.addEventListener("click", onClick);
    return () => root.removeEventListener("click", onClick);
  }, [editor, highlights, onHighlightClick]);
  return null;
}

// src/components/rich-editor/math-node.tsx
import { useLexicalComposerContext as useLexicalComposerContext2 } from "@lexical/react/LexicalComposerContext";
import katex from "katex";
import {
  $getNodeByKey,
  $getSelection,
  $isElementNode,
  $isRangeSelection,
  $isTextNode,
  COMMAND_PRIORITY_HIGH,
  DecoratorNode,
  KEY_ARROW_LEFT_COMMAND,
  KEY_ARROW_RIGHT_COMMAND,
  KEY_BACKSPACE_COMMAND,
  TextNode
} from "lexical";
import {
  createContext as createContext2,
  useCallback as useCallback5,
  useContext as useContext2,
  useEffect as useEffect6,
  useLayoutEffect as useLayoutEffect4,
  useMemo,
  useRef as useRef8,
  useState as useState7
} from "react";
import { createPortal as createPortal3 } from "react-dom";
import { jsx as jsx34, jsxs as jsxs19, Fragment as Fragment8 } from "react/jsx-runtime";
"use client";
var DEFAULT_MATH_DELIMITERS = {
  inline: ["$", "$"],
  display: ["$$", "$$"]
};
var MathEditorContext = createContext2({
  activeKey: null,
  openOpts: {},
  openMath: () => {},
  closeMath: () => {},
  delimiters: DEFAULT_MATH_DELIMITERS
});
function renderTex(tex, display) {
  const trimmed = tex.trim();
  if (!trimmed)
    return { html: "", error: "" };
  try {
    const html = katex.renderToString(trimmed, {
      displayMode: display,
      output: "mathml",
      throwOnError: true,
      strict: "ignore"
    });
    return { html, error: "" };
  } catch (err) {
    const raw = err instanceof Error ? err.message : String(err);
    return { html: "", error: raw.replace(/^KaTeX parse error:\s*/i, "") };
  }
}
function renderTexToMathML(tex, display) {
  const res = renderTex(tex, display);
  if (res.html)
    return res.html;
  try {
    return katex.renderToString(tex, {
      displayMode: display,
      output: "mathml",
      throwOnError: false,
      strict: "ignore"
    });
  } catch {
    return tex;
  }
}
function stripTrailingTriggerPreview(draft, closeTrigger) {
  if (closeTrigger === "$$" && draft.endsWith("$") && !draft.endsWith("\\$") && !draft.endsWith("$$")) {
    return draft.slice(0, -1);
  }
  return draft;
}
function placeCaretAroundMath(editor, nodeKey, side) {
  editor.update(() => {
    const node = $getNodeByKey(nodeKey);
    if (!node)
      return;
    if (side === "before") {
      node.selectPrevious();
    } else {
      node.selectNext(0, 0);
    }
  });
  editor.focus();
}
function prefersReducedMotion2() {
  return typeof window !== "undefined" && typeof window.matchMedia === "function" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
}
function MathEditPopover({
  anchorRef,
  draft,
  display,
  error,
  caret,
  onDraftChange,
  onToggleDisplay,
  onCommit,
  onCancel,
  onDeleteEmpty,
  onExitEdge
}) {
  const popRef = useRef8(null);
  const cardRef = useRef8(null);
  const inputRef = useRef8(null);
  const position = useCallback5(() => {
    const pop = popRef.current;
    const anchorEl = anchorRef.current;
    if (!pop || !anchorEl)
      return "bottom";
    const r = anchorEl.getBoundingClientRect();
    if (r.width === 0 && r.height === 0)
      return "bottom";
    const offset = 6;
    const padding = 8;
    const popW = pop.offsetWidth;
    const popH = pop.offsetHeight;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const below = r.bottom + offset;
    const above = r.top - offset - popH;
    const fitsBelow = below + popH <= vh - padding;
    const fitsAbove = above >= padding;
    const side = fitsBelow || !fitsAbove ? "bottom" : "top";
    const y = side === "bottom" ? below : above;
    const maxX = Math.max(padding, vw - padding - popW);
    const x = Math.min(Math.max(r.left, padding), maxX);
    pop.dataset.side = side;
    pop.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
    pop.style.visibility = "visible";
    return side;
  }, [anchorRef]);
  useLayoutEffect4(() => {
    const pop = popRef.current;
    if (!pop)
      return;
    if (typeof pop.showPopover === "function" && !pop.matches(":popover-open")) {
      try {
        pop.showPopover();
      } catch {}
    }
    position();
    const card = cardRef.current;
    if (card && typeof card.animate === "function") {
      if (prefersReducedMotion2()) {
        card.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 100, easing: "ease-out", fill: "both" });
      } else {
        card.animate([
          { opacity: 0, transform: "translateY(12px) scale(0.96)", filter: "blur(3px)" },
          { opacity: 1, transform: "translateY(0px) scale(1)", filter: "blur(0px)" }
        ], { duration: 240, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "both" });
      }
    }
    const ro = new ResizeObserver(() => {
      position();
    });
    ro.observe(pop);
    const anchorEl = anchorRef.current;
    if (anchorEl)
      ro.observe(anchorEl);
    window.addEventListener("scroll", position, true);
    window.addEventListener("resize", position);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", position, true);
      window.removeEventListener("resize", position);
    };
  }, [anchorRef, position]);
  useEffect6(() => {
    position();
  }, [draft, display, error, position]);
  useEffect6(() => {
    const el = inputRef.current;
    if (!el)
      return;
    el.focus();
    if (caret === "select")
      el.select();
    else if (caret === "start")
      el.setSelectionRange(0, 0);
    else
      el.setSelectionRange(el.value.length, el.value.length);
  }, [caret]);
  useLayoutEffect4(() => {
    const el = inputRef.current;
    if (!el)
      return;
    el.style.height = "auto";
    el.style.height = `${Math.min(Math.max(el.scrollHeight, 24), 160)}px`;
  }, [draft]);
  if (typeof document === "undefined")
    return null;
  return createPortal3(/* @__PURE__ */ jsx34("div", {
    ref: popRef,
    popover: "manual",
    "data-testid": "math-popover",
    className: "poetic-math-popover",
    style: {
      position: "fixed",
      inset: "0 auto auto 0",
      margin: 0,
      border: "none",
      padding: 0,
      background: "transparent",
      overflow: "visible",
      zIndex: 70,
      minWidth: 260,
      maxWidth: "min(460px, calc(100vw - 16px))"
    },
    onMouseDown: (e) => {
      if (e.target !== inputRef.current)
        e.preventDefault();
    },
    children: /* @__PURE__ */ jsxs19("div", {
      ref: cardRef,
      className: "poetic-math-popover-card",
      style: {
        borderRadius: 12,
        padding: "10px 12px",
        background: "var(--poetic-overlay, var(--poetic-surface, #ffffff))",
        boxShadow: "var(--poetic-shadow-overlay, 0 12px 32px rgba(0, 0, 0, 0.14)), 0 0 0 var(--poetic-overlay-edge-width, 1px) var(--poetic-overlay-edge, rgba(0, 0, 0, 0.08))",
        color: "var(--poetic-ink, #111111)"
      },
      children: [
        /* @__PURE__ */ jsx34("textarea", {
          ref: inputRef,
          rows: 1,
          value: draft,
          spellCheck: false,
          autoComplete: "off",
          autoCorrect: "off",
          autoCapitalize: "off",
          placeholder: "Type LaTeX… e.g. \\frac{a}{b}",
          "aria-label": "Edit math expression",
          "data-testid": "math-input",
          onChange: (e) => onDraftChange(e.target.value),
          onBlur: (e) => {
            if (popRef.current?.contains(e.relatedTarget))
              return;
            onCommit("after");
          },
          onKeyDown: (e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              e.stopPropagation();
              onCommit("after");
            } else if (e.key === "Escape") {
              e.preventDefault();
              e.stopPropagation();
              onCancel();
            } else if (e.key === "Backspace" && draft === "") {
              e.preventDefault();
              e.stopPropagation();
              onDeleteEmpty();
            } else if (e.key === "ArrowLeft" && e.currentTarget.selectionStart === 0 && e.currentTarget.selectionEnd === 0) {
              e.preventDefault();
              e.stopPropagation();
              onExitEdge("before");
            } else if (e.key === "ArrowRight" && e.currentTarget.selectionStart === draft.length && e.currentTarget.selectionEnd === draft.length) {
              e.preventDefault();
              e.stopPropagation();
              onExitEdge("after");
            } else if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === "e") {
              e.preventDefault();
              e.stopPropagation();
              onToggleDisplay();
            }
          },
          className: "block w-full resize-none bg-transparent font-mono text-[13px] leading-[1.45] text-ink outline-none placeholder:text-ink-subtle"
        }),
        error && /* @__PURE__ */ jsx34("div", {
          role: "status",
          "aria-live": "polite",
          "data-testid": "math-error",
          className: "mt-1.5 text-[11.5px] leading-snug text-danger-ink",
          children: error
        }),
        /* @__PURE__ */ jsxs19("div", {
          className: "poetic-math-popover-footer mt-2 flex items-center justify-between gap-2 border-t border-border pt-1.5",
          children: [
            /* @__PURE__ */ jsx34("button", {
              type: "button",
              tabIndex: -1,
              "data-testid": "math-toggle-display",
              "aria-label": display ? "Switch to inline equation" : "Switch to block equation",
              onMouseDown: (e) => e.preventDefault(),
              onClick: onToggleDisplay,
              className: "inline-flex h-6 cursor-pointer items-center rounded px-1.5 text-[11.5px] font-medium text-ink-muted transition-[background-color,color,scale] duration-150 hover:bg-surface-subtle hover:text-ink active:scale-[0.96]",
              children: display ? "Block" : "Inline"
            }),
            /* @__PURE__ */ jsxs19("button", {
              type: "button",
              tabIndex: -1,
              "data-testid": "math-done",
              onMouseDown: (e) => e.preventDefault(),
              onClick: () => onCommit("after"),
              className: "inline-flex h-6 cursor-pointer items-center gap-1 rounded bg-ink px-2 text-[11.5px] font-medium text-surface transition-[opacity,scale] duration-150 hover:opacity-90 active:scale-[0.96]",
              children: [
                "Done ",
                /* @__PURE__ */ jsx34("span", {
                  className: "opacity-70",
                  children: "↵"
                })
              ]
            })
          ]
        })
      ]
    })
  }), document.body);
}
function MathComponent({
  tex,
  display,
  nodeKey
}) {
  const [editor] = useLexicalComposerContext2();
  const { activeKey, openOpts, openMath, closeMath, delimiters } = useContext2(MathEditorContext);
  const editing = activeKey === nodeKey;
  const [draft, setDraft] = useState7(tex);
  const [draftDisplay, setDraftDisplay] = useState7(display);
  const nodeRef = useRef8(null);
  const initialTexRef = useRef8(tex);
  const initialDisplayRef = useRef8(display);
  const committedRef = useRef8(false);
  useEffect6(() => {
    if (!editing) {
      setDraft(tex);
      setDraftDisplay(display);
    } else {
      initialTexRef.current = tex;
      initialDisplayRef.current = display;
      committedRef.current = false;
    }
  }, [editing, tex, display]);
  const previewTex = editing ? stripTrailingTriggerPreview(draft, openOpts.closeTrigger) : tex;
  const activeDisplay = editing ? draftDisplay : display;
  const rendered = useMemo(() => renderTex(previewTex, activeDisplay), [previewTex, activeDisplay]);
  const lastGoodRef = useRef8(rendered.html);
  if (rendered.html)
    lastGoodRef.current = rendered.html;
  else if (!previewTex.trim())
    lastGoodRef.current = "";
  const displayHtml = rendered.html || lastGoodRef.current;
  const isStale = Boolean(editing && rendered.error && displayHtml);
  const commit = useCallback5((nextTex, nextDisplay, side = "after") => {
    if (committedRef.current)
      return;
    committedRef.current = true;
    const trimmed = nextTex.trim();
    closeMath(nodeKey);
    editor.update(() => {
      const node = $getNodeByKey(nodeKey);
      if (!node || !$isMathNode(node))
        return;
      if (!trimmed) {
        node.selectPrevious();
        node.remove();
        return;
      }
      if (trimmed !== node.getTex())
        node.setTex(trimmed);
      if (nextDisplay !== node.isDisplay())
        node.setDisplay(nextDisplay);
    });
    if (trimmed) {
      placeCaretAroundMath(editor, nodeKey, side);
    } else {
      editor.focus();
    }
  }, [closeMath, editor, nodeKey]);
  const cancel = useCallback5(() => {
    if (committedRef.current)
      return;
    committedRef.current = true;
    closeMath(nodeKey);
    const origTex = initialTexRef.current.trim();
    const origDisplay = initialDisplayRef.current;
    if (openOpts.isNew && !origTex) {
      editor.update(() => {
        const node = $getNodeByKey(nodeKey);
        if (!node || !$isMathNode(node))
          return;
        node.selectPrevious();
        node.remove();
      });
      editor.focus();
      return;
    }
    setDraft(origTex);
    setDraftDisplay(origDisplay);
    placeCaretAroundMath(editor, nodeKey, "after");
  }, [closeMath, editor, nodeKey, openOpts.isNew]);
  const deleteEmpty = useCallback5(() => {
    if (committedRef.current)
      return;
    committedRef.current = true;
    closeMath(nodeKey);
    editor.update(() => {
      const node = $getNodeByKey(nodeKey);
      if (!node || !$isMathNode(node))
        return;
      node.selectPrevious();
      node.remove();
    });
    editor.focus();
  }, [closeMath, editor, nodeKey]);
  const handleDraftChange = useCallback5((next) => {
    const trig = openOpts.closeTrigger;
    if (trig && next.endsWith(trig)) {
      const before = next.slice(0, -trig.length);
      const escaped = trig === "$$" && before.endsWith("\\");
      if (!escaped && before.trim()) {
        commit(before, draftDisplay, "after");
        return;
      }
    }
    setDraft(next);
  }, [commit, draftDisplay, openOpts.closeTrigger]);
  const [openDelim, closeDelim] = activeDisplay ? delimiters.display : delimiters.inline;
  const trimmedPreview = previewTex.trim();
  const serializedLen = trimmedPreview ? openDelim.length + trimmedPreview.length + closeDelim.length : 0;
  return /* @__PURE__ */ jsxs19(Fragment8, {
    children: [
      /* @__PURE__ */ jsx34("span", {
        ref: nodeRef,
        role: "button",
        tabIndex: 0,
        "data-testid": activeDisplay ? "math-node-display" : "math-node-inline",
        "data-editing": editing ? "true" : undefined,
        "data-stale": isStale ? "true" : undefined,
        "data-tex": previewTex,
        "data-poetic-math-len": serializedLen,
        title: previewTex ? `${openDelim}${previewTex}${closeDelim} (click to edit)` : "Empty equation (click to edit)",
        onClick: (e) => {
          e.stopPropagation();
          if (editor.isEditable() && !editing)
            openMath(nodeKey, { caret: "end" });
        },
        onKeyDown: (e) => {
          if ((e.key === "Enter" || e.key === " ") && editor.isEditable() && !editing) {
            e.preventDefault();
            openMath(nodeKey, { caret: "end" });
          }
        },
        className: activeDisplay ? `poetic-math-display my-1.5 block cursor-pointer rounded-md px-2.5 py-2 text-center transition-colors ${editing ? "bg-surface-subtle ring-1 ring-border-strong" : "hover:bg-surface-subtle"}` : `poetic-math-inline inline-block cursor-pointer rounded px-1 align-baseline transition-colors ${editing ? "bg-surface-subtle ring-1 ring-border-strong" : "hover:bg-surface-subtle"}`,
        children: displayHtml ? /* @__PURE__ */ jsx34("span", {
          className: isStale ? "opacity-45" : undefined,
          dangerouslySetInnerHTML: { __html: displayHtml }
        }) : /* @__PURE__ */ jsx34("span", {
          className: "italic text-[0.92em] text-ink-subtle",
          children: "New equation"
        })
      }),
      editing && /* @__PURE__ */ jsx34(MathEditPopover, {
        anchorRef: nodeRef,
        draft,
        display: draftDisplay,
        error: rendered.error,
        caret: openOpts.caret ?? "end",
        onDraftChange: handleDraftChange,
        onToggleDisplay: () => setDraftDisplay((d) => !d),
        onCommit: (side) => commit(draft, draftDisplay, side),
        onCancel: cancel,
        onDeleteEmpty: deleteEmpty,
        onExitEdge: (side) => commit(draft, draftDisplay, side)
      })
    ]
  });
}

class MathNode extends DecoratorNode {
  __tex;
  __display;
  static getType() {
    return "math";
  }
  static clone(node) {
    return new MathNode(node.__tex, node.__display, node.__key);
  }
  static importJSON(serialized) {
    return $createMathNode(serialized.tex, serialized.display);
  }
  exportJSON() {
    return {
      ...super.exportJSON(),
      type: "math",
      version: 1,
      tex: this.__tex,
      display: this.__display
    };
  }
  static importDOM() {
    return {
      span: (el) => {
        if (!el.hasAttribute("data-poetic-math"))
          return null;
        return {
          conversion: (node) => ({
            node: $createMathNode(node.getAttribute("data-poetic-math") ?? "", node.getAttribute("data-poetic-math-display") === "true")
          }),
          priority: 2
        };
      }
    };
  }
  exportDOM() {
    const el = document.createElement("span");
    el.setAttribute("data-poetic-math", this.__tex);
    el.setAttribute("data-poetic-math-display", String(this.__display));
    el.textContent = this.__display ? `$$${this.__tex}$$` : `$${this.__tex}$`;
    return { element: el };
  }
  constructor(tex, display = false, key) {
    super(key);
    this.__tex = tex;
    this.__display = display;
  }
  getTex() {
    return this.getLatest().__tex;
  }
  isDisplay() {
    return this.getLatest().__display;
  }
  setTex(tex) {
    const writable = this.getWritable();
    writable.__tex = tex;
  }
  setDisplay(display) {
    const writable = this.getWritable();
    writable.__display = display;
  }
  createDOM(_config) {
    const el = document.createElement(this.__display ? "div" : "span");
    el.className = this.__display ? "poetic-math-block-wrap" : "poetic-math-inline-wrap";
    return el;
  }
  updateDOM(prevNode) {
    return prevNode.__display !== this.__display;
  }
  getTextContent() {
    return this.__display ? `$$${this.__tex}$$` : `$${this.__tex}$`;
  }
  isInline() {
    return !this.__display;
  }
  decorate() {
    return /* @__PURE__ */ jsx34(MathComponent, {
      tex: this.__tex,
      display: this.__display,
      nodeKey: this.__key
    });
  }
}
function $createMathNode(tex, display = false) {
  return new MathNode(tex, display);
}
function $isMathNode(node) {
  return node instanceof MathNode;
}
function findAdjacentMathNode(direction) {
  const sel = $getSelection();
  if (!$isRangeSelection(sel) || !sel.isCollapsed())
    return null;
  const anchor = sel.anchor;
  const node = anchor.getNode();
  if (direction === "before") {
    if ($isTextNode(node)) {
      if (anchor.offset > 0)
        return null;
      const prev = node.getPreviousSibling();
      return $isMathNode(prev) ? prev : null;
    }
    if ($isElementNode(node) && anchor.offset > 0) {
      const child = node.getChildAtIndex(anchor.offset - 1);
      return $isMathNode(child) ? child : null;
    }
    return null;
  }
  if ($isTextNode(node)) {
    if (anchor.offset < node.getTextContentSize())
      return null;
    const next = node.getNextSibling();
    return $isMathNode(next) ? next : null;
  }
  if ($isElementNode(node)) {
    const child = node.getChildAtIndex(anchor.offset);
    return $isMathNode(child) ? child : null;
  }
  return null;
}
function MathPlugin({
  enabled
}) {
  const [editor] = useLexicalComposerContext2();
  const { openMath, delimiters } = useContext2(MathEditorContext);
  useEffect6(() => {
    if (!enabled)
      return;
    const openAdjacent = (dir, caret) => (event) => {
      if (!editor.isEditable())
        return false;
      const target = findAdjacentMathNode(dir);
      if (!target)
        return false;
      event?.preventDefault();
      openMath(target.getKey(), { caret });
      return true;
    };
    const unregLeft = editor.registerCommand(KEY_ARROW_LEFT_COMMAND, openAdjacent("before", "end"), COMMAND_PRIORITY_HIGH);
    const unregRight = editor.registerCommand(KEY_ARROW_RIGHT_COMMAND, openAdjacent("after", "start"), COMMAND_PRIORITY_HIGH);
    const unregBackspace = editor.registerCommand(KEY_BACKSPACE_COMMAND, openAdjacent("before", "end"), COMMAND_PRIORITY_HIGH);
    const unregTrigger = editor.registerNodeTransform(TextNode, (textNode) => {
      if (!editor.isEditable() || !textNode.isSimpleText())
        return;
      const sel = $getSelection();
      if (!$isRangeSelection(sel) || !sel.isCollapsed())
        return;
      if (sel.anchor.key !== textNode.getKey())
        return;
      const offset = sel.anchor.offset;
      if (offset < 2)
        return;
      const text = textNode.getTextContent();
      const pair = text.slice(offset - 2, offset);
      if (pair !== "$$" && pair !== "\\[" && pair !== "\\(")
        return;
      if (pair === "$$" && offset >= 3 && text[offset - 3] === "\\")
        return;
      const after = text.slice(offset);
      if (pair === "$$" && after.includes("$$"))
        return;
      if (pair === "\\[" && after.includes("\\]"))
        return;
      if (pair === "\\(" && after.includes("\\)"))
        return;
      const display = pair === "\\[" || pair === "$$" && delimiters.inline[0] !== "$$";
      const closeTrigger = pair === "\\[" ? "\\]" : pair === "\\(" ? "\\)" : "$$";
      const before = text.slice(0, offset - 2);
      const mathNode = $createMathNode("", display);
      const nodeKey = mathNode.getKey();
      if (before && after) {
        const [, mid] = textNode.splitText(offset - 2, offset);
        mid?.replace(mathNode);
      } else if (before) {
        const [, tail] = textNode.splitText(offset - 2);
        tail?.replace(mathNode);
      } else if (after) {
        const [head] = textNode.splitText(offset);
        head?.replace(mathNode);
      } else {
        textNode.replace(mathNode);
      }
      queueMicrotask(() => {
        openMath(nodeKey, { caret: "end", closeTrigger, isNew: true });
      });
    });
    return () => {
      unregLeft();
      unregRight();
      unregBackspace();
      unregTrigger();
    };
  }, [editor, enabled, openMath, delimiters]);
  return null;
}
function createMathTransformers(delimiters = DEFAULT_MATH_DELIMITERS) {
  const doubleIsInline = delimiters.inline[0] === "$$";
  const bracketDisplay = {
    dependencies: [MathNode],
    export: (node) => {
      if (!$isMathNode(node) || !node.isDisplay())
        return null;
      const tex = node.getTex().trim();
      return tex ? `${delimiters.display[0]}${tex}${delimiters.display[1]}` : "";
    },
    importRegExp: /\\\[([\s\S]+?)\\\]/,
    regExp: /\\\[([^\n]+?)\\\]$/,
    replace: (textNode, match) => {
      const tex = match[1]?.trim();
      if (!tex)
        return;
      textNode.replace($createMathNode(tex, true));
    },
    trigger: "]",
    type: "text-match"
  };
  const parenInline = {
    dependencies: [MathNode],
    export: (node) => {
      if (!$isMathNode(node) || node.isDisplay())
        return null;
      const tex = node.getTex().trim();
      return tex ? `${delimiters.inline[0]}${tex}${delimiters.inline[1]}` : "";
    },
    importRegExp: /\\\(([\s\S]+?)\\\)/,
    regExp: /\\\(([^\n]+?)\\\)$/,
    replace: (textNode, match) => {
      const tex = match[1]?.trim();
      if (!tex)
        return;
      textNode.replace($createMathNode(tex, false));
    },
    trigger: ")",
    type: "text-match"
  };
  const doubleDollar = {
    dependencies: [MathNode],
    export: () => null,
    importRegExp: /(?<!\\)\$\$([^$\n]+?)\$\$/,
    regExp: /(?<!\\)\$\$([^$\n]+?)\$\$$/,
    replace: (textNode, match) => {
      const tex = match[1]?.trim();
      if (!tex)
        return;
      textNode.replace($createMathNode(tex, !doubleIsInline));
    },
    trigger: "$",
    type: "text-match"
  };
  const singleDollar = {
    dependencies: [MathNode],
    export: () => null,
    importRegExp: /(?<!\\)(?<!\$)\$(?!\$)(?!\s)([^$\n]+?)(?<!\s)(?<!\\)(?<!\$)\$(?!\$)/,
    regExp: /(?<!\\)(?<!\$)\$(?!\$)(?!\s)([^$\n]+?)(?<!\s)(?<!\\)(?<!\$)\$(?!\$)$/,
    replace: (textNode, match) => {
      const tex = match[1]?.trim();
      if (!tex || /^\d[\d,.]*$/.test(tex))
        return;
      textNode.replace($createMathNode(tex, false));
    },
    trigger: "$",
    type: "text-match"
  };
  return doubleIsInline ? [bracketDisplay, parenInline, doubleDollar] : [bracketDisplay, parenInline, doubleDollar, singleDollar];
}

// src/components/rich-editor/transformers.ts
import {
  $convertFromMarkdownString,
  $convertToMarkdownString,
  CHECK_LIST,
  ELEMENT_TRANSFORMERS,
  TEXT_FORMAT_TRANSFORMERS,
  TEXT_MATCH_TRANSFORMERS
} from "@lexical/markdown";
import {
  $createTableCellNode,
  $createTableNode,
  $createTableRowNode,
  $isTableCellNode,
  $isTableNode,
  $isTableRowNode,
  TableCellHeaderStates,
  TableCellNode,
  TableNode,
  TableRowNode
} from "@lexical/table";
import { $createParagraphNode, $createTextNode } from "lexical";
"use client";
var TABLE_ROW_RE = /^\|(.+)\|\s*$/;
var TABLE_SEP_RE = /^\|(\s*:?-{2,}:?\s*\|)+\s*$/;
function splitTableCells(line) {
  const inner = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  const cells = [];
  let buf = "";
  for (let i = 0;i < inner.length; i++) {
    const ch = inner[i];
    if (ch === "\\" && inner[i + 1] === "|") {
      buf += "|";
      i++;
      continue;
    }
    if (ch === "|") {
      cells.push(buf.trim());
      buf = "";
      continue;
    }
    buf += ch;
  }
  cells.push(buf.trim());
  return cells;
}
var TABLE_TRANSFORMER = {
  dependencies: [TableNode, TableRowNode, TableCellNode],
  export: (node) => {
    if (!$isTableNode(node))
      return null;
    const rows = [];
    for (const row of node.getChildren()) {
      if (!$isTableRowNode(row))
        continue;
      const cells = [];
      for (const cell of row.getChildren()) {
        if (!$isTableCellNode(cell))
          continue;
        cells.push(cell.getTextContent().replace(/\r?\n/g, " ").replace(/\|/g, "\\|").trim());
      }
      if (cells.length)
        rows.push(cells);
    }
    if (!rows.length)
      return null;
    const colCount = Math.max(...rows.map((r) => r.length));
    const pad = (r) => Array.from({ length: colCount }, (_, i) => r[i] ?? "");
    const lines = [
      `| ${pad(rows[0]).join(" | ")} |`,
      `| ${Array.from({ length: colCount }, () => "---").join(" | ")} |`,
      ...rows.slice(1).map((r) => `| ${pad(r).join(" | ")} |`)
    ];
    return lines.join(`
`);
  },
  regExpStart: TABLE_ROW_RE,
  regExpEnd: {
    optional: true,
    regExp: /^(?!\|.+\|\s*$)/
  },
  replace: (rootNode, _children, startMatch, endMatch, linesInBetween) => {
    const startLine = startMatch[0] ?? "";
    const endLine = endMatch?.[0];
    const rawLines = [startLine, ...linesInBetween ?? [], ...endLine && TABLE_ROW_RE.test(endLine) ? [endLine] : []].map((l) => l.trim()).filter((l) => TABLE_ROW_RE.test(l));
    if (rawLines.length < 2 || !TABLE_SEP_RE.test(rawLines[1]))
      return false;
    const headerCells = splitTableCells(rawLines[0]);
    const bodyRows = rawLines.slice(2).map(splitTableCells);
    const colCount = Math.max(headerCells.length, ...bodyRows.map((r) => r.length));
    const table = $createTableNode();
    const appendRow = (cells, header) => {
      const row = $createTableRowNode();
      for (let i = 0;i < colCount; i++) {
        const cell = $createTableCellNode(header ? TableCellHeaderStates.ROW : TableCellHeaderStates.NO_STATUS);
        const p = $createParagraphNode();
        p.append($createTextNode(cells[i] ?? ""));
        cell.append(p);
        row.append(cell);
      }
      table.append(row);
    };
    appendRow(headerCells, true);
    for (const r of bodyRows)
      appendRow(r, false);
    rootNode.append(table);
    return true;
  },
  type: "multiline-element"
};
function createPoeticMarkdownTransformers(delimiters = DEFAULT_MATH_DELIMITERS) {
  return [
    TABLE_TRANSFORMER,
    CHECK_LIST,
    ...ELEMENT_TRANSFORMERS,
    ...createMathTransformers(delimiters),
    ...TEXT_FORMAT_TRANSFORMERS,
    ...TEXT_MATCH_TRANSFORMERS
  ];
}
var POETIC_MARKDOWN_TRANSFORMERS = createPoeticMarkdownTransformers(DEFAULT_MATH_DELIMITERS);
function exportPoeticMarkdown(delimiters = DEFAULT_MATH_DELIMITERS) {
  const transformers = delimiters === DEFAULT_MATH_DELIMITERS ? POETIC_MARKDOWN_TRANSFORMERS : createPoeticMarkdownTransformers(delimiters);
  return $convertToMarkdownString(transformers);
}
function importPoeticMarkdown(markdown, delimiters = DEFAULT_MATH_DELIMITERS) {
  const transformers = delimiters === DEFAULT_MATH_DELIMITERS ? POETIC_MARKDOWN_TRANSFORMERS : createPoeticMarkdownTransformers(delimiters);
  $convertFromMarkdownString(markdown, transformers);
}

// src/components/rich-editor/rich-editor.tsx
import { jsx as jsx35, jsxs as jsxs20 } from "react/jsx-runtime";
"use client";
var POETIC_EDITOR_THEME = {
  paragraph: "poetic-ed-p",
  quote: "poetic-ed-quote",
  heading: {
    h1: "poetic-ed-h1",
    h2: "poetic-ed-h2",
    h3: "poetic-ed-h3"
  },
  list: {
    ul: "poetic-ed-ul",
    ol: "poetic-ed-ol",
    listitem: "poetic-ed-li",
    listitemChecked: "poetic-ed-li-checked",
    listitemUnchecked: "poetic-ed-li-unchecked",
    nested: { listitem: "poetic-ed-li-nested" }
  },
  link: "poetic-ed-link",
  code: "poetic-ed-codeblock",
  table: "poetic-ed-table",
  tableRow: "poetic-ed-tr",
  tableCell: "poetic-ed-td",
  tableCellHeader: "poetic-ed-th",
  text: {
    bold: "font-semibold",
    italic: "italic",
    underline: "underline underline-offset-2",
    strikethrough: "line-through",
    code: "poetic-ed-inline-code"
  }
};
var CORE_NODES = [
  HeadingNode,
  QuoteNode,
  ListNode,
  ListItemNode,
  CodeNode,
  CodeHighlightNode,
  LinkNode,
  AutoLinkNode,
  TableNode2,
  TableRowNode2,
  TableCellNode2,
  MathNode
];
function writePlainTextToRoot(text) {
  const root = $getRoot();
  root.clear();
  const lines = text.split(`
`);
  for (const line of lines) {
    const p = $createParagraphNode2();
    if (line.length > 0)
      p.append($createTextNode2(line));
    root.append(p);
  }
}
function readNodePlainText(node, delimiters) {
  if ($isMathNode(node)) {
    const tex = node.getTex().trim();
    if (!tex)
      return "";
    const [open, close] = node.isDisplay() ? delimiters.display : delimiters.inline;
    return `${open}${tex}${close}`;
  }
  if ($isElementNode2(node)) {
    return node.getChildren().map((child) => readNodePlainText(child, delimiters)).join("");
  }
  return node.getTextContent();
}
function readPlainTextFromRoot(delimiters = DEFAULT_MATH_DELIMITERS) {
  const root = $getRoot();
  return root.getChildren().map((n) => readNodePlainText(n, delimiters)).join(`
`);
}
function getCursorOffsetInRoot(delimiters = DEFAULT_MATH_DELIMITERS) {
  const sel = $getSelection2();
  if (!$isRangeSelection2(sel))
    return null;
  const root = $getRoot();
  const blocks = root.getChildren();
  const findInNode = (node, targetKey, targetOffset) => {
    if (node.getKey() === targetKey) {
      if ($isElementNode2(node)) {
        const children = node.getChildren();
        let before = 0;
        const lim = Math.min(targetOffset, children.length);
        for (let i = 0;i < lim; i++)
          before += readNodePlainText(children[i], delimiters).length;
        return { found: true, size: before };
      }
      return { found: true, size: targetOffset };
    }
    if ($isElementNode2(node)) {
      let acc = 0;
      for (const child of node.getChildren()) {
        const res = findInNode(child, targetKey, targetOffset);
        if (res.found)
          return { found: true, size: acc + res.size };
        acc += res.size;
      }
      return { found: false, size: acc };
    }
    return { found: false, size: readNodePlainText(node, delimiters).length };
  };
  const findOff = (targetKey, targetOffset) => {
    if (root.getKey() === targetKey) {
      let acc = 0;
      const lim = Math.min(targetOffset, blocks.length);
      for (let i = 0;i < lim; i++) {
        if (i > 0)
          acc += 1;
        acc += readNodePlainText(blocks[i], delimiters).length;
      }
      return acc;
    }
    let acc = 0;
    for (let i = 0;i < blocks.length; i++) {
      if (i > 0)
        acc += 1;
      const res = findInNode(blocks[i], targetKey, targetOffset);
      if (res.found)
        return acc + res.size;
      acc += res.size;
    }
    return acc;
  };
  const a = findOff(sel.anchor.key, sel.anchor.offset);
  const b = findOff(sel.focus.key, sel.focus.offset);
  return { start: Math.min(a, b), end: Math.max(a, b) };
}
function EditorControllerPlugin({
  value,
  format,
  disabled,
  readOnly,
  autoFocus,
  editorRef,
  lastEmittedRef,
  onSelectionOffsetChange,
  mathDelimiters,
  openMath
}) {
  const [editor] = useLexicalComposerContext3();
  useEffect7(() => {
    editor.setEditable(!disabled && !readOnly);
  }, [editor, disabled, readOnly]);
  useEffect7(() => {
    if (autoFocus)
      editor.focus();
  }, [editor, autoFocus]);
  useEffect7(() => {
    if (value === undefined)
      return;
    if (value === lastEmittedRef.current)
      return;
    lastEmittedRef.current = value;
    editor.update(() => {
      if (format === "plain") {
        writePlainTextToRoot(value);
      } else {
        importPoeticMarkdown(value, mathDelimiters);
      }
    });
  }, [editor, value, format, lastEmittedRef, mathDelimiters]);
  useEffect7(() => {
    if (!onSelectionOffsetChange)
      return;
    return editor.registerCommand(SELECTION_CHANGE_COMMAND, () => {
      const range = getCursorOffsetInRoot(mathDelimiters);
      if (range)
        onSelectionOffsetChange(range.start);
      return false;
    }, COMMAND_PRIORITY_LOW);
  }, [editor, onSelectionOffsetChange, mathDelimiters]);
  useImperativeHandle(editorRef, () => ({
    focus: () => editor.focus(),
    getText: () => editor.getEditorState().read(() => readPlainTextFromRoot(mathDelimiters)),
    getMarkdown: () => editor.getEditorState().read(() => format === "plain" ? readPlainTextFromRoot(mathDelimiters) : exportPoeticMarkdown(mathDelimiters)),
    setValue: (next) => {
      lastEmittedRef.current = next;
      editor.update(() => {
        if (format === "plain")
          writePlainTextToRoot(next);
        else
          importPoeticMarkdown(next, mathDelimiters);
      });
    },
    insertText: (text) => {
      editor.update(() => {
        const sel = $getSelection2();
        if ($isRangeSelection2(sel))
          sel.insertText(text);
        else {
          const root = $getRoot();
          const p = $createParagraphNode2();
          p.append($createTextNode2(text));
          root.append(p);
        }
      });
    },
    wrapSelection: (before, after) => {
      editor.update(() => {
        const sel = $getSelection2();
        if ($isRangeSelection2(sel)) {
          const selected = sel.getTextContent();
          sel.insertText(`${before}${selected}${after}`);
        }
      });
    },
    replaceRange: (start, end, replacement = "") => {
      editor.update(() => {
        const current = readPlainTextFromRoot(mathDelimiters);
        const safeStart = Math.max(0, Math.min(start, current.length));
        const safeEnd = Math.max(safeStart, Math.min(end, current.length));
        let next = current.slice(0, safeStart) + replacement + current.slice(safeEnd);
        next = next.replace(/\n{3,}/g, `

`).replace(/^\n+/, "");
        if (format === "plain")
          writePlainTextToRoot(next);
        else
          importPoeticMarkdown(next, mathDelimiters);
      });
    },
    insertTable: (rows = 3, columns = 3) => {
      editor.dispatchCommand(INSERT_TABLE_COMMAND, {
        rows: String(rows),
        columns: String(columns),
        includeHeaders: true
      });
    },
    insertMath: (tex, display = false) => {
      let insertedKey = "";
      let isNew = false;
      editor.update(() => {
        const sel = $getSelection2();
        const resolved = tex !== undefined ? tex : $isRangeSelection2(sel) ? sel.getTextContent().trim() : "";
        isNew = !resolved;
        const mathNode = $createMathNode(resolved, display);
        insertedKey = mathNode.getKey();
        if ($isRangeSelection2(sel))
          sel.insertNodes([mathNode]);
        else {
          const root = $getRoot();
          const last = root.getLastChild();
          if ($isElementNode2(last))
            last.append(mathNode);
          else {
            const p = $createParagraphNode2();
            p.append(mathNode);
            root.append(p);
          }
        }
      });
      if (insertedKey) {
        queueMicrotask(() => {
          openMath(insertedKey, { caret: "end", isNew });
        });
      }
    },
    formatText: (fmt) => {
      editor.dispatchCommand(FORMAT_TEXT_COMMAND, fmt);
    },
    getSelectionRange: () => editor.getEditorState().read(() => getCursorOffsetInRoot(mathDelimiters)),
    getRootElement: () => editor.getRootElement(),
    getEditor: () => editor
  }), [editor, format, lastEmittedRef, mathDelimiters, openMath]);
  return null;
}
function RichEditor({
  value,
  defaultValue,
  onChange,
  format = "markdown",
  variant = "well",
  placeholder,
  disabled = false,
  readOnly = false,
  autoFocus = false,
  enableTables = true,
  enableMarkdown = true,
  mathDelimiters = DEFAULT_MATH_DELIMITERS,
  highlights,
  onHighlightClick,
  onSelectionOffsetChange,
  onPasteImage,
  onKeyDown,
  onFocus,
  onBlur,
  extraNodes,
  children,
  editorRef,
  className,
  contentClassName,
  id,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "data-testid": dataTestId
}) {
  const initialValue = value ?? defaultValue ?? "";
  const lastEmittedRef = useRef9(initialValue);
  const [activeMathKey, setActiveMathKey] = useState8(null);
  const [mathOpenOpts, setMathOpenOpts] = useState8({});
  const openMath = useCallback6((key, opts = {}) => {
    setMathOpenOpts(opts);
    setActiveMathKey(key);
  }, []);
  const closeMath = useCallback6((key) => {
    setActiveMathKey((cur) => cur === key ? null : cur);
  }, []);
  const mathCtx = useMemo2(() => ({
    activeKey: activeMathKey,
    openOpts: mathOpenOpts,
    openMath,
    closeMath,
    delimiters: mathDelimiters
  }), [activeMathKey, mathOpenOpts, openMath, closeMath, mathDelimiters]);
  const markdownTransformers = useMemo2(() => createPoeticMarkdownTransformers(mathDelimiters), [mathDelimiters]);
  const initialConfig = useMemo2(() => ({
    namespace: "PoeticRichEditor",
    theme: POETIC_EDITOR_THEME,
    editable: !disabled && !readOnly,
    nodes: [...CORE_NODES, ...extraNodes ?? []],
    editorState: () => {
      if (!initialValue)
        return;
      if (format === "plain")
        writePlainTextToRoot(initialValue);
      else
        importPoeticMarkdown(initialValue, mathDelimiters);
    },
    onError: (err) => {
      console.error("[PoeticRichEditor]", err);
    }
  }), []);
  const handleChange = (state) => {
    if (!onChange)
      return;
    state.read(() => {
      const plain = readPlainTextFromRoot(mathDelimiters);
      const serialized = format === "plain" ? plain : exportPoeticMarkdown(mathDelimiters);
      if (serialized === lastEmittedRef.current)
        return;
      lastEmittedRef.current = serialized;
      onChange(serialized, plain);
    });
  };
  const handlePaste = (e) => {
    if (!onPasteImage)
      return;
    const items = e.clipboardData?.items;
    if (!items)
      return;
    for (let i = 0;i < items.length; i++) {
      const item = items[i];
      if (item && item.type.startsWith("image/")) {
        const file = item.getAsFile();
        if (file) {
          e.preventDefault();
          onPasteImage(file);
          return;
        }
      }
    }
  };
  const isMono = variant === "mono" || variant === "code";
  const isCanvas = variant === "canvas";
  return /* @__PURE__ */ jsx35(MathEditorContext.Provider, {
    value: mathCtx,
    children: /* @__PURE__ */ jsx35(LexicalComposer, {
      initialConfig,
      children: /* @__PURE__ */ jsxs20("div", {
        className: cn("poetic-editor relative w-full text-ink", !isCanvas && "rounded-lg border border-border bg-well transition-[background-color,border-color,box-shadow] duration-150 focus-within:border-border-strong focus-within:bg-well-focus", isMono && "font-mono text-[12.5px] leading-[1.55] tabular-nums", variant === "code" && "bg-surface-subtle tracking-[-0.01em]", disabled && "cursor-not-allowed opacity-50", className),
        "data-disabled": disabled || undefined,
        "data-variant": variant,
        onKeyDown,
        onPaste: handlePaste,
        onFocus,
        onBlur,
        children: [
          /* @__PURE__ */ jsx35(RichTextPlugin, {
            contentEditable: /* @__PURE__ */ jsx35(ContentEditable, {
              id,
              "data-testid": dataTestId,
              "aria-label": ariaLabel,
              "aria-labelledby": ariaLabelledBy,
              "aria-placeholder": placeholder ?? "",
              placeholder: placeholder ? /* @__PURE__ */ jsx35("div", {
                className: cn("pointer-events-none absolute inset-x-0 top-0 select-none text-ink-subtle", isCanvas ? "text-[15px] leading-[1.7]" : "px-3.5 py-2.5 text-[13px] leading-relaxed"),
                children: placeholder
              }) : () => null,
              className: cn("poetic-ed-content outline-none", isCanvas ? "min-h-[240px] w-full text-[15px] leading-[1.7]" : "min-h-[84px] w-full px-3.5 py-2.5 text-[13px] leading-relaxed", contentClassName)
            }),
            ErrorBoundary: LexicalErrorBoundary
          }),
          /* @__PURE__ */ jsx35(HistoryPlugin, {}),
          /* @__PURE__ */ jsx35(ListPlugin, {}),
          /* @__PURE__ */ jsx35(CheckListPlugin, {}),
          /* @__PURE__ */ jsx35(LinkPlugin, {}),
          /* @__PURE__ */ jsx35(TabIndentationPlugin, {}),
          enableTables && /* @__PURE__ */ jsx35(TablePlugin, {
            hasCellMerge: false,
            hasCellBackgroundColor: false
          }),
          enableMarkdown && format === "markdown" && /* @__PURE__ */ jsx35(MarkdownShortcutPlugin, {
            transformers: markdownTransformers
          }),
          /* @__PURE__ */ jsx35(MathPlugin, {
            enabled: !disabled && !readOnly
          }),
          /* @__PURE__ */ jsx35(OnChangePlugin, {
            onChange: handleChange,
            ignoreSelectionChange: true
          }),
          /* @__PURE__ */ jsx35(HighlightsPlugin, {
            highlights,
            onHighlightClick
          }),
          /* @__PURE__ */ jsx35(EditorControllerPlugin, {
            value,
            format,
            disabled,
            readOnly,
            autoFocus,
            editorRef,
            lastEmittedRef,
            onSelectionOffsetChange,
            mathDelimiters,
            openMath
          }),
          children
        ]
      })
    })
  });
}
// src/components/theme.tsx
import { useCallback as useCallback7, useEffect as useEffect8, useState as useState9 } from "react";
import { jsx as jsx36, jsxs as jsxs21 } from "react/jsx-runtime";
"use client";
var STORAGE_KEY = "poetic-theme";
var themeListeners = new Set;
var prefListeners = new Set;
function resolveSystemTheme() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function")
    return "paper";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "ink" : "paper";
}
function readPoeticThemePreference() {
  if (typeof document === "undefined")
    return "paper";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "ink" || stored === "paper" || stored === "system")
      return stored;
  } catch {}
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "ink" || attr === "paper")
    return attr;
  return "paper";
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
  if (resolved === "ink") {
    root.setAttribute("data-theme", "ink");
  } else {
    root.removeAttribute("data-theme");
  }
  root.offsetHeight;
  const schedule = typeof globalThis.requestAnimationFrame === "function" ? globalThis.requestAnimationFrame : (cb) => setTimeout(cb, 0);
  schedule(() => {
    root.removeAttribute("data-theme-switching");
  });
  for (const listener of themeListeners) {
    listener(resolved);
  }
}
function applyPoeticThemePreference(pref) {
  if (typeof document === "undefined")
    return;
  try {
    window.localStorage.setItem(STORAGE_KEY, pref);
  } catch {}
  const resolved = pref === "system" ? resolveSystemTheme() : pref;
  applyResolvedTheme(resolved);
  for (const listener of prefListeners) {
    listener(pref);
  }
}
function applyPoeticTheme(theme) {
  applyPoeticThemePreference(theme);
}
function usePoeticTheme() {
  const [theme, setThemeState] = useState9("paper");
  const [preference, setPreferenceState] = useState9("paper");
  useEffect8(() => {
    const currentPref = readPoeticThemePreference();
    const currentTheme = currentPref === "system" ? resolveSystemTheme() : readPoeticTheme();
    setPreferenceState(currentPref);
    setThemeState(currentTheme);
    if (currentTheme === "ink") {
      document.documentElement.setAttribute("data-theme", "ink");
    }
    themeListeners.add(setThemeState);
    prefListeners.add(setPreferenceState);
    const mq = typeof window !== "undefined" && typeof window.matchMedia === "function" ? window.matchMedia("(prefers-color-scheme: dark)") : null;
    const onSystemChange = () => {
      if (readPoeticThemePreference() === "system") {
        applyResolvedTheme(resolveSystemTheme());
      }
    };
    mq?.addEventListener?.("change", onSystemChange);
    return () => {
      themeListeners.delete(setThemeState);
      prefListeners.delete(setPreferenceState);
      mq?.removeEventListener?.("change", onSystemChange);
    };
  }, []);
  const setTheme = useCallback7((next) => {
    setPreferenceState(next);
    setThemeState(next);
    applyPoeticThemePreference(next);
  }, []);
  const setPreference = useCallback7((next) => {
    setPreferenceState(next);
    setThemeState(next === "system" ? resolveSystemTheme() : next);
    applyPoeticThemePreference(next);
  }, []);
  return { theme, setTheme, preference, setPreference };
}
function ThemeToggle({ className }) {
  const { theme, setTheme } = usePoeticTheme();
  return /* @__PURE__ */ jsxs21(SegmentedControl, {
    "aria-label": "Theme",
    value: theme,
    onValueChange: (next) => {
      if (next === "paper" || next === "ink")
        setTheme(next);
    },
    className,
    children: [
      /* @__PURE__ */ jsx36(SegmentedControlItem, {
        value: "paper",
        children: "Paper"
      }),
      /* @__PURE__ */ jsx36(SegmentedControlItem, {
        value: "ink",
        children: "Ink"
      })
    ]
  });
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
import { jsx as jsx37, jsxs as jsxs22 } from "react/jsx-runtime";
"use client";
function ToastRegion({
  side = "bottom",
  align = "center",
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsx37(SdkToastRegion, {
    side,
    align,
    className: cn("pointer-events-none fixed z-50 flex max-w-[min(92vw,24rem)] flex-col gap-2 p-4 data-[side=bottom]:bottom-0 data-[side=top]:top-0 data-[align=center]:left-1/2 data-[align=center]:-translate-x-1/2 data-[align=end]:right-0 data-[align=start]:left-0", className),
    ...props,
    children: children ?? (() => /* @__PURE__ */ jsxs22(Toast, {
      children: [
        /* @__PURE__ */ jsxs22("div", {
          className: "min-w-0 flex-1",
          children: [
            /* @__PURE__ */ jsx37(ToastTitle, {}),
            /* @__PURE__ */ jsx37(ToastDescription, {})
          ]
        }),
        /* @__PURE__ */ jsx37(ToastAction, {})
      ]
    }))
  });
}
function Toast({ className, ...props }) {
  return /* @__PURE__ */ jsx37(SdkToast, {
    className: cn("pointer-events-auto flex items-center gap-3 rounded-xl border border-transparent bg-overlay px-3.5 py-2.5 text-[13px] text-ink shadow-overlay data-[type=danger]:border-danger-edge data-[type=danger]:bg-danger-soft data-[type=danger]:text-danger-ink data-[type=error]:border-danger-edge data-[type=error]:bg-danger-soft data-[type=error]:text-danger-ink data-[type=info]:border-info-edge data-[type=info]:bg-info-soft data-[type=info]:text-info-ink data-[type=success]:border-success-edge data-[type=success]:bg-success-soft data-[type=success]:text-success-ink data-[type=warning]:border-warning-edge data-[type=warning]:bg-warning-soft data-[type=warning]:text-warning-ink", className),
    ...props
  });
}
function ToastTitle({ className, ...props }) {
  return /* @__PURE__ */ jsx37(SdkToastTitle, {
    className: cn("text-[13px] font-medium leading-snug tracking-[-0.01em]", className),
    ...props
  });
}
function ToastDescription({ className, ...props }) {
  return /* @__PURE__ */ jsx37(SdkToastDescription, {
    className: cn("mt-0.5 text-xs leading-relaxed text-ink-muted", className),
    ...props
  });
}
function ToastAction({ className, ...props }) {
  return /* @__PURE__ */ jsx37(SdkToastAction, {
    className: cn("inline-flex min-h-7 shrink-0 cursor-pointer items-center justify-center rounded-md border border-transparent bg-primary px-2.5 text-xs font-medium tracking-[-0.01em] text-primary-fg shadow-primary transition-[background-color,scale] duration-150 hover:bg-primary-hover active:scale-(--poetic-press-scale) motion-reduce:active:scale-100", className),
    ...props
  });
}
function ToastClose({ className, children, ...props }) {
  return /* @__PURE__ */ jsx37(SdkToastClose, {
    "aria-label": "Dismiss",
    className: cn("inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-ink-muted transition-colors duration-150 hover:bg-well hover:text-ink", className),
    ...props,
    children: children ?? /* @__PURE__ */ jsx37(Icon, {
      name: "close",
      size: 14
    })
  });
}
var BANNER_TONE_CLASSES = {
  neutral: "border-transparent bg-primary text-primary-fg shadow-overlay",
  success: "border-success-edge bg-success-soft text-success-ink shadow-overlay",
  warning: "border-warning-edge bg-warning-soft text-warning-ink shadow-overlay",
  danger: "border-danger-edge bg-danger-soft text-danger-ink shadow-overlay",
  info: "border-info-edge bg-info-soft text-info-ink shadow-overlay"
};
function StatusBanner({
  tone = "neutral",
  floating = true,
  open = true,
  action,
  className,
  children,
  ...props
}) {
  if (!open)
    return null;
  return /* @__PURE__ */ jsxs22("div", {
    role: "status",
    "aria-live": "polite",
    className: cn("poetic-enter inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-[-0.01em]", floating && "fixed bottom-5 left-1/2 z-50 -translate-x-1/2", BANNER_TONE_CLASSES[tone], className),
    ...props,
    children: [
      /* @__PURE__ */ jsx37("span", {
        className: "truncate",
        children
      }),
      action && /* @__PURE__ */ jsx37("span", {
        className: "shrink-0",
        children: action
      })
    ]
  });
}
// src/components/toggle.tsx
import {
  Toggle as SdkToggle,
  ToggleGroup as SdkToggleGroup,
  ToggleIcon as SdkToggleIcon
} from "@ui-sdk/react/toggle";
import { jsx as jsx38 } from "react/jsx-runtime";
"use client";
function Toggle({ className, ...props }) {
  return /* @__PURE__ */ jsx38(SdkToggle, {
    className: cn("inline-flex min-h-8 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-transparent bg-surface px-2.5 text-xs font-medium tracking-[-0.01em] text-ink-muted shadow-control transition-[color,background-color,box-shadow,scale] duration-200 ease-(--poetic-ease) will-change-[scale] select-none hover:text-ink hover:shadow-control-hover enabled:active:scale-(--poetic-press-scale) enabled:active:duration-75 motion-reduce:active:scale-100 data-pressed:bg-primary data-pressed:text-primary-fg data-pressed:shadow-primary data-disabled:cursor-not-allowed data-disabled:opacity-50", className),
    ...props
  });
}
function ToggleGroup({ className, ...props }) {
  return /* @__PURE__ */ jsx38(SdkToggleGroup, {
    className: cn("inline-flex items-center gap-1.5", className),
    ...props
  });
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
import { jsx as jsx39 } from "react/jsx-runtime";
"use client";
function Toolbar({ className, ...props }) {
  return /* @__PURE__ */ jsx39(SdkToolbar, {
    className: cn("inline-flex flex-wrap items-center gap-1 rounded-lg border border-border bg-surface-subtle p-1 data-[orientation=vertical]:flex-col", className),
    ...props
  });
}
function ToolbarButton({ className, ...props }) {
  return /* @__PURE__ */ jsx39(SdkToolbarButton, {
    className: cn("inline-flex min-h-7 min-w-7 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-transparent bg-transparent px-2 text-xs font-medium tracking-[-0.01em] text-ink-muted transition-[color,background-color,box-shadow,scale] duration-150 ease-(--poetic-ease) select-none hover:bg-well hover:text-ink enabled:active:scale-(--poetic-press-scale) enabled:active:duration-75 motion-reduce:active:scale-100 data-pressed:bg-surface-raised data-pressed:text-ink data-pressed:shadow-control data-disabled:cursor-not-allowed data-disabled:opacity-40", className),
    ...props
  });
}
function ToolbarGroup({ className, ...props }) {
  return /* @__PURE__ */ jsx39(SdkToolbarGroup, {
    className: cn("inline-flex items-center gap-0.5", className),
    ...props
  });
}
function ToolbarLink({ className, ...props }) {
  return /* @__PURE__ */ jsx39(SdkToolbarLink, {
    className: cn("inline-flex min-h-7 items-center gap-1.5 rounded-md px-2 text-xs font-medium text-ink-muted transition-colors duration-150 hover:bg-well hover:text-ink", className),
    ...props
  });
}
function ToolbarInput({ className, ...props }) {
  return /* @__PURE__ */ jsx39(SdkToolbarInput, {
    className: cn("h-7 rounded-md border border-border bg-well px-2 text-xs text-ink placeholder:text-ink-subtle focus:border-border-strong focus:bg-well-focus focus:outline-none", className),
    ...props
  });
}
function ToolbarSeparator({ className, ...props }) {
  return /* @__PURE__ */ jsx39(SdkToolbarSeparator, {
    className: cn("mx-1 h-4 w-px shrink-0 bg-border data-[orientation=horizontal]:my-1 data-[orientation=horizontal]:mx-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full", className),
    ...props
  });
}
function FormattingBar({
  "aria-label": ariaLabel = "Formatting",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx39(Toolbar, {
    "aria-label": ariaLabel,
    className: cn("w-fit bg-well/75 p-0.5 shadow-none", className),
    ...props
  });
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
  createContext as createContext3,
  useCallback as useCallback8,
  useContext as useContext3,
  useEffect as useEffect9,
  useId as useId2,
  useLayoutEffect as useLayoutEffect5,
  useMemo as useMemo3,
  useRef as useRef10,
  useState as useState10
} from "react";
import { jsx as jsx40, jsxs as jsxs23, Fragment as Fragment9 } from "react/jsx-runtime";
"use client";
function TooltipArrow({ className, ...props }) {
  return /* @__PURE__ */ jsx40(SdkTooltipArrow, {
    className: cn(className),
    ...props
  });
}
function TooltipShortcut({ className, ...props }) {
  return /* @__PURE__ */ jsx40(SdkTooltipShortcut, {
    className: cn("ml-1.5 inline-flex items-center font-mono text-[10px] opacity-65", className),
    ...props
  });
}
function TooltipContent({
  className,
  arrow = true,
  sideOffset,
  collisionPadding = 10,
  arrowPadding = 10,
  children,
  ...props
}) {
  const resolvedSideOffset = sideOffset ?? (arrow ? 8 : 6);
  return /* @__PURE__ */ jsx40(SdkTooltipContent, {
    sideOffset: resolvedSideOffset,
    collisionPadding,
    arrowPadding,
    className: cn("isolate z-50 overflow-visible rounded-lg border border-transparent bg-transparent px-2.5 py-1.5 text-[11px] font-medium leading-snug text-primary-fg", className),
    ...props,
    children: typeof children === "function" ? (state) => /* @__PURE__ */ jsxs23(Fragment9, {
      children: [
        /* @__PURE__ */ jsx40(PopupBubble, {
          tone: "tooltip",
          arrow
        }),
        children(state)
      ]
    }) : /* @__PURE__ */ jsxs23(Fragment9, {
      children: [
        /* @__PURE__ */ jsx40(PopupBubble, {
          tone: "tooltip",
          arrow
        }),
        children
      ]
    })
  });
}
var TooltipGroupContext = createContext3(null);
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
  const [controller] = useState10(() => createTooltipController());
  const triggersRef = useRef10(new Set);
  const contentRef = useRef10(null);
  const isOpenRef = useRef10(false);
  const prevPayloadIdRef = useRef10(null);
  const switchTimerRef = useRef10(null);
  const [activePayload, setActivePayload] = useState10(undefined);
  const [switching, setSwitching] = useState10(false);
  const registerTrigger = useCallback8((el) => {
    triggersRef.current.add(el);
  }, []);
  const unregisterTrigger = useCallback8((el) => {
    triggersRef.current.delete(el);
  }, []);
  const groupAnchor = useMemo3(() => {
    if (anchor !== "group")
      return;
    return {
      getBoundingClientRect() {
        let left = Number.POSITIVE_INFINITY;
        let top = Number.POSITIVE_INFINITY;
        let right = Number.NEGATIVE_INFINITY;
        let bottom = Number.NEGATIVE_INFINITY;
        for (const el of triggersRef.current) {
          const r = el.getBoundingClientRect();
          if (r.width === 0 && r.height === 0)
            continue;
          if (r.left < left)
            left = r.left;
          if (r.top < top)
            top = r.top;
          if (r.right > right)
            right = r.right;
          if (r.bottom > bottom)
            bottom = r.bottom;
        }
        if (!Number.isFinite(left)) {
          return {
            left: 0,
            top: 0,
            right: 0,
            bottom: 0,
            width: 0,
            height: 0,
            x: 0,
            y: 0,
            toJSON() {
              return this;
            }
          };
        }
        const width = right - left;
        const height = bottom - top;
        return {
          left,
          top,
          right,
          bottom,
          width,
          height,
          x: left,
          y: top,
          toJSON() {
            return this;
          }
        };
      }
    };
  }, [anchor]);
  const updateGroupArrowPosition = useCallback8(() => {
    if (anchor !== "group")
      return;
    const contentEl = contentRef.current;
    const triggerEl = activePayload?.getTriggerEl();
    if (!contentEl || !triggerEl)
      return;
    const contentRect = contentEl.getBoundingClientRect();
    const triggerRect = triggerEl.getBoundingClientRect();
    if (contentRect.width === 0 && contentRect.height === 0)
      return;
    const resolvedSide = contentEl.getAttribute("data-side") ?? "top";
    const isVertical = resolvedSide === "top" || resolvedSide === "bottom";
    if (isVertical) {
      const target = triggerRect.left + triggerRect.width / 2 - contentRect.left;
      const max = Math.max(arrowPadding, contentRect.width - arrowPadding);
      const clamped = Math.min(Math.max(target, arrowPadding), max);
      contentEl.style.setProperty("--poetic-group-arrow-pos", `${clamped}px`);
    } else {
      const target = triggerRect.top + triggerRect.height / 2 - contentRect.top;
      const max = Math.max(arrowPadding, contentRect.height - arrowPadding);
      const clamped = Math.min(Math.max(target, arrowPadding), max);
      contentEl.style.setProperty("--poetic-group-arrow-pos", `${clamped}px`);
    }
  }, [anchor, activePayload, arrowPadding]);
  useLayoutEffect5(() => {
    if (anchor !== "group" || !activePayload)
      return;
    updateGroupArrowPosition();
    const frame = requestAnimationFrame(updateGroupArrowPosition);
    return () => cancelAnimationFrame(frame);
  }, [anchor, activePayload, updateGroupArrowPosition]);
  useEffect9(() => {
    return () => {
      if (switchTimerRef.current)
        clearTimeout(switchTimerRef.current);
    };
  }, []);
  const ctx = useMemo3(() => ({ controller, registerTrigger, unregisterTrigger }), [controller, registerTrigger, unregisterTrigger]);
  const resolvedSideOffset = sideOffset ?? (arrow ? 8 : 6);
  return /* @__PURE__ */ jsxs23(TooltipGroupContext.Provider, {
    value: ctx,
    children: [
      children,
      /* @__PURE__ */ jsx40(SdkTooltip, {
        controller,
        delay,
        closeDelay,
        disabled,
        onOpenChange: (open) => {
          isOpenRef.current = open;
          if (!open) {
            prevPayloadIdRef.current = null;
            setSwitching(false);
          }
        },
        onPayloadChange: (rawPayload) => {
          const next = rawPayload;
          const prevId = prevPayloadIdRef.current;
          if (isOpenRef.current && prevId && next && next.id !== prevId) {
            setSwitching(true);
            if (switchTimerRef.current)
              clearTimeout(switchTimerRef.current);
            switchTimerRef.current = setTimeout(() => {
              setSwitching(false);
            }, 220);
          } else {
            setSwitching(false);
          }
          prevPayloadIdRef.current = next?.id ?? null;
          setActivePayload(next);
        },
        children: /* @__PURE__ */ jsx40(SdkTooltipContent, {
          ref: contentRef,
          side,
          align,
          sideOffset: resolvedSideOffset,
          ...alignOffset !== undefined ? { alignOffset } : {},
          collisionPadding,
          arrowPadding,
          ...groupAnchor !== undefined ? { anchor: groupAnchor } : {},
          "data-group-arrow": anchor === "group" ? "" : undefined,
          "data-switching": switching ? "" : undefined,
          className: cn("isolate z-50 overflow-visible rounded-lg border border-transparent bg-transparent px-2.5 py-1.5 text-[11px] font-medium leading-snug text-primary-fg", contentClassName),
          children: (state) => {
            const payload = state.payload;
            return /* @__PURE__ */ jsxs23(Fragment9, {
              children: [
                /* @__PURE__ */ jsx40(PopupBubble, {
                  tone: "tooltip",
                  arrow
                }),
                payload ? /* @__PURE__ */ jsxs23(Fragment9, {
                  children: [
                    payload.content,
                    payload.shortcut ? /* @__PURE__ */ jsx40(TooltipShortcut, {
                      shortcut: payload.shortcut
                    }) : null
                  ]
                }) : null
              ]
            });
          }
        })
      })
    ]
  });
}
function TooltipGroupTrigger({
  tooltip,
  shortcut,
  id: explicitId,
  ref,
  ...props
}) {
  const ctx = useContext3(TooltipGroupContext);
  if (!ctx) {
    throw new Error("TooltipGroupTrigger must be used inside a TooltipGroup");
  }
  const generatedId = useId2();
  const id = explicitId ?? generatedId;
  const elRef = useRef10(null);
  const setRef = useCallback8((node) => {
    if (elRef.current && elRef.current !== node) {
      ctx.unregisterTrigger(elRef.current);
    }
    elRef.current = node;
    if (node) {
      ctx.registerTrigger(node);
    }
    if (typeof ref === "function") {
      ref(node);
    } else if (ref && "current" in ref) {
      ref.current = node;
    }
  }, [ctx, ref]);
  useEffect9(() => {
    return () => {
      if (elRef.current) {
        ctx.unregisterTrigger(elRef.current);
        elRef.current = null;
      }
    };
  }, [ctx]);
  const payload = useMemo3(() => ({
    id,
    content: tooltip,
    shortcut,
    getTriggerEl: () => elRef.current
  }), [id, tooltip, shortcut]);
  return /* @__PURE__ */ jsx40(SdkTooltipTrigger, {
    ref: setRef,
    controller: ctx.controller,
    payload,
    ...props
  });
}
// src/components/chip.tsx
import { jsx as jsx41, jsxs as jsxs24 } from "react/jsx-runtime";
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
  const base = cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-[color,background-color,border-color,scale] duration-150 ease-(--poetic-ease) select-none", active ? "border-accent-edge bg-accent-soft text-accent-ink" : "border-border bg-surface text-ink-muted hover:border-border-strong hover:text-ink", className);
  if (onRemove && !onClick) {
    return /* @__PURE__ */ jsxs24("span", {
      className: base,
      children: [
        icon,
        /* @__PURE__ */ jsx41("span", {
          children
        }),
        /* @__PURE__ */ jsx41("button", {
          type: "button",
          "aria-label": removeLabel,
          onClick: onRemove,
          className: "-mr-1 inline-flex size-4 cursor-pointer items-center justify-center rounded-full text-ink-subtle transition-colors hover:bg-well hover:text-ink",
          children: /* @__PURE__ */ jsx41(Icon, {
            name: "close",
            size: 11
          })
        })
      ]
    });
  }
  return /* @__PURE__ */ jsxs24("button", {
    type: "button",
    onClick,
    className: cn(base, "cursor-pointer enabled:active:scale-(--poetic-press-scale)"),
    ...props,
    children: [
      icon,
      /* @__PURE__ */ jsx41("span", {
        children
      })
    ]
  });
}
// src/components/copy-button.tsx
import { useCallback as useCallback9, useEffect as useEffect10, useRef as useRef11, useState as useState11 } from "react";
import { jsx as jsx42, jsxs as jsxs25 } from "react/jsx-runtime";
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
  const [copied, setCopied] = useState11(false);
  const timerRef = useRef11(null);
  useEffect10(() => () => {
    if (timerRef.current)
      clearTimeout(timerRef.current);
  }, []);
  const handleCopy = useCallback9(async () => {
    const text = typeof value === "function" ? await value() : value;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    onCopied?.();
    if (timerRef.current)
      clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), feedbackMs);
  }, [value, feedbackMs, onCopied]);
  if (iconOnly) {
    return /* @__PURE__ */ jsx42(IconButton, {
      type: "button",
      "aria-label": copied ? String(copiedLabel) : String(label),
      onClick: handleCopy,
      className: props.className,
      children: /* @__PURE__ */ jsx42(Icon, {
        name: copied ? "checkmark" : "copy"
      })
    });
  }
  return /* @__PURE__ */ jsxs25(Button, {
    type: "button",
    onClick: handleCopy,
    ...props,
    children: [
      /* @__PURE__ */ jsx42(Icon, {
        name: copied ? "checkmark" : "copy",
        size: 14
      }),
      /* @__PURE__ */ jsx42("span", {
        children: copied ? copiedLabel : label
      })
    ]
  });
}
// src/components/editable-list.tsx
import { jsx as jsx43, jsxs as jsxs26 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsxs26("div", {
    className: cn("flex flex-col gap-2", className),
    children: [
      items.map((item, idx) => /* @__PURE__ */ jsxs26("div", {
        className: cn("flex items-center gap-2", rowClassName),
        children: [
          /* @__PURE__ */ jsx43("div", {
            className: "min-w-0 flex-1",
            children: renderItem(item, idx)
          }),
          onMove && /* @__PURE__ */ jsxs26("div", {
            className: "flex shrink-0 items-center gap-0.5",
            children: [
              /* @__PURE__ */ jsx43(IconButton, {
                type: "button",
                size: "sm",
                "aria-label": "Move up",
                disabled: idx === 0,
                onClick: () => onMove(idx, idx - 1),
                children: /* @__PURE__ */ jsx43(Icon, {
                  name: "chevron-down",
                  size: 14,
                  className: "rotate-180"
                })
              }),
              /* @__PURE__ */ jsx43(IconButton, {
                type: "button",
                size: "sm",
                "aria-label": "Move down",
                disabled: idx === items.length - 1,
                onClick: () => onMove(idx, idx + 1),
                children: /* @__PURE__ */ jsx43(Icon, {
                  name: "chevron-down",
                  size: 14
                })
              })
            ]
          }),
          canRemove && /* @__PURE__ */ jsx43(IconButton, {
            type: "button",
            size: "sm",
            "aria-label": "Remove item",
            onClick: () => onRemove?.(idx),
            children: /* @__PURE__ */ jsx43(Icon, {
              name: "close",
              size: 14
            })
          })
        ]
      }, itemKey ? itemKey(item, idx) : idx)),
      canAdd && onAdd && /* @__PURE__ */ jsxs26(Button, {
        type: "button",
        variant: "ghost",
        size: "sm",
        className: "self-start",
        onClick: onAdd,
        children: [
          /* @__PURE__ */ jsx43(Icon, {
            name: "add",
            size: 14
          }),
          addLabel
        ]
      })
    ]
  });
}
// src/components/modal.tsx
import { jsx as jsx44, jsxs as jsxs27 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsxs27(SdkDialog, {
    open,
    onOpenChange: (next) => {
      if (!next)
        onClose();
    },
    children: [
      /* @__PURE__ */ jsx44(DialogBackdrop, {
        "data-testid": "sheet-backdrop",
        tabIndex: -1,
        className: cn("z-100", backdropClassName)
      }),
      /* @__PURE__ */ jsxs27(DialogContent, {
        "data-testid": testId,
        className: cn("z-101 flex max-h-[86vh] flex-col overflow-hidden p-0", SIZE_CLASSES3[size], className),
        children: [
          title !== undefined && /* @__PURE__ */ jsxs27("div", {
            className: "flex shrink-0 items-center justify-between gap-2 border-b border-border px-4 py-2.5",
            children: [
              /* @__PURE__ */ jsxs27(DialogTitle, {
                className: "flex min-w-0 items-center gap-2 text-[14.5px] font-semibold",
                children: [
                  titleIcon,
                  /* @__PURE__ */ jsx44("span", {
                    className: "truncate",
                    children: title
                  })
                ]
              }),
              /* @__PURE__ */ jsxs27("div", {
                className: "flex shrink-0 items-center gap-1.5",
                children: [
                  headerRight,
                  /* @__PURE__ */ jsx44(IconButton, {
                    type: "button",
                    "aria-label": "Close",
                    "data-testid": closeTestId,
                    className: "-mr-1 text-ink-muted hover:text-ink",
                    onClick: onClose,
                    children: /* @__PURE__ */ jsx44(Icon, {
                      name: "close",
                      size: 14
                    })
                  })
                ]
              })
            ]
          }),
          /* @__PURE__ */ jsx44("div", {
            className: cn("flex min-h-0 flex-1 flex-col overflow-y-auto px-4 py-3.5", bodyClassName),
            children
          }),
          footer && /* @__PURE__ */ jsx44("div", {
            className: "flex shrink-0 items-center justify-end gap-2 border-t border-border px-4 py-2.5",
            children: footer
          })
        ]
      })
    ]
  });
}
// src/components/motion.tsx
import { createContext as createContext4, useContext as useContext4, useEffect as useEffect11, useRef as useRef12, useState as useState12 } from "react";
import { jsx as jsx45 } from "react/jsx-runtime";
"use client";
var ModalOpenCtx = createContext4(true);
function useModalOpen() {
  return useContext4(ModalOpenCtx);
}
function AnimatedModalOutlet({ activeKey, render, exitMs = 190 }) {
  const [renderedKey, setRenderedKey] = useState12(activeKey);
  const [open, setOpen] = useState12(activeKey !== null);
  const timerRef = useRef12(null);
  useEffect11(() => {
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
  return /* @__PURE__ */ jsx45(ModalOpenCtx.Provider, {
    value: open,
    children: render(renderedKey)
  });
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
  return /* @__PURE__ */ jsx45("div", {
    className: cn(STAGE_CLASSES[variant], className),
    ...props
  }, stageKey);
}
// src/components/setting-row.tsx
import { jsx as jsx46, jsxs as jsxs28 } from "react/jsx-runtime";
function SettingSection({ title, description, className, children, ...props }) {
  return /* @__PURE__ */ jsxs28("section", {
    className: cn("flex flex-col gap-2", className),
    ...props,
    children: [
      (title || description) && /* @__PURE__ */ jsxs28("div", {
        className: "px-0.5",
        children: [
          title && /* @__PURE__ */ jsx46("h3", {
            className: "text-[13px] font-semibold tracking-[-0.01em] text-ink",
            children: title
          }),
          description && /* @__PURE__ */ jsx46("p", {
            className: "mt-0.5 text-xs leading-relaxed text-ink-muted",
            children: description
          })
        ]
      }),
      /* @__PURE__ */ jsx46(Card, {
        className: "divide-y divide-border overflow-hidden",
        children
      })
    ]
  });
}
function SettingRow({ title, description, control, className, children, ...props }) {
  return /* @__PURE__ */ jsxs28("div", {
    className: cn("flex items-center justify-between gap-4 px-4 py-3", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs28("div", {
        className: "min-w-0 flex-1",
        children: [
          /* @__PURE__ */ jsx46("div", {
            className: "text-[13.5px] font-medium text-ink",
            children: title
          }),
          description && /* @__PURE__ */ jsx46("div", {
            className: "mt-0.5 text-xs leading-relaxed text-ink-muted",
            children: description
          })
        ]
      }),
      (control ?? children) && /* @__PURE__ */ jsx46("div", {
        className: "flex shrink-0 items-center gap-2",
        children: control ?? children
      })
    ]
  });
}
// src/components/stat-card.tsx
import { jsx as jsx47, jsxs as jsxs29 } from "react/jsx-runtime";
function StatCard({
  label,
  value,
  hint,
  icon,
  variant = "raised",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs29(Card, {
    variant,
    className: cn("flex flex-col gap-1 px-4 py-3", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs29("div", {
        className: "flex items-center justify-between gap-2 text-xs font-medium text-ink-muted",
        children: [
          /* @__PURE__ */ jsx47("span", {
            children: label
          }),
          icon
        ]
      }),
      /* @__PURE__ */ jsx47("div", {
        className: "poetic-data text-2xl font-semibold tracking-[-0.02em] text-ink",
        children: value
      }),
      hint && /* @__PURE__ */ jsx47("div", {
        className: "text-[11.5px] text-ink-subtle",
        children: hint
      })
    ]
  });
}
// src/components/top-bar.tsx
import { forwardRef as forwardRef2 } from "react";
import { jsx as jsx48, jsxs as jsxs30 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsxs30("header", {
    ref,
    "data-slot": "top-bar",
    "data-scrolled": scrolled ? "" : undefined,
    className: cn("relative z-30 w-full shrink-0", sticky && "sticky top-0", className),
    ...props,
    children: [
      blur && /* @__PURE__ */ jsxs30("div", {
        "data-slot": "top-bar-backdrop",
        "aria-hidden": "true",
        className: "pointer-events-none select-none absolute inset-x-0 top-0 -bottom-6 z-0 overflow-hidden",
        children: [
          /* @__PURE__ */ jsx48("div", {
            className: "absolute inset-0 backdrop-blur-[6px]",
            style: { maskImage: SOFT_BLUR_MASK, WebkitMaskImage: SOFT_BLUR_MASK }
          }),
          /* @__PURE__ */ jsx48("div", {
            className: "absolute inset-0 backdrop-blur-[14px]",
            style: { maskImage: STRONG_BLUR_MASK, WebkitMaskImage: STRONG_BLUR_MASK }
          }),
          /* @__PURE__ */ jsx48("div", {
            className: "absolute inset-0",
            style: { background: CANVAS_FADE }
          })
        ]
      }),
      scrolledContent === undefined ? /* @__PURE__ */ jsx48("div", {
        className: cn("relative z-10", ROW_BASE, contentClassName),
        children
      }) : /* @__PURE__ */ jsxs30("div", {
        className: "relative z-10 grid [&>*]:col-start-1 [&>*]:row-start-1",
        children: [
          /* @__PURE__ */ jsx48("div", {
            "data-slot": "top-bar-default",
            "aria-hidden": scrolled || undefined,
            inert: scrolled || undefined,
            className: cn(ROW_BASE, LAYER_TRANSITION, scrolled ? "pointer-events-none opacity-0 -translate-y-1" : "opacity-100 translate-y-0", contentClassName),
            children
          }),
          /* @__PURE__ */ jsx48("div", {
            "data-slot": "top-bar-scrolled",
            "aria-hidden": !scrolled || undefined,
            inert: !scrolled || undefined,
            className: cn(ROW_BASE, LAYER_TRANSITION, scrolled ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-1", contentClassName),
            children: scrolledContent
          })
        ]
      })
    ]
  });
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
  $createMathNode,
  $isMathNode,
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
  DEFAULT_MATH_DELIMITERS,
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
  MathNode,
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
  POETIC_APP_ICON_PATH,
  POETIC_APP_ICON_VIEWBOX,
  POETIC_MARKDOWN_TRANSFORMERS,
  POETIC_MARK_PATH,
  POETIC_MARK_VIEWBOX,
  POETIC_WORDMARK_PATH,
  POETIC_WORDMARK_VIEWBOX,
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
  RichEditor,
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
  SortableTree,
  SplitPane,
  SplitPaneHandle,
  SplitPanePanel,
  StackedProgressBar,
  StatCard,
  StatusBanner,
  Switch,
  SwitchThumb,
  TABLE_TRANSFORMER,
  Tabs,
  TabsIndicator,
  TabsList,
  TabsPanel,
  TabsTab,
  Textarea,
  ThemeToggle,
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
  ToolbarButton,
  ToolbarGroup,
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
  applyPoeticTheme,
  applyPoeticThemePreference,
  avatarInitials,
  avatarToneClass,
  caretRect,
  cn,
  confirm,
  createAlertDialogController,
  createCheckboxController,
  createCheckboxGroupController,
  createCollapsibleController,
  createConfirm,
  createFileInputController,
  createInputController,
  createMathTransformers,
  createMenuController,
  createPoeticMarkdownTransformers,
  createResizableController,
  createSegmentedControlController,
  createTabsController,
  createToaster,
  createToolbarController,
  createTooltipController,
  exportPoeticMarkdown,
  formatFileSize,
  importPoeticMarkdown,
  placeFloating,
  readPoeticTheme,
  readPoeticThemePreference,
  renderTex,
  renderTexToMathML,
  reorderTreeItems,
  stepSpring,
  toast,
  useFieldControl,
  useModalOpen,
  usePoeticTheme
};
