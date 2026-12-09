'use client';
import {
  cn2
} from "./chunk-8f5m16cv.js";
import {
  Icon2,
  Badge2,
  Button2,
  SdkDialog,
  SdkDialogClose,
  SdkDialogTrigger,
  DialogBackdrop2,
  DialogContent2,
  DialogTitle2,
  DialogDescription2,
  Kbd2
} from "./chunk-3crr6570.js";

// src/blocks/helpers.ts
var BLOCK_BACKDROPS = {
  meadow: {
    label: "Poppy meadow",
    backgroundColor: "#5c6b42",
    darkText: false,
    background: [
      "radial-gradient(ellipse 68% 54% at 18% 14%, rgba(196, 214, 228, 0.88) 0%, transparent 62%)",
      "radial-gradient(ellipse 52% 46% at 84% 18%, rgba(154, 186, 206, 0.72) 0%, transparent 58%)",
      "radial-gradient(ellipse 46% 42% at 22% 84%, rgba(214, 96, 54, 0.72) 0%, transparent 58%)",
      "radial-gradient(ellipse 54% 48% at 62% 88%, rgba(232, 186, 74, 0.68) 0%, transparent 62%)",
      "radial-gradient(ellipse 40% 34% at 88% 76%, rgba(194, 78, 46, 0.56) 0%, transparent 56%)",
      "linear-gradient(180deg, #98b2c4 0%, #99ae87 42%, #748447 72%, #596836 100%)"
    ].join(", ")
  },
  coast: {
    label: "Stormy coast",
    backgroundColor: "#3a3330",
    darkText: false,
    background: [
      "radial-gradient(ellipse 64% 48% at 68% 20%, rgba(242, 198, 158, 0.85) 0%, transparent 60%)",
      "radial-gradient(ellipse 56% 42% at 24% 26%, rgba(132, 92, 74, 0.82) 0%, transparent 62%)",
      "radial-gradient(ellipse 52% 38% at 54% 66%, rgba(176, 188, 178, 0.44) 0%, transparent 60%)",
      "radial-gradient(ellipse 48% 40% at 14% 88%, rgba(44, 34, 28, 0.88) 0%, transparent 62%)",
      "radial-gradient(ellipse 48% 38% at 86% 88%, rgba(56, 68, 66, 0.82) 0%, transparent 64%)",
      "linear-gradient(180deg, #7c5c4f 0%, #b9937e 34%, #828b85 66%, #3f4a49 100%)"
    ].join(", ")
  },
  canyon: {
    label: "Warm canyon",
    backgroundColor: "#563c24",
    darkText: false,
    background: [
      "radial-gradient(ellipse 42% 52% at 46% 12%, rgba(146, 178, 206, 0.88) 0%, transparent 60%)",
      "radial-gradient(ellipse 58% 50% at 18% 58%, rgba(148, 92, 46, 0.84) 0%, transparent 64%)",
      "radial-gradient(ellipse 56% 52% at 82% 48%, rgba(112, 68, 34, 0.86) 0%, transparent 64%)",
      "radial-gradient(ellipse 60% 42% at 50% 92%, rgba(54, 38, 24, 0.92) 0%, transparent 68%)",
      "linear-gradient(180deg, #7a6049 0%, #8c5a32 45%, #5a3c22 100%)"
    ].join(", ")
  },
  twilight: {
    label: "Garden twilight",
    backgroundColor: "#3f513b",
    darkText: false,
    background: [
      "radial-gradient(ellipse 54% 44% at 32% 18%, rgba(178, 198, 224, 0.82) 0%, transparent 58%)",
      "radial-gradient(ellipse 48% 44% at 76% 24%, rgba(92, 120, 74, 0.78) 0%, transparent 60%)",
      "radial-gradient(ellipse 44% 38% at 58% 64%, rgba(232, 226, 186, 0.52) 0%, transparent 58%)",
      "radial-gradient(ellipse 52% 44% at 20% 82%, rgba(68, 92, 62, 0.84) 0%, transparent 64%)",
      "linear-gradient(180deg, #8aa0b8 0%, #6b8064 46%, #45563f 100%)"
    ].join(", ")
  },
  harbor: {
    label: "Stone bridge",
    backgroundColor: "#5a6368",
    darkText: false,
    background: [
      "radial-gradient(ellipse 70% 48% at 30% 14%, rgba(214, 222, 232, 0.9) 0%, transparent 62%)",
      "radial-gradient(ellipse 54% 44% at 78% 24%, rgba(196, 182, 158, 0.76) 0%, transparent 58%)",
      "radial-gradient(ellipse 64% 40% at 50% 86%, rgba(86, 102, 92, 0.84) 0%, transparent 64%)",
      "linear-gradient(180deg, #b8c2ce 0%, #99a0a4 44%, #68726c 76%, #4a5452 100%)"
    ].join(", ")
  },
  gallery: {
    label: "Quiet stone",
    backgroundColor: "var(--poetic-well)",
    darkText: true,
    background: "radial-gradient(ellipse 80% 70% at 50% 0%, color-mix(in oklch, var(--poetic-accent) 9%, transparent) 0%, transparent 72%), linear-gradient(180deg, var(--poetic-well) 0%, var(--poetic-surface-subtle) 100%)"
  },
  paper: {
    label: "Clean paper",
    backgroundColor: "var(--poetic-surface-subtle)",
    darkText: true,
    background: "linear-gradient(180deg, var(--poetic-surface-subtle) 0%, var(--poetic-well) 100%)"
  }
};
function computeBenchmarkBars(entries, unit = "") {
  const max = entries.reduce((acc, item) => item.value > acc ? item.value : acc, 0);
  return entries.map((item) => {
    const rawPercent = max > 0 ? Math.max(0, item.value) / max * 100 : 0;
    const widthPercent = item.value > 0 ? Math.max(4, Math.min(100, Math.round(rawPercent * 10) / 10)) : 0;
    const formattedValue = item.formattedValue ?? (unit ? `${item.value.toLocaleString("en-US")} ${unit}` : item.value.toLocaleString("en-US"));
    return {
      label: item.label,
      value: item.value,
      formattedValue,
      widthPercent,
      highlight: Boolean(item.highlight),
      note: item.note
    };
  });
}
var STATUS_LABELS = {
  yes: "Yes",
  partial: "Partly",
  no: "No",
  unknown: "Unknown"
};
function resolveComparisonCell(value) {
  if (typeof value === "string") {
    return {
      kind: "status",
      status: value,
      text: STATUS_LABELS[value],
      tone: value === "yes" ? "accent" : value === "no" ? "muted" : "default"
    };
  }
  if ("status" in value) {
    return {
      kind: "status",
      status: value.status,
      text: value.label ?? STATUS_LABELS[value.status],
      tone: value.status === "yes" ? "accent" : value.status === "no" ? "muted" : "default"
    };
  }
  return {
    kind: "text",
    text: value.text,
    tone: value.tone ?? "default"
  };
}
function clampCarouselIndex(current, delta, count) {
  if (count <= 0)
    return 0;
  return Math.max(0, Math.min(count - 1, current + delta));
}

// src/blocks/primitives.tsx
import { useState } from "react";
import { jsxDEV } from "react/jsx-dev-runtime";
"use client";
var SURFACE_CLASSES = {
  canvas: "bg-canvas",
  well: "bg-well",
  subtle: "bg-surface-subtle"
};
var TITLE_SIZE_CLASSES = {
  editorial: "text-[18px] leading-[1.35] font-medium tracking-[-0.014em] text-ink sm:text-[20px]",
  feature: "text-[24px] leading-[1.15] font-semibold tracking-[-0.025em] text-ink sm:text-[28px]",
  display: "poetic-editorial text-[26px] leading-[1.15] tracking-[-0.026em] text-ink sm:text-[32px]"
};
function BlockSection({
  id,
  kicker,
  title,
  titleSize = "editorial",
  subtitle,
  headerEnd,
  align = "start",
  surface = "canvas",
  compact = false,
  className,
  innerClassName,
  children
}) {
  const hasHeader = Boolean(kicker || title || subtitle || headerEnd);
  return /* @__PURE__ */ jsxDEV("section", {
    id,
    className: cn2("w-full scroll-mt-20", SURFACE_CLASSES[surface], compact ? "py-12 sm:py-16" : "py-16 sm:py-24", className),
    children: /* @__PURE__ */ jsxDEV("div", {
      className: cn2("mx-auto w-full max-w-[1200px] px-5 sm:px-8", innerClassName),
      children: [
        hasHeader && /* @__PURE__ */ jsxDEV("header", {
          className: cn2("mb-8 flex flex-col gap-4 sm:mb-9", align === "center" ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between sm:gap-8"),
          children: [
            /* @__PURE__ */ jsxDEV("div", {
              className: cn2("flex max-w-[560px] flex-col gap-3", align === "center" ? "items-center" : "items-start"),
              children: [
                kicker && /* @__PURE__ */ jsxDEV("span", {
                  className: "poetic-kicker",
                  children: kicker
                }, undefined, false, undefined, this),
                title && /* @__PURE__ */ jsxDEV("h2", {
                  className: TITLE_SIZE_CLASSES[titleSize],
                  children: title
                }, undefined, false, undefined, this),
                subtitle && /* @__PURE__ */ jsxDEV("p", {
                  className: "-mt-1 text-[14px] leading-[1.5] text-ink-muted",
                  children: subtitle
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            headerEnd && /* @__PURE__ */ jsxDEV("div", {
              className: "shrink-0",
              children: headerEnd
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        children
      ]
    }, undefined, true, undefined, this)
  }, undefined, false, undefined, this);
}
var FRAME_PADDING = {
  none: "p-0",
  sm: "p-3 sm:p-4",
  md: "p-5 sm:p-8",
  lg: "p-6 sm:p-10 lg:p-12"
};
var FRAME_RADIUS = {
  lg: "rounded-[18px]",
  xl: "rounded-[22px]",
  "2xl": "rounded-[26px]"
};
function BackdropFrame({
  backdrop = "meadow",
  imageSrc,
  imageAlt = "",
  backdropNode,
  padding = "md",
  rounded = "xl",
  className,
  contentClassName,
  children
}) {
  const preset = BLOCK_BACKDROPS[backdrop];
  const isFlatLight = preset.darkText && !imageSrc && !backdropNode;
  const style = imageSrc ? undefined : {
    backgroundColor: preset.backgroundColor,
    backgroundImage: preset.background
  };
  return /* @__PURE__ */ jsxDEV("div", {
    style,
    className: cn2("relative isolate overflow-hidden", isFlatLight && "border border-border", FRAME_RADIUS[rounded], className),
    children: [
      imageSrc && /* @__PURE__ */ jsxDEV("img", {
        src: imageSrc,
        alt: imageAlt,
        className: "pointer-events-none absolute inset-0 h-full w-full object-cover",
        loading: "lazy"
      }, undefined, false, undefined, this),
      backdropNode && /* @__PURE__ */ jsxDEV("div", {
        className: "pointer-events-none absolute inset-0 overflow-hidden",
        children: backdropNode
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV("div", {
        className: cn2("relative z-10", FRAME_PADDING[padding], contentClassName),
        children
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
var DEFAULT_ITEMS = [
  { id: "home", label: "Typography", badge: "T", active: true },
  { id: "arena", label: "Are.na", badge: "A" },
  { id: "figma", label: "Figma", badge: "F" },
  { id: "linear", label: "Linear", badge: "L" },
  { id: "notes", label: "Notes", badge: "N", dimmed: true }
];
var DEFAULT_PINS = ["G", "F", "N"];
var SPACE_TINTS = [
  { id: "slate", tint: "#dfe8f5", dot: "#a8c2e6" },
  { id: "rose", tint: "#f3e0e3", dot: "#e4b3bc" },
  { id: "sage", tint: "#dcefdf", dot: "#a9d6b2" }
];
function TrafficLights({ vertical = false }) {
  return /* @__PURE__ */ jsxDEV("span", {
    className: cn2("inline-flex items-center gap-[5px]", vertical && "flex-col"),
    "aria-hidden": "true",
    children: [
      /* @__PURE__ */ jsxDEV("span", {
        className: "h-[9px] w-[9px] rounded-full bg-[#ff5f57] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]"
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV("span", {
        className: "h-[9px] w-[9px] rounded-full bg-[#febc2e] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]"
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV("span", {
        className: "h-[9px] w-[9px] rounded-full bg-[#28c840] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]"
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
function SkeletonLines({ count = 5 }) {
  const widths = ["w-full", "w-[94%]", "w-[82%]", "w-[97%]", "w-[64%]", "w-[89%]", "w-[72%]"];
  return /* @__PURE__ */ jsxDEV("div", {
    className: "space-y-2.5",
    children: Array.from({ length: count }, (_, i) => /* @__PURE__ */ jsxDEV("div", {
      className: cn2("h-[7px] rounded-full bg-black/[0.065]", widths[i % widths.length], i === 3 && "mt-4")
    }, i, false, undefined, this))
  }, undefined, false, undefined, this);
}
function WindowMockup({
  title = "Typography",
  subtitle,
  secondaryTitle = "Notes",
  layout = "sidebar",
  chromeTint,
  items = DEFAULT_ITEMS,
  pins = DEFAULT_PINS,
  lines = 5,
  bleed = false,
  showSpaceDots = true,
  footerSlot,
  className,
  children
}) {
  const [spaceIdx, setSpaceIdx] = useState(0);
  const resolvedTint = chromeTint ?? SPACE_TINTS[spaceIdx]?.tint ?? "#dfe8f5";
  const windowShellClass = cn2("relative overflow-hidden text-[#171717] transition-[background-color] duration-500 ease-(--poetic-ease)", bleed ? "rounded-tl-[12px] rounded-tr-none rounded-b-none shadow-[0_20px_50px_-24px_rgba(0,0,0,0.45)]" : "rounded-[14px] shadow-[0_36px_80px_-36px_rgba(0,0,0,0.52),0_0_0_1px_rgba(0,0,0,0.06)]");
  if (layout === "reader") {
    return /* @__PURE__ */ jsxDEV("div", {
      className: cn2(windowShellClass, "bg-white p-6 sm:p-8", className),
      children: [
        /* @__PURE__ */ jsxDEV("div", {
          className: "mx-auto max-w-md space-y-4",
          children: [
            /* @__PURE__ */ jsxDEV("div", {
              className: "space-y-1",
              children: [
                subtitle && /* @__PURE__ */ jsxDEV("p", {
                  className: "font-mono text-[10px] tracking-[0.04em] text-black/40",
                  children: subtitle
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("h3", {
                  className: "text-[22px] leading-[1.12] font-normal tracking-[-0.015em] text-[#171717] sm:text-[26px]",
                  style: { fontFamily: 'Georgia, "Times New Roman", serif' },
                  children: title
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            children ?? /* @__PURE__ */ jsxDEV(SkeletonLines, {
              count: lines
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        footerSlot
      ]
    }, undefined, true, undefined, this);
  }
  if (layout === "split") {
    return /* @__PURE__ */ jsxDEV("div", {
      style: { backgroundColor: resolvedTint },
      className: cn2(windowShellClass, "flex flex-col p-[7px]", className),
      children: [
        /* @__PURE__ */ jsxDEV("div", {
          className: "flex items-center gap-2 px-2 pt-1 pb-2",
          children: /* @__PURE__ */ jsxDEV(TrafficLights, {}, undefined, false, undefined, this)
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV("div", {
          className: "grid flex-1 grid-cols-2 gap-[6px]",
          children: [
            /* @__PURE__ */ jsxDEV("div", {
              className: "rounded-[9px] bg-white p-4 sm:p-5",
              children: [
                /* @__PURE__ */ jsxDEV("h3", {
                  className: "text-[16px] leading-[1.15] font-normal text-[#171717] sm:text-[19px]",
                  style: { fontFamily: 'Georgia, "Times New Roman", serif' },
                  children: title
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("div", {
                  className: "mt-3.5",
                  children: children ?? /* @__PURE__ */ jsxDEV(SkeletonLines, {
                    count: Math.min(lines, 4)
                  }, undefined, false, undefined, this)
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "rounded-[9px] bg-white p-4 sm:p-5",
              children: [
                /* @__PURE__ */ jsxDEV("h3", {
                  className: "text-[16px] leading-[1.15] font-normal text-[#171717] sm:text-[19px]",
                  style: { fontFamily: 'Georgia, "Times New Roman", serif' },
                  children: secondaryTitle
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("div", {
                  className: "mt-3.5",
                  children: /* @__PURE__ */ jsxDEV(SkeletonLines, {
                    count: Math.max(3, Math.min(lines, 4) - 1)
                  }, undefined, false, undefined, this)
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        footerSlot
      ]
    }, undefined, true, undefined, this);
  }
  const isTopTabs = layout === "top-tabs";
  const isIcons = layout === "icons";
  const chromeStyle = { backgroundColor: resolvedTint };
  return /* @__PURE__ */ jsxDEV("div", {
    style: chromeStyle,
    className: cn2(windowShellClass, "flex", isTopTabs ? "flex-col" : "flex-row", className),
    children: [
      isTopTabs ? /* @__PURE__ */ jsxDEV("div", {
        className: "flex items-center gap-3 px-3.5 py-2",
        children: [
          /* @__PURE__ */ jsxDEV(TrafficLights, {}, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV("div", {
            className: "flex min-w-0 flex-1 items-center gap-1 overflow-hidden",
            children: items.slice(0, 4).map((item) => /* @__PURE__ */ jsxDEV("span", {
              className: cn2("inline-flex h-[26px] items-center gap-1.5 truncate rounded-[8px] px-2.5 text-[11.5px] transition-colors", item.active ? "bg-white/88 font-medium text-[#171717]" : "text-[#171717]/58", item.dimmed && "opacity-45"),
              children: [
                item.badge && /* @__PURE__ */ jsxDEV("span", {
                  className: "inline-flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-[4px] bg-black/[0.07] text-[9px] font-semibold text-[#171717]/75",
                  children: item.badge
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("span", {
                  className: "truncate",
                  children: item.label
                }, undefined, false, undefined, this)
              ]
            }, item.id, true, undefined, this))
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this) : /* @__PURE__ */ jsxDEV("aside", {
        className: cn2("flex shrink-0 flex-col transition-[width] duration-300 ease-(--poetic-liquid-ease)", isIcons ? "w-[46px] items-center px-1.5 py-3" : "w-[156px] px-2.5 py-3 sm:w-[176px]"),
        children: [
          /* @__PURE__ */ jsxDEV("div", {
            className: cn2("mb-3", isIcons ? "px-0" : "px-1.5"),
            children: /* @__PURE__ */ jsxDEV(TrafficLights, {
              vertical: isIcons
            }, undefined, false, undefined, this)
          }, undefined, false, undefined, this),
          pins.length > 0 && /* @__PURE__ */ jsxDEV("div", {
            className: cn2("mb-2.5 grid gap-[5px]", isIcons ? "grid-cols-1" : "grid-cols-3"),
            children: pins.slice(0, isIcons ? 2 : 3).map((pin) => /* @__PURE__ */ jsxDEV("span", {
              className: cn2("grid place-items-center rounded-[8px] bg-black/[0.048] text-[10px] font-semibold text-[#171717]/65", isIcons ? "h-[30px] w-[30px]" : "h-[30px]"),
              children: pin
            }, pin, false, undefined, this))
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV("ul", {
            className: "flex w-full flex-col gap-[2px]",
            children: items.map((item) => /* @__PURE__ */ jsxDEV("li", {
              className: cn2("flex items-center gap-2 rounded-[8px] text-[11.5px] transition-colors", isIcons ? "mx-auto h-[30px] w-[30px] justify-center" : "h-[28px] px-2", item.active ? "bg-white/88 font-medium text-[#171717]" : "text-[#171717]/58", item.dimmed && "opacity-45"),
              children: [
                /* @__PURE__ */ jsxDEV("span", {
                  className: "inline-flex h-[16px] w-[16px] shrink-0 items-center justify-center rounded-[4px] bg-black/[0.07] text-[9px] font-semibold text-[#171717]/75",
                  children: item.badge ?? item.label.slice(0, 1).toUpperCase()
                }, undefined, false, undefined, this),
                !isIcons && /* @__PURE__ */ jsxDEV("span", {
                  className: "truncate",
                  children: item.label
                }, undefined, false, undefined, this)
              ]
            }, item.id, true, undefined, this))
          }, undefined, false, undefined, this),
          !isIcons && showSpaceDots && !chromeTint && /* @__PURE__ */ jsxDEV("div", {
            className: "mt-auto flex items-center gap-1.5 pt-4 pl-1.5",
            children: SPACE_TINTS.map((space, idx) => /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              "aria-label": `Switch to ${space.id} space`,
              onClick: () => setSpaceIdx(idx),
              className: "grid h-4 w-4 cursor-pointer place-items-center rounded-full",
              children: /* @__PURE__ */ jsxDEV("span", {
                style: { backgroundColor: space.dot },
                className: cn2("h-2.5 w-2.5 rounded-full transition-transform duration-200", idx === spaceIdx ? "scale-125 ring-1 ring-inset ring-black/45" : "ring-1 ring-inset ring-black/18 hover:scale-110")
              }, undefined, false, undefined, this)
            }, space.id, false, undefined, this))
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this),
      /* @__PURE__ */ jsxDEV("div", {
        className: cn2("min-w-0 flex-1 bg-white p-5 sm:p-7", bleed ? "mt-[7px] ml-[2px] rounded-tl-[10px]" : isTopTabs ? "mx-[7px] mb-[7px] rounded-[10px]" : "my-[7px] mr-[7px] rounded-[10px]"),
        children: /* @__PURE__ */ jsxDEV("div", {
          className: "max-w-lg space-y-4",
          children: [
            /* @__PURE__ */ jsxDEV("div", {
              className: "space-y-1",
              children: [
                subtitle && /* @__PURE__ */ jsxDEV("p", {
                  className: "font-mono text-[10px] tracking-[0.04em] text-black/40",
                  children: subtitle
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("h3", {
                  className: "text-[20px] leading-[1.12] font-normal tracking-[-0.015em] text-[#171717] sm:text-[24px]",
                  style: { fontFamily: 'Georgia, "Times New Roman", serif' },
                  children: title
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            children ?? /* @__PURE__ */ jsxDEV(SkeletonLines, {
              count: lines
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this)
      }, undefined, false, undefined, this),
      footerSlot
    ]
  }, undefined, true, undefined, this);
}

// src/blocks/benchmark-grid.tsx
import { jsxDEV as jsxDEV2 } from "react/jsx-dev-runtime";
"use client";
function BenchmarkGrid({
  id,
  kicker,
  title,
  subtitle,
  methodology,
  series,
  backdrop,
  imageSrc,
  surface = "subtle",
  className
}) {
  const hasPaintBand = Boolean(imageSrc || backdrop);
  const preset = backdrop ? BLOCK_BACKDROPS[backdrop] : undefined;
  const gridColsClass = series.length === 1 ? "grid-cols-1" : series.length === 2 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
  const chartCard = /* @__PURE__ */ jsxDEV2("div", {
    className: cn2("grid gap-7 rounded-[22px] p-6 sm:gap-x-11 sm:px-9 sm:py-8", gridColsClass, hasPaintBand ? "bg-white/94 text-[#0b0b0b] backdrop-blur-[16px] backdrop-saturate-125" : "bg-surface text-ink"),
    children: series.map((chart) => {
      const bars = computeBenchmarkBars(chart.entries, chart.unit);
      return /* @__PURE__ */ jsxDEV2("div", {
        className: "min-w-0",
        children: [
          /* @__PURE__ */ jsxDEV2("div", {
            className: "mb-3 space-y-0.5",
            children: [
              /* @__PURE__ */ jsxDEV2("h3", {
                className: cn2("flex items-center gap-1.5 text-[13px] font-medium tracking-[-0.01em]", hasPaintBand ? "text-[#0b0b0b]" : "text-ink"),
                children: [
                  chart.icon && /* @__PURE__ */ jsxDEV2("span", {
                    className: "inline-flex shrink-0",
                    children: chart.icon
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV2("span", {
                    children: chart.title
                  }, undefined, false, undefined, this)
                ]
              }, undefined, true, undefined, this),
              chart.subtitle && /* @__PURE__ */ jsxDEV2("p", {
                className: cn2("text-[12px]", hasPaintBand ? "text-black/52" : "text-ink-subtle"),
                children: chart.subtitle
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this),
          /* @__PURE__ */ jsxDEV2("ol", {
            className: "flex flex-col",
            children: bars.map((bar) => /* @__PURE__ */ jsxDEV2("li", {
              className: "grid h-[27px] grid-cols-[58px_minmax(0,1fr)_68px] items-center gap-2.5 text-[12px]",
              children: [
                /* @__PURE__ */ jsxDEV2("span", {
                  className: cn2("truncate", bar.highlight ? hasPaintBand ? "font-medium text-[#0b0b0b]" : "font-medium text-ink" : hasPaintBand ? "text-black/52" : "text-ink-muted"),
                  children: bar.label
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV2("span", {
                  className: cn2("block h-[8px] w-full overflow-hidden rounded-[5px]", hasPaintBand ? "bg-black/[0.06]" : "bg-ink/[0.06]"),
                  children: /* @__PURE__ */ jsxDEV2("span", {
                    style: { width: `${bar.widthPercent}%` },
                    className: cn2("block h-full rounded-[5px] transition-[width] duration-700 ease-(--poetic-ease)", bar.highlight ? hasPaintBand ? "bg-[#111111]" : "bg-ink" : hasPaintBand ? "bg-black/[0.15]" : "bg-ink/18")
                  }, undefined, false, undefined, this)
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV2("span", {
                  className: cn2("poetic-data text-right whitespace-nowrap", bar.highlight ? hasPaintBand ? "font-medium text-[#0b0b0b]" : "font-medium text-ink" : hasPaintBand ? "text-black/52" : "text-ink-muted"),
                  children: bar.formattedValue
                }, undefined, false, undefined, this)
              ]
            }, bar.label, true, undefined, this))
          }, undefined, false, undefined, this)
        ]
      }, chart.id, true, undefined, this);
    })
  }, undefined, false, undefined, this);
  if (hasPaintBand) {
    const bandStyle = !imageSrc && preset ? {
      backgroundColor: preset.backgroundColor,
      backgroundImage: preset.background
    } : undefined;
    return /* @__PURE__ */ jsxDEV2("section", {
      id,
      style: bandStyle,
      className: cn2("relative isolate w-full scroll-mt-20 overflow-hidden bg-[#9aa6a8] py-16 sm:py-24", className),
      children: [
        imageSrc && /* @__PURE__ */ jsxDEV2("img", {
          src: imageSrc,
          alt: "",
          loading: "lazy",
          className: "pointer-events-none absolute inset-0 -z-10 h-full w-full scale-[1.06] object-cover"
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV2("div", {
          className: "relative mx-auto flex w-full max-w-[1200px] flex-col gap-7 px-5 sm:gap-9 sm:px-8",
          children: [
            /* @__PURE__ */ jsxDEV2("header", {
              className: "flex flex-col justify-between gap-4 rounded-[22px] bg-white/92 p-5 text-[#0b0b0b] backdrop-blur-[16px] backdrop-saturate-125 sm:flex-row sm:items-end sm:gap-8 sm:px-6 sm:py-5",
              children: [
                /* @__PURE__ */ jsxDEV2("div", {
                  className: "flex flex-col items-start gap-3",
                  children: [
                    kicker && /* @__PURE__ */ jsxDEV2("span", {
                      className: "inline-flex w-fit items-center gap-1.5 rounded-[6px] bg-[#f5f5f4] px-2.5 py-1 text-[12px] font-medium text-black/55",
                      children: kicker
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV2("h2", {
                      className: "text-[18px] leading-[1.35] font-medium tracking-[-0.014em] text-[#0b0b0b] sm:text-[20px]",
                      children: title
                    }, undefined, false, undefined, this),
                    subtitle && /* @__PURE__ */ jsxDEV2("p", {
                      className: "-mt-1 text-[13.5px] leading-[1.5] text-black/55",
                      children: subtitle
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                methodology && /* @__PURE__ */ jsxDEV2("p", {
                  className: "max-w-[34em] text-[13px] leading-[1.55] text-black/52 sm:text-right",
                  children: methodology
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            chartCard
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }
  return /* @__PURE__ */ jsxDEV2(BlockSection, {
    id,
    kicker,
    title,
    titleSize: "editorial",
    subtitle,
    surface,
    className,
    headerEnd: methodology ? /* @__PURE__ */ jsxDEV2("p", {
      className: "max-w-[34em] text-[13px] leading-[1.55] text-ink-muted sm:text-right",
      children: methodology
    }, undefined, false, undefined, this) : undefined,
    children: chartCard
  }, undefined, false, undefined, this);
}
// src/blocks/comparison-matrix.tsx
import { jsxDEV as jsxDEV3, Fragment } from "react/jsx-dev-runtime";
"use client";
function StatusGlyph({ status, small = false }) {
  const sizeClass = small ? "h-4 w-4" : "h-5 w-5";
  if (status === "yes") {
    return /* @__PURE__ */ jsxDEV3("span", {
      "aria-hidden": "true",
      className: cn2("inline-flex shrink-0 items-center justify-center rounded-full bg-success-soft text-success-ink", sizeClass),
      children: /* @__PURE__ */ jsxDEV3(Icon2, {
        name: "checkmark",
        size: small ? 10 : 12
      }, undefined, false, undefined, this)
    }, undefined, false, undefined, this);
  }
  if (status === "partial") {
    return /* @__PURE__ */ jsxDEV3("span", {
      "aria-hidden": "true",
      className: cn2("inline-flex shrink-0 items-center justify-center rounded-full bg-warning-soft text-warning-ink", sizeClass),
      children: /* @__PURE__ */ jsxDEV3(Icon2, {
        name: "minus",
        size: small ? 10 : 11
      }, undefined, false, undefined, this)
    }, undefined, false, undefined, this);
  }
  if (status === "no") {
    return /* @__PURE__ */ jsxDEV3("span", {
      "aria-hidden": "true",
      className: cn2("inline-flex shrink-0 items-center justify-center rounded-full bg-well text-ink-subtle", sizeClass),
      children: /* @__PURE__ */ jsxDEV3(Icon2, {
        name: "close",
        size: small ? 9 : 10
      }, undefined, false, undefined, this)
    }, undefined, false, undefined, this);
  }
  return /* @__PURE__ */ jsxDEV3("span", {
    "aria-hidden": "true",
    className: cn2("inline-flex shrink-0 items-center justify-center rounded-full bg-well font-mono text-[10px] font-medium text-ink-subtle", sizeClass),
    children: "?"
  }, undefined, false, undefined, this);
}
function ComparisonMatrix({
  id,
  kicker,
  title,
  subtitle,
  methodLink,
  columns,
  groups,
  showLegend = true,
  surface = "canvas",
  className
}) {
  const flatRows = [];
  let runningIndex = 0;
  const totalRows = groups.reduce((acc, g) => acc + g.rows.length, 0);
  for (const group of groups) {
    if (group.label) {
      flatRows.push({ kind: "group", id: group.id, label: group.label });
    }
    for (const row of group.rows) {
      runningIndex += 1;
      flatRows.push({
        kind: "row",
        row,
        rowIndex: runningIndex,
        isLast: runningIndex === totalRows
      });
    }
  }
  return /* @__PURE__ */ jsxDEV3(BlockSection, {
    id,
    kicker,
    title,
    titleSize: "editorial",
    subtitle,
    surface,
    className,
    headerEnd: showLegend || methodLink ? /* @__PURE__ */ jsxDEV3("div", {
      className: "flex flex-wrap items-center gap-1.5 text-[12px] text-ink-muted",
      children: [
        showLegend && /* @__PURE__ */ jsxDEV3(Fragment, {
          children: [
            /* @__PURE__ */ jsxDEV3("span", {
              className: "inline-flex h-7 items-center gap-1.5 rounded-[8px] bg-well pr-2.5 pl-1.5",
              children: [
                /* @__PURE__ */ jsxDEV3(StatusGlyph, {
                  status: "yes",
                  small: true
                }, undefined, false, undefined, this),
                " Yes"
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV3("span", {
              className: "inline-flex h-7 items-center gap-1.5 rounded-[8px] bg-well pr-2.5 pl-1.5",
              children: [
                /* @__PURE__ */ jsxDEV3(StatusGlyph, {
                  status: "partial",
                  small: true
                }, undefined, false, undefined, this),
                " Partly"
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV3("span", {
              className: "inline-flex h-7 items-center gap-1.5 rounded-[8px] bg-well pr-2.5 pl-1.5",
              children: [
                /* @__PURE__ */ jsxDEV3(StatusGlyph, {
                  status: "no",
                  small: true
                }, undefined, false, undefined, this),
                " No"
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        methodLink && /* @__PURE__ */ jsxDEV3("a", {
          href: methodLink.href,
          className: "inline-flex h-7 items-center gap-1 rounded-[8px] bg-well px-2.5 font-medium text-ink transition-colors hover:bg-well-strong",
          children: [
            methodLink.label,
            /* @__PURE__ */ jsxDEV3(Icon2, {
              name: "forward-chevron",
              size: 12
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this) : undefined,
    children: /* @__PURE__ */ jsxDEV3("div", {
      className: "overflow-x-auto overscroll-x-contain rounded-[22px] bg-surface p-2 sm:p-3",
      children: /* @__PURE__ */ jsxDEV3("table", {
        className: "w-full min-w-[620px] border-separate border-spacing-0 text-left text-[13px]",
        children: [
          /* @__PURE__ */ jsxDEV3("thead", {
            children: /* @__PURE__ */ jsxDEV3("tr", {
              children: [
                /* @__PURE__ */ jsxDEV3("th", {
                  scope: "col",
                  className: "sticky left-0 z-10 w-[200px] min-w-[200px] bg-surface px-3.5 pt-4 pb-3 text-[12.5px] font-normal text-ink-muted",
                  children: "Compare"
                }, undefined, false, undefined, this),
                columns.map((col) => /* @__PURE__ */ jsxDEV3("th", {
                  scope: "col",
                  className: cn2("min-w-[132px] px-3.5 pt-4 pb-3 text-[12.5px] font-medium whitespace-nowrap text-ink", col.highlight && "min-w-[164px] rounded-t-[14px] bg-accent-soft/55"),
                  children: /* @__PURE__ */ jsxDEV3("span", {
                    className: "inline-flex items-center gap-1.5",
                    children: [
                      /* @__PURE__ */ jsxDEV3("span", {
                        children: col.label
                      }, undefined, false, undefined, this),
                      col.badge && /* @__PURE__ */ jsxDEV3("span", {
                        className: "rounded-full bg-ink/[0.06] px-1.5 py-0.5 text-[10.5px] font-medium text-ink-muted",
                        children: col.badge
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this)
                }, col.id, false, undefined, this))
              ]
            }, undefined, true, undefined, this)
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV3("tbody", {
            children: flatRows.map((entry) => {
              if (entry.kind === "group") {
                return /* @__PURE__ */ jsxDEV3("tr", {
                  children: [
                    /* @__PURE__ */ jsxDEV3("th", {
                      scope: "colgroup",
                      className: "sticky left-0 z-10 bg-surface px-3.5 pt-5 pb-2 text-[11px] font-medium tracking-[0.04em] text-ink-subtle uppercase",
                      children: entry.label
                    }, undefined, false, undefined, this),
                    columns.map((col) => /* @__PURE__ */ jsxDEV3("td", {
                      className: cn2("bg-surface pt-5 pb-2", col.highlight && "bg-accent-soft/55")
                    }, col.id, false, undefined, this))
                  ]
                }, `group-${entry.id}`, true, undefined, this);
              }
              const { row, rowIndex, isLast } = entry;
              const isZebra = rowIndex % 2 === 1;
              const rowBg = isZebra ? "bg-surface-subtle/75" : "bg-surface";
              return /* @__PURE__ */ jsxDEV3("tr", {
                className: "group",
                children: [
                  /* @__PURE__ */ jsxDEV3("th", {
                    scope: "row",
                    className: cn2("sticky left-0 z-10 px-3.5 py-3.5 align-top font-normal text-ink-muted transition-colors", rowBg, isZebra && "rounded-l-[10px]"),
                    children: [
                      /* @__PURE__ */ jsxDEV3("div", {
                        children: row.label
                      }, undefined, false, undefined, this),
                      row.note && /* @__PURE__ */ jsxDEV3("div", {
                        className: "mt-0.5 text-[11.5px] leading-[1.35] text-ink-subtle",
                        children: row.note
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this),
                  columns.map((col, colIdx) => {
                    const raw = row.cells[col.id];
                    const cell = raw ? resolveComparisonCell(raw) : resolveComparisonCell("unknown");
                    const isLastCol = colIdx === columns.length - 1;
                    return /* @__PURE__ */ jsxDEV3("td", {
                      className: cn2("poetic-data px-3.5 py-3.5 align-middle transition-colors", col.highlight ? "bg-accent-soft/55" : rowBg, col.highlight && isLast && "rounded-b-[14px]", !col.highlight && isZebra && isLastCol && "rounded-r-[10px]"),
                      children: cell.kind === "status" && cell.status ? /* @__PURE__ */ jsxDEV3("span", {
                        className: "inline-flex items-center gap-2",
                        children: [
                          /* @__PURE__ */ jsxDEV3(StatusGlyph, {
                            status: cell.status
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV3("span", {
                            className: "sr-only",
                            children: cell.text
                          }, undefined, false, undefined, this)
                        ]
                      }, undefined, true, undefined, this) : /* @__PURE__ */ jsxDEV3("span", {
                        className: cn2(cell.tone === "accent" && "font-medium text-ink", cell.tone === "muted" && "text-ink-subtle", cell.tone === "default" && "text-ink-muted"),
                        children: cell.text
                      }, undefined, false, undefined, this)
                    }, col.id, false, undefined, this);
                  })
                ]
              }, row.id, true, undefined, this);
            })
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this)
    }, undefined, false, undefined, this)
  }, undefined, false, undefined, this);
}
// src/blocks/download-modal.tsx
import { useState as useState2 } from "react";
import { jsxDEV as jsxDEV4 } from "react/jsx-dev-runtime";
"use client";
function DownloadModal({
  open,
  defaultOpen,
  onOpenChange,
  trigger,
  backdrop = "harbor",
  imageSrc,
  backdropNode,
  appIcon,
  lead,
  description,
  emailPlaceholder = "you@example.com",
  finePrint,
  primaryLabel = "Download",
  skipLabel = "Download without email",
  onDownload,
  onSkip,
  className
}) {
  const [email, setEmail] = useState2("");
  const [busy, setBusy] = useState2(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (busy)
      return;
    setBusy(true);
    try {
      await onDownload?.(email.trim() || undefined);
    } finally {
      setBusy(false);
    }
  };
  const handleSkip = async () => {
    if (busy)
      return;
    setBusy(true);
    try {
      await (onSkip ? onSkip() : onDownload?.(undefined));
    } finally {
      setBusy(false);
    }
  };
  const dialogProps = {
    ...open !== undefined ? { open } : {},
    ...defaultOpen !== undefined ? { defaultOpen } : {},
    ...onOpenChange !== undefined ? { onOpenChange } : {}
  };
  return /* @__PURE__ */ jsxDEV4(SdkDialog, {
    ...dialogProps,
    children: [
      trigger && /* @__PURE__ */ jsxDEV4(SdkDialogTrigger, {
        render: trigger
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV4(DialogBackdrop2, {
        className: "bg-canvas/65 backdrop-blur-[14px] backdrop-saturate-125"
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV4(DialogContent2, {
        style: { borderRadius: 30, overflow: "visible" },
        className: cn2("w-[min(calc(100vw-6rem),440px)] max-h-none border border-border/70 bg-well p-3 shadow-overlay", className),
        children: [
          /* @__PURE__ */ jsxDEV4(SdkDialogClose, {
            "aria-label": "Close download dialog",
            style: { right: -48, top: 0 },
            className: "absolute z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-ink shadow-[0_6px_20px_-8px_rgba(0,0,0,0.3)] transition-[background-color,scale] duration-150 hover:bg-well active:scale-(--poetic-press-scale)",
            children: /* @__PURE__ */ jsxDEV4(Icon2, {
              name: "close",
              size: 15
            }, undefined, false, undefined, this)
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV4(BackdropFrame, {
            backdrop,
            imageSrc,
            backdropNode,
            padding: "none",
            rounded: "xl",
            className: "h-[152px] w-full border-0",
            contentClassName: "flex h-full items-center justify-center",
            children: appIcon && /* @__PURE__ */ jsxDEV4("div", {
              className: "flex h-[68px] w-[68px] items-center justify-center rounded-[18px] bg-white text-[#141413] shadow-[0_14px_34px_-10px_rgba(0,0,0,0.38)]",
              children: appIcon
            }, undefined, false, undefined, this)
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV4("div", {
            className: "mt-5 space-y-4 px-2.5 pb-2",
            children: [
              /* @__PURE__ */ jsxDEV4(DialogTitle2, {
                className: "text-[14.5px] leading-[1.48] font-normal tracking-[-0.01em] text-ink-muted",
                children: [
                  /* @__PURE__ */ jsxDEV4("strong", {
                    className: "font-semibold text-ink",
                    children: lead
                  }, undefined, false, undefined, this),
                  " ",
                  description
                ]
              }, undefined, true, undefined, this),
              /* @__PURE__ */ jsxDEV4(DialogDescription2, {
                className: "sr-only",
                children: description
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV4("form", {
                onSubmit: handleSubmit,
                className: "space-y-3",
                children: [
                  /* @__PURE__ */ jsxDEV4("input", {
                    type: "email",
                    value: email,
                    onChange: (e) => setEmail(e.target.value),
                    placeholder: emailPlaceholder,
                    "aria-label": "Email address",
                    className: "h-[46px] w-full rounded-full border border-transparent bg-surface px-4 text-[14.5px] text-ink placeholder:text-ink-subtle transition-shadow focus:outline-none focus:ring-2 focus:ring-ink"
                  }, undefined, false, undefined, this),
                  finePrint && /* @__PURE__ */ jsxDEV4("p", {
                    className: "px-1 text-[12px] leading-[1.5] text-ink-subtle",
                    children: finePrint
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV4("div", {
                    className: "flex flex-col gap-2 pt-1",
                    children: [
                      /* @__PURE__ */ jsxDEV4(Button2, {
                        type: "submit",
                        variant: "primary",
                        size: "lg",
                        disabled: busy,
                        className: "h-[46px] w-full rounded-full text-[14.5px]",
                        children: primaryLabel
                      }, undefined, false, undefined, this),
                      skipLabel && /* @__PURE__ */ jsxDEV4(Button2, {
                        type: "button",
                        variant: "ghost",
                        size: "lg",
                        disabled: busy,
                        onClick: handleSkip,
                        className: "h-[46px] w-full rounded-full bg-surface text-[14.5px] text-ink hover:bg-surface-subtle",
                        children: skipLabel
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this)
                ]
              }, undefined, true, undefined, this)
            ]
          }, undefined, true, undefined, this)
        ]
      }, undefined, true, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
// src/blocks/feature-carousel.tsx
import { useCallback, useEffect, useRef, useState as useState3 } from "react";
import { jsxDEV as jsxDEV5, Fragment as Fragment2 } from "react/jsx-dev-runtime";
"use client";
var DEFAULT_CARD_BACKDROPS = [
  "harbor",
  "canyon",
  "twilight",
  "meadow",
  "coast",
  "gallery"
];
function FeatureCarousel({
  id,
  kicker,
  title,
  subtitle,
  items,
  showCounter = true,
  surface = "canvas",
  className
}) {
  const railRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState3(0);
  const [canPrev, setCanPrev] = useState3(false);
  const [canNext, setCanNext] = useState3(items.length > 1);
  const syncScrollState = useCallback(() => {
    const rail = railRef.current;
    if (!rail)
      return;
    const maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth);
    setCanPrev(rail.scrollLeft > 8);
    setCanNext(rail.scrollLeft < maxScroll - 8);
    const firstCard = rail.firstElementChild;
    if (firstCard && firstCard.offsetWidth > 0) {
      const step = firstCard.offsetWidth + 16;
      const idx = clampCarouselIndex(Math.round(rail.scrollLeft / step), 0, items.length);
      setActiveIndex(idx);
    }
  }, [items.length]);
  useEffect(() => {
    syncScrollState();
    const rail = railRef.current;
    if (!rail)
      return;
    const onResize = () => syncScrollState();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [syncScrollState]);
  const scrollByCards = useCallback((delta) => {
    const rail = railRef.current;
    if (!rail)
      return;
    const nextIdx = clampCarouselIndex(activeIndex, delta, items.length);
    const target = rail.children.item(nextIdx);
    if (target) {
      rail.scrollTo({
        left: target.offsetLeft - rail.offsetLeft,
        behavior: "smooth"
      });
      setActiveIndex(nextIdx);
    }
  }, [activeIndex, items.length]);
  return /* @__PURE__ */ jsxDEV5(BlockSection, {
    id,
    kicker,
    title,
    titleSize: "feature",
    subtitle,
    surface,
    className,
    headerEnd: items.length > 1 ? /* @__PURE__ */ jsxDEV5("div", {
      className: "inline-flex items-center gap-2",
      children: [
        /* @__PURE__ */ jsxDEV5("button", {
          type: "button",
          "aria-label": "Previous feature",
          disabled: !canPrev,
          onClick: () => scrollByCards(-1),
          className: "inline-flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full bg-well text-ink transition-[background-color,opacity,transform] duration-200 hover:bg-well-strong active:scale-[0.94] disabled:cursor-default disabled:opacity-35",
          children: /* @__PURE__ */ jsxDEV5(Icon2, {
            name: "chevron-left",
            size: 16
          }, undefined, false, undefined, this)
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV5("button", {
          type: "button",
          "aria-label": "Next feature",
          disabled: !canNext,
          onClick: () => scrollByCards(1),
          className: "inline-flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full bg-well text-ink transition-[background-color,opacity,transform] duration-200 hover:bg-well-strong active:scale-[0.94] disabled:cursor-default disabled:opacity-35",
          children: /* @__PURE__ */ jsxDEV5(Icon2, {
            name: "forward-chevron",
            size: 16
          }, undefined, false, undefined, this)
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this) : undefined,
    children: /* @__PURE__ */ jsxDEV5("div", {
      ref: railRef,
      tabIndex: 0,
      role: "region",
      "aria-roledescription": "carousel",
      "aria-label": typeof title === "string" ? title : "Feature showcase",
      onScroll: syncScrollState,
      onKeyDown: (e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          scrollByCards(1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          scrollByCards(-1);
        }
      },
      className: "-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden",
      children: items.map((item, idx) => {
        const backdrop = item.backdrop ?? DEFAULT_CARD_BACKDROPS[idx % DEFAULT_CARD_BACKDROPS.length];
        return /* @__PURE__ */ jsxDEV5("article", {
          className: "flex w-[min(86vw,330px)] shrink-0 snap-start flex-col",
          children: [
            /* @__PURE__ */ jsxDEV5(BackdropFrame, {
              backdrop,
              imageSrc: item.imageSrc,
              backdropNode: item.backdropNode,
              padding: "none",
              rounded: "xl",
              className: "h-[410px] w-full",
              contentClassName: "relative h-full w-full",
              children: [
                /* @__PURE__ */ jsxDEV5("span", {
                  className: "absolute top-[14px] left-[14px] z-20 inline-flex h-[28px] items-center gap-[6px] rounded-full bg-white/92 pr-[5px] pl-[9px] text-[12px] font-medium tracking-[-0.01em] text-[#0b0b0b] backdrop-blur-[10px]",
                  children: [
                    item.icon && /* @__PURE__ */ jsxDEV5("span", {
                      className: "inline-flex shrink-0 text-[#0b0b0b]",
                      children: item.icon
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV5("span", {
                      children: item.title
                    }, undefined, false, undefined, this),
                    showCounter && /* @__PURE__ */ jsxDEV5("b", {
                      className: "poetic-data ml-0.5 rounded-full bg-black/[0.06] px-[7px] py-[1px] text-[11px] font-medium text-black/52",
                      children: [
                        idx + 1,
                        "/",
                        items.length
                      ]
                    }, undefined, true, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV5("div", {
                  className: cn2("absolute flex", item.bleed ? "top-[62px] right-0 bottom-0 left-[26px] items-stretch" : "inset-x-[18px] top-[62px] bottom-[18px] items-end"),
                  children: item.visual
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV5("p", {
              className: "mt-[14px] px-0.5 text-[13px] leading-[1.45] text-ink-muted",
              children: [
                /* @__PURE__ */ jsxDEV5("strong", {
                  className: "font-medium text-ink",
                  children: item.captionLead
                }, undefined, false, undefined, this),
                item.captionBody ? ` ${item.captionBody}` : null,
                item.shortcut && /* @__PURE__ */ jsxDEV5(Fragment2, {
                  children: [
                    " ",
                    /* @__PURE__ */ jsxDEV5(Kbd2, {
                      className: "align-baseline",
                      children: item.shortcut
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, item.id, true, undefined, this);
      })
    }, undefined, false, undefined, this)
  }, undefined, false, undefined, this);
}
// src/blocks/framed-hero.tsx
import { jsxDEV as jsxDEV6, Fragment as Fragment3 } from "react/jsx-dev-runtime";
"use client";
function FramedHero({
  id,
  announcement,
  title,
  subtitle,
  actions,
  meta,
  backdrop = "harbor",
  imageSrc,
  imageAlt,
  backdropNode,
  media,
  align = "center",
  className
}) {
  const isCentered = align === "center";
  const announcementClass = "group inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-surface py-1 pr-3 pl-1.5 text-[13px] font-medium text-ink transition-colors duration-150 hover:border-border-strong hover:bg-well";
  const announcementInner = announcement ? /* @__PURE__ */ jsxDEV6(Fragment3, {
    children: [
      announcement.badge && /* @__PURE__ */ jsxDEV6("span", {
        className: "rounded-full bg-primary px-2 py-0.5 text-[11px] font-semibold tracking-[-0.01em] text-primary-fg",
        children: announcement.badge
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV6("span", {
        children: announcement.label
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV6(Icon2, {
        name: "forward-chevron",
        size: 13,
        className: "text-ink-subtle transition-transform duration-200 ease-(--poetic-ease) group-hover:translate-x-0.5"
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this) : null;
  return /* @__PURE__ */ jsxDEV6("section", {
    id,
    className: cn2("w-full bg-canvas pt-14 pb-16 sm:pt-22 sm:pb-24", className),
    children: /* @__PURE__ */ jsxDEV6("div", {
      className: "mx-auto flex w-full max-w-[1200px] flex-col gap-10 px-5 sm:gap-12 sm:px-8",
      children: [
        /* @__PURE__ */ jsxDEV6("div", {
          className: cn2("flex flex-col gap-5", isCentered ? "mx-auto max-w-[44rem] items-center text-center" : "max-w-[44rem] items-start text-left"),
          children: [
            announcement && (announcement.href ? /* @__PURE__ */ jsxDEV6("a", {
              href: announcement.href,
              onClick: announcement.onClick,
              className: announcementClass,
              children: announcementInner
            }, undefined, false, undefined, this) : /* @__PURE__ */ jsxDEV6("button", {
              type: "button",
              onClick: announcement.onClick,
              className: announcementClass,
              children: announcementInner
            }, undefined, false, undefined, this)),
            /* @__PURE__ */ jsxDEV6("h1", {
              className: "poetic-editorial text-[36px] leading-[1.06] tracking-[-0.032em] text-ink sm:text-[52px] lg:text-[58px]",
              children: title
            }, undefined, false, undefined, this),
            subtitle && /* @__PURE__ */ jsxDEV6("p", {
              className: "max-w-[38rem] text-[16px] leading-[1.6] text-ink-muted sm:text-[18px]",
              children: subtitle
            }, undefined, false, undefined, this),
            actions && /* @__PURE__ */ jsxDEV6("div", {
              className: cn2("mt-1 flex flex-wrap items-center gap-2.5", isCentered ? "justify-center" : "justify-start"),
              children: actions
            }, undefined, false, undefined, this),
            meta && /* @__PURE__ */ jsxDEV6("p", {
              className: "poetic-data text-[12.5px] text-ink-subtle",
              children: meta
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        media && /* @__PURE__ */ jsxDEV6(BackdropFrame, {
          backdrop,
          imageSrc,
          imageAlt,
          backdropNode,
          padding: "lg",
          rounded: "2xl",
          className: "w-full",
          children: media
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this)
  }, undefined, false, undefined, this);
}
// src/blocks/interactive-stage.tsx
import { useId, useState as useState4 } from "react";
import { jsxDEV as jsxDEV7 } from "react/jsx-dev-runtime";
"use client";
function InteractiveStage({
  id,
  kicker,
  title,
  subtitle,
  modes,
  defaultModeId,
  value,
  onValueChange,
  backdrop = "coast",
  imageSrc,
  backdropNode,
  fullBleed = true,
  className
}) {
  const baseId = useId();
  const [internalId, setInternalId] = useState4(defaultModeId ?? modes[0]?.id ?? "");
  const activeId = value ?? internalId;
  const activeMode = modes.find((m) => m.id === activeId) ?? modes[0];
  const preset = BLOCK_BACKDROPS[backdrop];
  const isLightBackdrop = preset.darkText && !imageSrc;
  const selectMode = (nextId) => {
    if (value === undefined)
      setInternalId(nextId);
    onValueChange?.(nextId);
  };
  return /* @__PURE__ */ jsxDEV7("section", {
    id,
    style: imageSrc ? undefined : {
      backgroundColor: preset.backgroundColor,
      backgroundImage: preset.background
    },
    className: cn2("relative isolate w-full scroll-mt-20 overflow-hidden py-20 sm:py-24", !fullBleed && "mx-auto max-w-[1200px] rounded-[26px]", className),
    children: [
      imageSrc && /* @__PURE__ */ jsxDEV7("img", {
        src: imageSrc,
        alt: "",
        loading: "lazy",
        className: "pointer-events-none absolute inset-0 -z-10 h-full w-full scale-[1.06] object-cover"
      }, undefined, false, undefined, this),
      backdropNode && /* @__PURE__ */ jsxDEV7("div", {
        className: "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
        children: backdropNode
      }, undefined, false, undefined, this),
      !isLightBackdrop && /* @__PURE__ */ jsxDEV7("div", {
        "aria-hidden": "true",
        className: "pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-black/14 via-transparent to-black/22"
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV7("div", {
        className: "relative z-10 mx-auto flex w-full max-w-[1040px] flex-col items-center px-5 sm:px-8",
        children: [
          /* @__PURE__ */ jsxDEV7("header", {
            className: "mb-8 flex max-w-[560px] flex-col items-center gap-3 text-center sm:mb-10",
            children: [
              kicker && /* @__PURE__ */ jsxDEV7("span", {
                className: cn2("inline-flex w-fit items-center gap-1.5 rounded-[7px] py-[5px] pr-[11px] pl-[9px] text-[12.5px] font-medium backdrop-blur-[14px] backdrop-saturate-120", isLightBackdrop ? "border border-border bg-surface/90 text-ink-muted" : "bg-white/18 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.22)]"),
                children: kicker
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV7("h2", {
                className: cn2("text-[22px] leading-[1.25] font-medium tracking-[-0.018em] text-balance sm:text-[24px]", isLightBackdrop ? "text-ink" : "text-white [text-shadow:0_1px_14px_rgba(0,0,0,0.35),0_0_2px_rgba(0,0,0,0.15)]"),
                children: title
              }, undefined, false, undefined, this),
              subtitle && /* @__PURE__ */ jsxDEV7("p", {
                className: cn2("text-[14px] leading-[1.55] sm:text-[15px]", isLightBackdrop ? "text-ink-muted" : "text-white/85"),
                children: subtitle
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this),
          activeMode && /* @__PURE__ */ jsxDEV7("div", {
            role: "tabpanel",
            id: `${baseId}-panel-${activeMode.id}`,
            "aria-labelledby": `${baseId}-tab-${activeMode.id}`,
            className: "w-full max-w-[700px]",
            children: activeMode.stage
          }, undefined, false, undefined, this),
          modes.length > 0 && /* @__PURE__ */ jsxDEV7("div", {
            role: "tablist",
            "aria-label": typeof title === "string" ? title : "Stage modes",
            className: "mt-6 flex flex-wrap items-center justify-center gap-2",
            onKeyDown: (e) => {
              const currentIdx = modes.findIndex((m) => m.id === activeMode?.id);
              if (currentIdx < 0)
                return;
              if (e.key === "ArrowRight") {
                e.preventDefault();
                const next = modes[(currentIdx + 1) % modes.length];
                if (next)
                  selectMode(next.id);
              } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                const prev = modes[(currentIdx - 1 + modes.length) % modes.length];
                if (prev)
                  selectMode(prev.id);
              }
            },
            children: modes.map((mode) => {
              const selected = mode.id === activeMode?.id;
              return /* @__PURE__ */ jsxDEV7("button", {
                id: `${baseId}-tab-${mode.id}`,
                role: "tab",
                type: "button",
                "aria-selected": selected,
                "aria-controls": `${baseId}-panel-${mode.id}`,
                tabIndex: selected ? 0 : -1,
                onClick: () => selectMode(mode.id),
                className: cn2("inline-flex h-[36px] cursor-pointer items-center gap-[7px] rounded-full pr-[14px] pl-[11px] text-[12.5px] font-medium whitespace-nowrap transition-[color,background-color,box-shadow,transform] duration-300 ease-(--poetic-ease) hover:-translate-y-[1px] active:scale-(--poetic-press-scale)", selected ? isLightBackdrop ? "bg-primary text-primary-fg" : "bg-white text-[#0b0b0b] shadow-[0_10px_30px_-14px_rgba(0,0,0,0.45)] [text-shadow:none]" : isLightBackdrop ? "border border-border bg-surface/85 text-ink-muted hover:bg-surface hover:text-ink" : "bg-white/20 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.26)] backdrop-blur-[14px] backdrop-saturate-120 [text-shadow:0_1px_6px_rgba(0,0,0,0.25)] hover:bg-white/30"),
                children: [
                  mode.icon && /* @__PURE__ */ jsxDEV7("span", {
                    className: "inline-flex shrink-0",
                    children: mode.icon
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV7("span", {
                    children: mode.label
                  }, undefined, false, undefined, this)
                ]
              }, mode.id, true, undefined, this);
            })
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
// src/blocks/release-band.tsx
import { jsxDEV as jsxDEV8 } from "react/jsx-dev-runtime";
"use client";
function ReleaseBand({
  id,
  kicker,
  title,
  body,
  actions,
  releasesTitle = "Latest releases",
  releases,
  surface = "canvas",
  className
}) {
  return /* @__PURE__ */ jsxDEV8(BlockSection, {
    id,
    surface,
    className,
    children: /* @__PURE__ */ jsxDEV8("div", {
      className: "grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-[72px]",
      children: [
        /* @__PURE__ */ jsxDEV8("div", {
          className: "flex flex-col items-start",
          children: [
            kicker && /* @__PURE__ */ jsxDEV8("span", {
              className: "poetic-kicker",
              children: kicker
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV8("h2", {
              className: "poetic-editorial mt-[18px] max-w-[440px] text-[26px] leading-[1.15] tracking-[-0.026em] text-ink sm:text-[32px]",
              children: title
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV8("div", {
              className: "mt-4 max-w-[420px] text-[15px] leading-[1.6] text-ink-muted",
              children: body
            }, undefined, false, undefined, this),
            actions && /* @__PURE__ */ jsxDEV8("div", {
              className: "mt-7 flex flex-wrap items-center gap-3",
              children: actions
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV8("div", {
          className: "pt-1.5",
          children: [
            /* @__PURE__ */ jsxDEV8("p", {
              className: "mb-3.5 text-[12.5px] font-medium text-ink-muted",
              children: releasesTitle
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV8("ol", {
              className: "grid gap-1",
              children: releases.map((rel) => {
                const counts = [
                  rel.added !== undefined ? `${rel.added} new` : null,
                  rel.fixed !== undefined ? `${rel.fixed} fixed` : null
                ].filter(Boolean).join(" · ");
                const row = /* @__PURE__ */ jsxDEV8("div", {
                  className: "grid grid-cols-[56px_minmax(0,1fr)] items-baseline gap-x-3.5 gap-y-0.5 py-3 text-[13.5px] transition-colors sm:grid-cols-[56px_54px_minmax(0,1fr)_auto]",
                  children: [
                    /* @__PURE__ */ jsxDEV8("span", {
                      className: "poetic-data font-medium text-ink",
                      children: rel.version
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV8("span", {
                      className: "poetic-data col-start-2 row-start-2 text-[12.5px] whitespace-nowrap text-ink-muted sm:col-start-auto sm:row-start-auto",
                      children: rel.date
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV8("span", {
                      className: "min-w-0 truncate text-ink",
                      children: rel.title
                    }, undefined, false, undefined, this),
                    (counts || rel.href) && /* @__PURE__ */ jsxDEV8("span", {
                      className: "poetic-data hidden items-center gap-1.5 text-[12.5px] whitespace-nowrap text-ink-muted sm:inline-flex",
                      children: [
                        counts && /* @__PURE__ */ jsxDEV8("span", {
                          children: counts
                        }, undefined, false, undefined, this),
                        rel.href && /* @__PURE__ */ jsxDEV8(Icon2, {
                          name: "forward-chevron",
                          size: 12,
                          className: "text-ink-subtle"
                        }, undefined, false, undefined, this)
                      ]
                    }, undefined, true, undefined, this)
                  ]
                }, undefined, true, undefined, this);
                return /* @__PURE__ */ jsxDEV8("li", {
                  className: "border-b border-border/55 last:border-b-0",
                  children: rel.href ? /* @__PURE__ */ jsxDEV8("a", {
                    href: rel.href,
                    className: "block rounded-[8px] transition-colors hover:bg-well/50",
                    children: row
                  }, undefined, false, undefined, this) : row
                }, rel.version, false, undefined, this);
              })
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this)
  }, undefined, false, undefined, this);
}
// src/blocks/site-footer.tsx
import { jsxDEV as jsxDEV9 } from "react/jsx-dev-runtime";
"use client";
function SiteFooter({
  brand,
  tagline,
  meta,
  actions,
  columns = [],
  copyright,
  bottomEnd,
  className
}) {
  return /* @__PURE__ */ jsxDEV9("footer", {
    className: cn2("w-full border-t border-border bg-canvas", className),
    children: /* @__PURE__ */ jsxDEV9("div", {
      className: "mx-auto w-full max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20",
      children: [
        /* @__PURE__ */ jsxDEV9("div", {
          className: "grid gap-12 lg:grid-cols-12",
          children: [
            /* @__PURE__ */ jsxDEV9("div", {
              className: "flex flex-col items-start gap-4 lg:col-span-5",
              children: [
                brand && /* @__PURE__ */ jsxDEV9("div", {
                  className: "text-ink",
                  children: brand
                }, undefined, false, undefined, this),
                tagline && /* @__PURE__ */ jsxDEV9("p", {
                  className: "max-w-sm text-[15px] leading-[1.6] text-ink-muted",
                  children: tagline
                }, undefined, false, undefined, this),
                meta && /* @__PURE__ */ jsxDEV9("p", {
                  className: "poetic-data text-[12.5px] text-ink-subtle",
                  children: meta
                }, undefined, false, undefined, this),
                actions && /* @__PURE__ */ jsxDEV9("div", {
                  className: "mt-1 flex flex-wrap items-center gap-2.5",
                  children: actions
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            columns.length > 0 && /* @__PURE__ */ jsxDEV9("div", {
              className: "grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7",
              children: columns.map((col) => /* @__PURE__ */ jsxDEV9("div", {
                className: "space-y-3",
                children: [
                  /* @__PURE__ */ jsxDEV9("h3", {
                    className: "text-[12.5px] font-semibold tracking-[-0.01em] text-ink",
                    children: col.heading
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV9("ul", {
                    className: "space-y-2 text-[13.5px]",
                    children: col.links.map((link) => /* @__PURE__ */ jsxDEV9("li", {
                      children: /* @__PURE__ */ jsxDEV9("a", {
                        href: link.href,
                        target: link.external ? "_blank" : undefined,
                        rel: link.external ? "noreferrer noopener" : undefined,
                        className: "text-ink-muted transition-colors hover:text-ink",
                        children: link.label
                      }, undefined, false, undefined, this)
                    }, `${col.heading}-${link.label}`, false, undefined, this))
                  }, undefined, false, undefined, this)
                ]
              }, col.heading, true, undefined, this))
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        (copyright || bottomEnd) && /* @__PURE__ */ jsxDEV9("div", {
          className: "mt-14 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-[12.5px] text-ink-subtle sm:flex-row sm:items-center",
          children: [
            /* @__PURE__ */ jsxDEV9("div", {
              children: copyright
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV9("div", {
              children: bottomEnd
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this)
  }, undefined, false, undefined, this);
}
// src/blocks/site-nav.tsx
import { useState as useState5 } from "react";
import { jsxDEV as jsxDEV10 } from "react/jsx-dev-runtime";
"use client";
function SiteNav({
  brand,
  brandHref = "#top",
  brandLabel = "Home",
  links = [],
  action,
  sticky = true,
  bordered = true,
  className
}) {
  const [menuOpen, setMenuOpen] = useState5(false);
  return /* @__PURE__ */ jsxDEV10("header", {
    className: cn2("z-40 w-full bg-canvas/85 backdrop-blur-md transition-colors", sticky && "sticky top-0", bordered && "border-b border-border", className),
    children: [
      /* @__PURE__ */ jsxDEV10("div", {
        className: "mx-auto flex h-14 w-full max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8",
        children: [
          /* @__PURE__ */ jsxDEV10("a", {
            href: brandHref,
            "aria-label": brandLabel,
            className: "inline-flex shrink-0 items-center gap-2.5 text-[14.5px] font-semibold tracking-[-0.015em] text-ink",
            children: brand
          }, undefined, false, undefined, this),
          links.length > 0 && /* @__PURE__ */ jsxDEV10("nav", {
            "aria-label": "Primary navigation",
            className: "hidden items-center gap-1 md:flex",
            children: links.map((link) => /* @__PURE__ */ jsxDEV10("a", {
              href: link.href,
              target: link.external ? "_blank" : undefined,
              rel: link.external ? "noreferrer noopener" : undefined,
              onClick: link.onClick,
              className: "inline-flex items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-[13.5px] font-medium text-ink-muted transition-colors duration-150 hover:bg-well hover:text-ink",
              children: [
                /* @__PURE__ */ jsxDEV10("span", {
                  children: link.label
                }, undefined, false, undefined, this),
                link.badge && /* @__PURE__ */ jsxDEV10(Badge2, {
                  size: "sm",
                  tone: "neutral",
                  className: "px-1.5 py-0 text-[10.5px]",
                  children: link.badge
                }, undefined, false, undefined, this)
              ]
            }, `${link.label}-${link.href}`, true, undefined, this))
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV10("div", {
            className: "flex items-center gap-2",
            children: [
              action,
              links.length > 0 && /* @__PURE__ */ jsxDEV10("button", {
                type: "button",
                "aria-expanded": menuOpen,
                "aria-label": menuOpen ? "Close navigation menu" : "Open navigation menu",
                onClick: () => setMenuOpen((prev) => !prev),
                className: "inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[8px] border border-border bg-surface text-ink-muted transition-colors hover:bg-well hover:text-ink md:hidden",
                children: /* @__PURE__ */ jsxDEV10(Icon2, {
                  name: menuOpen ? "close" : "more",
                  size: 15
                }, undefined, false, undefined, this)
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this)
        ]
      }, undefined, true, undefined, this),
      menuOpen && links.length > 0 && /* @__PURE__ */ jsxDEV10("nav", {
        "aria-label": "Mobile navigation",
        className: "border-t border-border bg-canvas px-5 py-3 md:hidden",
        children: /* @__PURE__ */ jsxDEV10("ul", {
          className: "flex flex-col gap-1",
          children: links.map((link) => /* @__PURE__ */ jsxDEV10("li", {
            children: /* @__PURE__ */ jsxDEV10("a", {
              href: link.href,
              target: link.external ? "_blank" : undefined,
              rel: link.external ? "noreferrer noopener" : undefined,
              onClick: () => {
                setMenuOpen(false);
                link.onClick?.();
              },
              className: "flex items-center justify-between rounded-[9px] px-3 py-2 text-[14px] font-medium text-ink-muted transition-colors hover:bg-well hover:text-ink",
              children: [
                /* @__PURE__ */ jsxDEV10("span", {
                  children: link.label
                }, undefined, false, undefined, this),
                link.badge && /* @__PURE__ */ jsxDEV10(Badge2, {
                  size: "sm",
                  tone: "neutral",
                  children: link.badge
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this)
          }, `${link.label}-${link.href}`, false, undefined, this))
        }, undefined, false, undefined, this)
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
// src/blocks/spotlight-section.tsx
import { useState as useState6 } from "react";
import { jsxDEV as jsxDEV11 } from "react/jsx-dev-runtime";
"use client";
var DELTA_TONE = {
  success: "bg-success-soft text-success-ink",
  accent: "bg-accent-soft text-accent-ink",
  neutral: "bg-well text-ink-muted"
};
function SpotlightSection({
  id,
  kicker,
  title,
  body,
  link,
  actions,
  waitlist,
  mediaSide = "right",
  backdrop = "meadow",
  imageSrc,
  backdropNode,
  media,
  metric,
  surface = "canvas",
  className
}) {
  const [email, setEmail] = useState6("");
  const [submitted, setSubmitted] = useState6(false);
  const [submitting, setSubmitting] = useState6(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || submitting)
      return;
    setSubmitting(true);
    try {
      await waitlist?.onSubmit?.(trimmed);
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };
  return /* @__PURE__ */ jsxDEV11("section", {
    id,
    className: cn2("w-full scroll-mt-20 py-20 sm:py-28", surface === "well" && "bg-well", surface === "subtle" && "bg-surface-subtle", surface === "canvas" && "bg-canvas", className),
    children: /* @__PURE__ */ jsxDEV11("div", {
      className: "mx-auto grid w-full max-w-[1200px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14",
      children: [
        /* @__PURE__ */ jsxDEV11("div", {
          className: cn2("flex flex-col items-start gap-4 lg:col-span-5", mediaSide === "left" && "lg:order-2"),
          children: [
            kicker && /* @__PURE__ */ jsxDEV11("span", {
              className: "poetic-kicker",
              children: kicker
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV11("h2", {
              className: "poetic-editorial max-w-[420px] text-[26px] leading-[1.15] tracking-[-0.025em] text-ink sm:text-[32px]",
              children: title
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV11("div", {
              className: "max-w-[420px] text-[15px] leading-[1.6] text-ink-muted",
              children: body
            }, undefined, false, undefined, this),
            waitlist && /* @__PURE__ */ jsxDEV11("div", {
              className: "mt-2 w-full max-w-md space-y-2.5",
              children: [
                submitted ? /* @__PURE__ */ jsxDEV11("div", {
                  className: "flex items-center gap-2 rounded-[12px] border border-success-edge bg-success-soft px-3.5 py-2.5 text-[13.5px] font-medium text-success-ink",
                  children: [
                    /* @__PURE__ */ jsxDEV11(Icon2, {
                      name: "checkmark",
                      size: 15
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV11("span", {
                      children: waitlist.successMessage ?? "You’re on the list."
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this) : /* @__PURE__ */ jsxDEV11("form", {
                  onSubmit: handleSubmit,
                  className: "flex flex-col gap-2 sm:flex-row",
                  children: [
                    /* @__PURE__ */ jsxDEV11("input", {
                      type: "email",
                      required: true,
                      value: email,
                      onChange: (e) => setEmail(e.target.value),
                      placeholder: waitlist.placeholder ?? "you@example.com",
                      "aria-label": "Email address",
                      className: "h-10 min-w-0 flex-1 rounded-full border border-border bg-surface px-4 text-[14px] text-ink placeholder:text-ink-subtle focus:border-border-strong focus:outline-none"
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV11(Button2, {
                      type: "submit",
                      variant: "primary",
                      size: "md",
                      disabled: submitting,
                      className: "h-10 rounded-full px-5",
                      children: waitlist.buttonLabel ?? "Join beta"
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                waitlist.finePrint && /* @__PURE__ */ jsxDEV11("p", {
                  className: "text-[12px] leading-relaxed text-ink-subtle",
                  children: waitlist.finePrint
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            actions && /* @__PURE__ */ jsxDEV11("div", {
              className: "mt-2 flex flex-wrap items-center gap-2.5",
              children: actions
            }, undefined, false, undefined, this),
            link && /* @__PURE__ */ jsxDEV11("a", {
              href: link.href,
              onClick: link.onClick,
              className: "group mt-1 inline-flex items-center gap-1.5 text-[14px] font-medium text-ink transition-colors hover:text-accent-ink",
              children: [
                /* @__PURE__ */ jsxDEV11("span", {
                  children: link.label
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV11(Icon2, {
                  name: "forward-chevron",
                  size: 14,
                  className: "transition-transform duration-200 ease-(--poetic-ease) group-hover:translate-x-0.5"
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV11("div", {
          className: cn2("lg:col-span-7", mediaSide === "left" && "lg:order-1"),
          children: /* @__PURE__ */ jsxDEV11(BackdropFrame, {
            backdrop,
            imageSrc,
            backdropNode,
            padding: "md",
            rounded: "2xl",
            className: "aspect-[4/3] w-full",
            contentClassName: "flex h-full flex-col items-center justify-center gap-4",
            children: [
              /* @__PURE__ */ jsxDEV11("div", {
                className: "w-[92%]",
                children: media
              }, undefined, false, undefined, this),
              metric && /* @__PURE__ */ jsxDEV11("div", {
                className: "inline-flex min-w-[220px] items-center justify-between gap-4 rounded-full bg-white/94 px-4 py-2 text-[#141413] shadow-[0_12px_30px_-14px_rgba(0,0,0,0.35)] backdrop-blur-md",
                children: [
                  /* @__PURE__ */ jsxDEV11("div", {
                    className: "flex items-baseline gap-2",
                    children: [
                      /* @__PURE__ */ jsxDEV11("span", {
                        className: "poetic-data text-[13.5px] font-semibold",
                        children: metric.value
                      }, undefined, false, undefined, this),
                      metric.label && /* @__PURE__ */ jsxDEV11("span", {
                        className: "text-[12px] text-[#141413]/55",
                        children: metric.label
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this),
                  metric.delta && /* @__PURE__ */ jsxDEV11("span", {
                    className: cn2("poetic-data rounded-full px-2 py-0.5 text-[12px] font-semibold", DELTA_TONE[metric.deltaTone ?? "success"]),
                    children: metric.delta
                  }, undefined, false, undefined, this)
                ]
              }, undefined, true, undefined, this)
            ]
          }, undefined, true, undefined, this)
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this)
  }, undefined, false, undefined, this);
}
export {
  BLOCK_BACKDROPS,
  BackdropFrame,
  BenchmarkGrid,
  BlockSection,
  ComparisonMatrix,
  DownloadModal,
  FeatureCarousel,
  FramedHero,
  InteractiveStage,
  ReleaseBand,
  SiteFooter,
  SiteNav,
  SpotlightSection,
  WindowMockup,
  clampCarouselIndex,
  computeBenchmarkBars,
  resolveComparisonCell
};
