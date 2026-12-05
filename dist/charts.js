'use client';
import {
  cssColor2,
  MOTION2,
  SERIES_COLORS2,
  readDitherCell2,
  useFrameLoop2,
  FillPattern2,
  BloomGroup2
} from "./chunk-djktz88s.js";
import {
  cn2
} from "./chunk-8f5m16cv.js";

// src/components/bar-chart.tsx
import { Fragment as Fragment2, useMemo as useMemo2 } from "react";

// src/components/cartesian-chart.tsx
import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { jsxDEV, Fragment } from "react/jsx-dev-runtime";
"use client";
var COMPACT = { maximumFractionDigits: 1, notation: "compact" };
var NICE_STEPS = [1, 2, 2.5, 5, 10];
var AXIS_FONT_WIDTH = 6.1;
var DIMMED = 0.18;
var READOUT_GAP = 12;
var GLIDE = "transition-[transform,opacity] duration-200 ease-(--poetic-ease) motion-reduce:transition-none data-[glide=false]:transition-[opacity]";
var readLabel = (datum, accessor) => String(typeof accessor === "function" ? accessor(datum) : datum[accessor]);
var readValue = (datum, accessor) => {
  const raw = typeof accessor === "function" ? accessor(datum) : datum[accessor];
  return typeof raw === "number" && Number.isFinite(raw) ? raw : 0;
};
var toFormatter = (format = COMPACT) => {
  if (typeof format === "function")
    return format;
  const fmt = new Intl.NumberFormat("en", format);
  return (v) => fmt.format(v);
};
var seriesColor = (color, index, colors = []) => color ?? colors[index] ?? SERIES_COLORS2[index % SERIES_COLORS2.length] ?? "ink";
var niceScale = (values, { zero = true, count = 4 } = {}) => {
  const finite = values.filter(Number.isFinite);
  const floor = zero ? [0] : [];
  const low = finite.length > 0 ? Math.min(...floor, ...finite) : 0;
  const high = finite.length > 0 ? Math.max(...floor, ...finite) : 1;
  const span = high - low || Math.abs(high) || 1;
  const raw = span / count;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const whole = finite.every(Number.isInteger);
  const candidates = NICE_STEPS.filter((c) => !whole || Number.isInteger(c * mag));
  const step = (candidates.find((c) => c * mag >= raw) ?? 10) * mag;
  const min = Math.floor(low / step) * step;
  const max = Math.max(min + step, Math.ceil(high / step) * step);
  const ticks = [];
  for (let t = min;t <= max + step / 2; t += step)
    ticks.push(Number(t.toPrecision(12)));
  return { max, min, ticks };
};
var chartSummary = ({ kind, series, data, x }) => {
  const names = series.map((e) => e.label);
  const list = names.length < 2 ? names[0] ?? "" : `${names.slice(0, -1).join(", ")} and ${names.at(-1) ?? ""}`;
  const first = data[0], last = data.at(-1);
  const range = first === undefined || last === undefined ? "" : `, ${readLabel(first, x)} to ${readLabel(last, x)}`;
  return `${kind} of ${list}${range}.`;
};
var useChartSize = (ref, cell) => {
  const [m, setM] = useState(null);
  useEffect(() => {
    const el = ref.current;
    if (!el)
      return;
    const obs = new ResizeObserver(([e]) => {
      if (!e)
        return;
      setM({ baseCell: readDitherCell2(el), dpr: window.devicePixelRatio || 1, width: Math.floor(e.contentRect.width) });
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref]);
  return m ? { cell: Math.max(1, Math.round((cell ?? m.baseCell) * m.dpr)) / m.dpr, width: m.width } : null;
};
var xLabelIndices = (count, every) => {
  const step = Math.max(1, every);
  const shown = new Set;
  for (let i = 0;i < count; i += step)
    shown.add(i);
  const last = count - 1;
  if (last > 0 && !shown.has(last)) {
    const prev = last - last % step;
    if (prev > 0 && last - prev < step * 0.7)
      shown.delete(prev);
    shown.add(last);
  }
  return shown;
};
var hide = (c) => c ? { ...c, glide: false, visible: false } : null;
var useScrub = (count, indexAt, onEscape) => {
  const [scrub, setScrub] = useState(null);
  const pxRef = useRef(null);
  const rafRef = useRef(0);
  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);
  const onPointerMove = (e) => {
    if (!count)
      return;
    pxRef.current = e.clientX - e.currentTarget.getBoundingClientRect().left;
    if (rafRef.current)
      return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      if (pxRef.current === null)
        return;
      const index = indexAt(pxRef.current);
      setScrub((c) => c?.index === index && c.visible ? c : { glide: c?.visible === true, index, visible: true });
    });
  };
  const onPointerLeave = () => {
    pxRef.current = null;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = 0;
    setScrub(hide);
  };
  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      setScrub(hide);
      onEscape();
      return;
    }
    if (!count)
      return;
    const cur = scrub?.index ?? count - 1;
    const page = Math.max(1, Math.round(count / 10));
    const map = { ArrowLeft: cur - 1, ArrowRight: cur + 1, End: count - 1, Home: 0, PageDown: cur + page, PageUp: cur - page };
    const target = map[e.key];
    if (target === undefined)
      return;
    e.preventDefault();
    e.stopPropagation();
    setScrub({ glide: false, index: Math.min(count - 1, Math.max(0, target)), visible: true });
  };
  const onFocus = () => setScrub((c) => c?.visible ? c : { glide: false, index: c?.index ?? count - 1, visible: true });
  return { scrub, handlers: { onBlur: () => setScrub(hide), onFocus, onKeyDown, onPointerLeave, onPointerMove } };
};
var CartesianChart = ({
  data,
  x,
  series,
  colors,
  scale,
  height,
  axes,
  tooltip,
  legend,
  interactive,
  animate,
  cell,
  formatValue,
  formatTick = formatValue,
  readout,
  swatch,
  pointsAt,
  activeMarks,
  footer,
  summary,
  children,
  className,
  "aria-label": ariaLabel,
  ...props
}) => {
  const uid = useId().replaceAll(":", "");
  const ref = useRef(null);
  const readoutRef = useRef(null);
  const size = useChartSize(ref, cell);
  const [hovered, setHovered] = useState(null);
  const [locked, setLocked] = useState(null);
  const count = data.length;
  const width = size?.width ?? 0;
  const { plot, plotWidth, band, xAt, yAt, tickLabels } = useMemo(() => {
    const labels = scale.ticks.map(formatTick);
    const longest = Math.max(1, ...labels.map((l) => l.length));
    const p = { bottom: height - (axes ? 22 : 1), left: axes ? Math.ceil(longest * AXIS_FONT_WIDTH) + 10 : 0, right: width, top: axes ? 8 : 4 };
    const pw = Math.max(1, p.right - p.left);
    const b = pw / Math.max(1, count);
    const span = scale.max - scale.min || 1;
    return {
      band: b,
      plot: p,
      plotWidth: pw,
      tickLabels: labels,
      xAt: (i) => p.left + b * (i + 0.5),
      yAt: (v) => p.bottom - (v - scale.min) / span * (p.bottom - p.top)
    };
  }, [axes, count, formatTick, height, scale, width]);
  const { scrub, handlers } = useScrub(count, (px) => Math.min(count - 1, Math.max(0, Math.floor((px - plot.left) / band))), () => setLocked(null));
  const focus = interactive ? hovered ?? locked : null;
  const scrubbing = scrub?.visible === true;
  const colorOf = useCallback((i) => seriesColor(series[i]?.color, i, colors), [series, colors]);
  const context = useMemo(() => size ? { animate, band, cell: size.cell, colorOf, focus, height, opacityOf: (i) => focus === null || focus === i ? 1 : DIMMED, plot, scrubbing, uid, width, xAt, yAt } : null, [animate, band, size, colorOf, focus, height, plot, scrubbing, uid, width, xAt, yAt]);
  const marks = useMemo(() => context ? children(context) : null, [children, context]);
  const tableRows = useMemo(() => data.map((datum) => ({
    label: readLabel(datum, x),
    values: readout?.(datum) ?? series.map((e, i) => ({ color: colorOf(i), label: e.label, value: formatValue(readValue(datum, e.value)) }))
  })), [data, x, readout, series, colorOf, formatValue]);
  const glide = String(scrub?.glide ?? false);
  const points = scrub && context ? pointsAt(scrub.index, context) : [];
  const activeRow = scrub ? tableRows[scrub.index] : undefined;
  const activeX = scrub ? xAt(scrub.index) : 0;
  const anchorY = Math.min(plot.bottom, ...points.map((p) => p.y));
  const showReadout = interactive && tooltip && scrubbing;
  useLayoutEffect(() => {
    const el = readoutRef.current;
    if (!el || !showReadout)
      return;
    const { offsetWidth: w, offsetHeight: h } = el;
    const above = anchorY - h - READOUT_GAP;
    let left = Math.min(Math.max(0, activeX - w / 2), Math.max(0, width - w));
    let top = above;
    if (above < 0) {
      const right = activeX + READOUT_GAP;
      left = right + w <= width ? right : activeX - READOUT_GAP - w;
      top = plot.top;
    }
    el.style.transform = `translate3d(${Math.round(left)}px, ${Math.round(top)}px, 0)`;
  });
  const widest = Math.max(1, ...data.map((d) => readLabel(d, x).length));
  const shownX = xLabelIndices(count, Math.ceil(count / Math.max(1, Math.floor(plotWidth / (widest * AXIS_FONT_WIDTH + 6)))));
  return /* @__PURE__ */ jsxDEV("div", {
    ...props,
    className: cn2("relative w-full", className),
    children: [
      /* @__PURE__ */ jsxDEV("div", {
        ref,
        ...interactive ? { ...handlers, "aria-describedby": `${uid}-keys`, "aria-label": ariaLabel ?? summary, "aria-roledescription": "chart", role: "group", tabIndex: count > 0 ? 0 : -1 } : { "aria-label": ariaLabel ?? summary, role: "img" },
        className: "relative w-full touch-pan-y rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
        style: { height },
        children: [
          context && /* @__PURE__ */ jsxDEV("svg", {
            "aria-hidden": "true",
            width,
            height,
            viewBox: `0 0 ${width} ${height}`,
            className: "block overflow-visible select-none",
            children: [
              axes && /* @__PURE__ */ jsxDEV("g", {
                children: [
                  scale.ticks.map((tick, i) => /* @__PURE__ */ jsxDEV("g", {
                    children: [
                      /* @__PURE__ */ jsxDEV("line", {
                        x1: plot.left,
                        x2: plot.right,
                        y1: Math.round(yAt(tick)) + 0.5,
                        y2: Math.round(yAt(tick)) + 0.5,
                        className: "stroke-border",
                        strokeWidth: 1,
                        shapeRendering: "crispEdges"
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("text", {
                        x: plot.left - 10,
                        y: yAt(tick),
                        dy: "0.32em",
                        textAnchor: "end",
                        className: "fill-ink-muted font-mono text-[10px] tabular-nums",
                        children: tickLabels[i]
                      }, undefined, false, undefined, this)
                    ]
                  }, tick, true, undefined, this)),
                  data.map((d, i) => shownX.has(i) ? /* @__PURE__ */ jsxDEV("text", {
                    x: xAt(i),
                    y: height - 6,
                    textAnchor: "middle",
                    className: "fill-ink-muted font-mono text-[10px]",
                    children: readLabel(d, x)
                  }, i, false, undefined, this) : null)
                ]
              }, undefined, true, undefined, this),
              interactive && /* @__PURE__ */ jsxDEV("rect", {
                "data-glide": glide,
                x: -band / 2,
                y: plot.top,
                width: band,
                height: plot.bottom - plot.top,
                className: cn2("fill-ink/[0.06]", GLIDE),
                style: { opacity: scrubbing ? 1 : 0, transform: `translateX(${activeX}px)` }
              }, undefined, false, undefined, this),
              marks,
              scrub && scrubbing ? activeMarks?.(scrub.index, context) : null
            ]
          }, undefined, true, undefined, this),
          interactive && tooltip && /* @__PURE__ */ jsxDEV("div", {
            ref: readoutRef,
            "aria-hidden": "true",
            "data-glide": glide,
            className: cn2("bg-primary text-primary-fg pointer-events-none absolute top-0 left-0 z-10 min-w-32 rounded-lg px-2.5 py-1.5 [filter:var(--poetic-bubble-shadow-tooltip)]", GLIDE),
            style: { opacity: showReadout ? 1 : 0 },
            children: activeRow && /* @__PURE__ */ jsxDEV(Fragment, {
              children: [
                /* @__PURE__ */ jsxDEV("div", {
                  className: "text-primary-fg/65 mb-1.5 font-mono text-[10px] tracking-wide uppercase",
                  children: activeRow.label
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("div", {
                  className: "flex flex-col gap-1",
                  children: activeRow.values.map((v, i) => /* @__PURE__ */ jsxDEV("div", {
                    className: cn2("flex items-center gap-2 text-xs transition-opacity duration-150", focus !== null && focus !== i && "opacity-40"),
                    children: [
                      /* @__PURE__ */ jsxDEV("span", {
                        className: "size-2 shrink-0 rounded-[2px]",
                        style: { background: cssColor2(v.color) }
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("span", {
                        className: "text-primary-fg/65 pr-3",
                        children: v.label
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("span", {
                        className: "ml-auto font-mono font-medium tabular-nums",
                        children: v.value
                      }, undefined, false, undefined, this)
                    ]
                  }, v.label, true, undefined, this))
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this)
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this),
      legend && /* @__PURE__ */ jsxDEV("div", {
        className: "mt-3 flex flex-wrap gap-1",
        ...interactive ? { "aria-label": "Series", role: "group" } : { "aria-hidden": true },
        children: series.map((entry, i) => {
          const cls = cn2("text-ink-muted inline-flex h-7 items-center gap-1.5 rounded-md px-2 font-mono text-[11px] transition-[color,opacity,background-color] duration-150 ease-out", focus !== null && focus !== i && "opacity-45");
          return interactive ? /* @__PURE__ */ jsxDEV("button", {
            type: "button",
            "aria-pressed": locked === i,
            "aria-label": `Spotlight ${entry.label}`,
            onPointerEnter: () => setHovered(i),
            onPointerLeave: () => setHovered(null),
            onFocus: () => setHovered(i),
            onBlur: () => setHovered(null),
            onClick: () => setLocked(locked === i ? null : i),
            onKeyDown: (e) => {
              if (e.key === "Escape")
                setLocked(null);
            },
            className: cn2(cls, "hover:text-ink aria-pressed:bg-well aria-pressed:text-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"),
            children: [
              swatch(i, colorOf(i)),
              entry.label
            ]
          }, entry.label, true, undefined, this) : /* @__PURE__ */ jsxDEV("span", {
            className: cls,
            children: [
              swatch(i, colorOf(i)),
              entry.label
            ]
          }, entry.label, true, undefined, this);
        })
      }, undefined, false, undefined, this),
      footer,
      interactive && /* @__PURE__ */ jsxDEV(Fragment, {
        children: [
          /* @__PURE__ */ jsxDEV("p", {
            id: `${uid}-keys`,
            className: "sr-only",
            children: "Use the arrow keys to move through the data, Home and End to jump to the ends, Escape to clear."
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV("div", {
            "aria-live": "polite",
            "aria-atomic": "true",
            className: "sr-only",
            children: scrubbing && activeRow ? `${activeRow.label}: ${activeRow.values.map((v) => `${v.label} ${v.value}`).join(", ")}` : ""
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this),
      /* @__PURE__ */ jsxDEV("div", {
        className: "sr-only",
        children: /* @__PURE__ */ jsxDEV("table", {
          children: [
            /* @__PURE__ */ jsxDEV("caption", {
              children: summary
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("thead", {
              children: /* @__PURE__ */ jsxDEV("tr", {
                children: [
                  /* @__PURE__ */ jsxDEV("th", {
                    scope: "col",
                    children: "Category"
                  }, undefined, false, undefined, this),
                  series.map((e) => /* @__PURE__ */ jsxDEV("th", {
                    scope: "col",
                    children: e.label
                  }, e.label, false, undefined, this))
                ]
              }, undefined, true, undefined, this)
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("tbody", {
              children: tableRows.map((row, i) => /* @__PURE__ */ jsxDEV("tr", {
                children: [
                  /* @__PURE__ */ jsxDEV("th", {
                    scope: "row",
                    children: row.label
                  }, undefined, false, undefined, this),
                  row.values.map((v) => /* @__PURE__ */ jsxDEV("td", {
                    children: v.value
                  }, v.label, false, undefined, this))
                ]
              }, i, true, undefined, this))
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this)
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
};

// src/components/bar-chart.tsx
import { jsxDEV as jsxDEV2, Fragment as Fragment3 } from "react/jsx-dev-runtime";
"use client";
var MAX_BAR = 36;
var GAP = 2;
var CAP = 2;
var FADE = 0.7;
var FLOOR = 0.125;
var PERCENT_SCALE = { max: 100, min: 0, ticks: [0, 25, 50, 75, 100] };
var formatPercent = (v) => `${Math.round(v)}%`;
var Swatch = ({ color }) => /* @__PURE__ */ jsxDEV2("svg", {
  "aria-hidden": "true",
  width: 10,
  height: 10,
  className: "shrink-0",
  children: [
    /* @__PURE__ */ jsxDEV2("rect", {
      width: 10,
      height: 10,
      fill: cssColor2(color),
      opacity: 0.4
    }, undefined, false, undefined, this),
    /* @__PURE__ */ jsxDEV2("rect", {
      width: 10,
      height: CAP,
      fill: cssColor2(color)
    }, undefined, false, undefined, this)
  ]
}, undefined, true, undefined, this);
var resolveHighlight = (highlight, totals) => {
  if (!totals.length || highlight === "none")
    return null;
  if (highlight === "last")
    return totals.length - 1;
  if (highlight === "max")
    return totals.indexOf(Math.max(...totals));
  return highlight >= 0 && highlight < totals.length ? highlight : null;
};
var BarChart = ({
  data,
  x,
  series,
  layout = "grouped",
  highlight = "last",
  guide,
  caption,
  height = 240,
  fill = "gradient",
  bloom = "off",
  colors,
  level = 0.75,
  matrix = "bayer4",
  cell,
  axes = true,
  tooltip = true,
  legend,
  interactive = true,
  animate = true,
  format,
  ...props
}) => {
  const stacked = layout !== "grouped";
  const formatValue = useMemo2(() => toFormatter(format), [format]);
  const { values, totals, scale } = useMemo2(() => {
    const raw = data.map((d) => series.map((s) => readValue(d, s.value)));
    const sums = raw.map((row) => row.reduce((a, v) => a + Math.max(0, v), 0));
    const shown = layout === "percent" ? raw.map((row, i) => row.map((v) => Math.max(0, v) / (sums[i] || 1) * 100)) : raw;
    const ref = guide ? [guide.value] : [];
    const range = layout === "stacked" ? niceScale([...sums, ...ref]) : layout === "grouped" ? niceScale([...raw.flat(), ...ref]) : PERCENT_SCALE;
    return { scale: range, totals: sums, values: shown };
  }, [data, series, layout, guide?.value]);
  const highlighted = resolveHighlight(highlight, totals);
  const summary = chartSummary({ data, kind: stacked ? "Stacked bar chart" : "Bar chart", series, x });
  const readout = useMemo2(() => layout !== "percent" ? undefined : (datum) => {
    const idx = data.indexOf(datum);
    return series.map((s, si) => ({
      color: seriesColor(s.color, si, colors),
      label: s.label,
      value: `${formatValue(readValue(datum, s.value))} · ${formatPercent(values[idx]?.[si] ?? 0)}`
    }));
  }, [layout, data, series, colors, formatValue, values]);
  const barsAt = (index, { band, xAt, yAt }) => {
    const row = values[index] ?? [];
    const zero = yAt(0);
    if (stacked) {
      const width = Math.max(2, Math.round(Math.min(MAX_BAR, band * 0.6)));
      const left = Math.round(xAt(index) - width / 2);
      let top = zero, running = 0;
      return row.flatMap((v, si) => {
        if (v <= 0)
          return [];
        running += v;
        const next = Math.round(yAt(running));
        const bottom = top === zero ? Math.round(zero) : top - GAP;
        const h = Math.max(0, bottom - next);
        top = next;
        return h > 0 ? [{ height: h, key: `${index}-${si}`, seriesIndex: si, width, x: left, y: next }] : [];
      });
    }
    const count = row.length;
    const width = Math.max(2, Math.floor(Math.min(MAX_BAR, (band * 0.7 - GAP * (count - 1)) / count)));
    const left = Math.round(xAt(index) - (width * count + GAP * (count - 1)) / 2);
    const base = Math.round(zero);
    return row.map((v, si) => {
      const end = Math.round(yAt(v));
      return { height: Math.abs(base - end), key: `${index}-${si}`, seriesIndex: si, width, x: left + si * (width + GAP), y: Math.min(base, end) };
    });
  };
  const denseFill = (uid, bar, i) => `url(#${uid}-d${i}-${bar.seriesIndex})`;
  const barFill = (uid, bar, i) => fill === "gradient" ? `url(#${uid}-b${i}-${bar.seriesIndex})` : `url(#${uid}-bar-${bar.seriesIndex})`;
  return /* @__PURE__ */ jsxDEV2(CartesianChart, {
    ...props,
    data,
    x,
    series,
    colors,
    scale,
    height,
    axes,
    tooltip,
    legend: legend ?? series.length > 1,
    interactive,
    animate,
    cell,
    formatValue,
    formatTick: layout === "percent" ? formatPercent : formatValue,
    readout,
    swatch: (_, c) => /* @__PURE__ */ jsxDEV2(Swatch, {
      color: c
    }, undefined, false, undefined, this),
    pointsAt: (i, ctx) => barsAt(i, ctx).map((b) => ({ seriesIndex: b.seriesIndex, y: b.y })),
    activeMarks: (i, ctx) => fill === "solid" ? null : /* @__PURE__ */ jsxDEV2("g", {
      clipPath: `url(#${ctx.uid}-bar-clip)`,
      className: "opacity-100 transition-opacity duration-150 ease-out motion-reduce:transition-none starting:opacity-0",
      children: barsAt(i, ctx).map((bar) => /* @__PURE__ */ jsxDEV2("g", {
        opacity: ctx.opacityOf(bar.seriesIndex),
        children: [
          fill !== "gradient" && /* @__PURE__ */ jsxDEV2("rect", {
            x: bar.x,
            y: bar.y,
            width: bar.width,
            height: bar.height,
            fill: cssColor2("--dither-paper"),
            shapeRendering: "crispEdges"
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV2("rect", {
            x: bar.x,
            y: bar.y,
            width: bar.width,
            height: bar.height,
            fill: denseFill(ctx.uid, bar, i),
            shapeRendering: "crispEdges"
          }, undefined, false, undefined, this)
        ]
      }, bar.key, true, undefined, this))
    }, i, false, undefined, this),
    summary,
    footer: caption === undefined && (!guide || layout === "percent") ? undefined : /* @__PURE__ */ jsxDEV2("div", {
      className: "mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[11px] leading-snug text-ink-muted",
      children: [
        caption !== undefined && /* @__PURE__ */ jsxDEV2("span", {
          children: caption
        }, undefined, false, undefined, this),
        guide && layout !== "percent" && /* @__PURE__ */ jsxDEV2("span", {
          className: "ms-auto flex items-center gap-1.5 whitespace-nowrap font-mono tabular-nums",
          children: [
            /* @__PURE__ */ jsxDEV2("span", {
              "aria-hidden": "true",
              className: "w-3 border-t border-dashed border-current"
            }, undefined, false, undefined, this),
            guide.label,
            " ",
            formatValue(guide.value)
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this),
    children: (ctx) => {
      const { uid, cell: px, plot, xAt, yAt, scrubbing, animate: motion, colorOf, opacityOf } = ctx;
      const plotHeight = plot.bottom - plot.top;
      const ramp = { at: 0, edge: "top", extent: plotHeight + px * 8, length: plotHeight * FADE };
      const columns = data.map((_, i) => barsAt(i, ctx));
      const denseIdx = scrubbing || fill === "solid" ? null : highlighted;
      const labelBar = scrubbing || highlighted === null ? undefined : columns[highlighted]?.at(-1);
      const labelVal = highlighted === null ? 0 : layout === "grouped" ? Math.max(...values[highlighted] ?? [0]) : totals[highlighted] ?? 0;
      return /* @__PURE__ */ jsxDEV2(Fragment3, {
        children: [
          /* @__PURE__ */ jsxDEV2("defs", {
            children: [
              series.map((s, si) => /* @__PURE__ */ jsxDEV2(Fragment2, {
                children: [
                  /* @__PURE__ */ jsxDEV2(FillPattern2, {
                    id: `${uid}-bar-${si}`,
                    fill,
                    color: colorOf(si),
                    cell: px,
                    level,
                    floor: FLOOR,
                    matrix,
                    ramp
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV2(FillPattern2, {
                    id: `${uid}-dense-${si}`,
                    fill: "gradient",
                    color: colorOf(si),
                    cell: px,
                    level: 1,
                    floor: Math.max(level, FLOOR),
                    matrix,
                    ramp
                  }, undefined, false, undefined, this)
                ]
              }, s.label, true, undefined, this)),
              columns.flatMap((bars, i) => bars.map((bar) => /* @__PURE__ */ jsxDEV2(Fragment2, {
                children: [
                  fill === "gradient" && /* @__PURE__ */ jsxDEV2("pattern", {
                    id: `${uid}-b${i}-${bar.seriesIndex}`,
                    href: `#${uid}-bar-${bar.seriesIndex}`,
                    y: bar.y
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV2("pattern", {
                    id: `${uid}-d${i}-${bar.seriesIndex}`,
                    href: `#${uid}-dense-${bar.seriesIndex}`,
                    y: bar.y
                  }, undefined, false, undefined, this)
                ]
              }, bar.key, true, undefined, this))),
              /* @__PURE__ */ jsxDEV2("clipPath", {
                id: `${uid}-bar-clip`,
                children: /* @__PURE__ */ jsxDEV2("rect", {
                  x: plot.left,
                  y: plot.top,
                  width: plot.right - plot.left,
                  height: plotHeight + 1
                }, undefined, false, undefined, this)
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this),
          /* @__PURE__ */ jsxDEV2(BloomGroup2, {
            bloom,
            clipPath: `url(#${uid}-bar-clip)`,
            children: columns.flatMap((bars) => bars.map((bar) => /* @__PURE__ */ jsxDEV2("rect", {
              x: bar.x,
              y: bar.y,
              width: bar.width,
              height: bar.height,
              fill: cssColor2(colorOf(bar.seriesIndex)),
              opacity: opacityOf(bar.seriesIndex)
            }, bar.key, false, undefined, this)))
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV2("g", {
            clipPath: `url(#${uid}-bar-clip)`,
            children: columns.map((bars, i) => /* @__PURE__ */ jsxDEV2("g", {
              className: motion ? "ease-(--poetic-ease) translate-y-0 transition-[translate] duration-700 [transform-box:fill-box] motion-reduce:transition-none starting:translate-y-full" : undefined,
              style: motion ? { transitionDelay: `${Math.min(i * 30, 360)}ms` } : undefined,
              children: bars.map((bar) => /* @__PURE__ */ jsxDEV2("g", {
                opacity: opacityOf(bar.seriesIndex),
                className: "transition-opacity duration-200 ease-out motion-reduce:transition-none",
                children: [
                  /* @__PURE__ */ jsxDEV2("rect", {
                    x: bar.x,
                    y: bar.y,
                    width: bar.width,
                    height: bar.height,
                    fill: i === denseIdx ? denseFill(uid, bar, i) : barFill(uid, bar, i),
                    shapeRendering: "crispEdges"
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV2("rect", {
                    x: bar.x,
                    y: bar.y,
                    width: bar.width,
                    height: Math.min(CAP, bar.height),
                    fill: cssColor2(colorOf(bar.seriesIndex)),
                    shapeRendering: "crispEdges"
                  }, undefined, false, undefined, this)
                ]
              }, bar.key, true, undefined, this))
            }, i, false, undefined, this))
          }, undefined, false, undefined, this),
          guide && layout !== "percent" && /* @__PURE__ */ jsxDEV2("line", {
            x1: plot.left,
            x2: plot.right,
            y1: Math.round(yAt(guide.value)) + 0.5,
            y2: Math.round(yAt(guide.value)) + 0.5,
            strokeDasharray: "3 3",
            className: "pointer-events-none stroke-ink-muted"
          }, undefined, false, undefined, this),
          labelBar && highlighted !== null && /* @__PURE__ */ jsxDEV2("text", {
            x: xAt(highlighted),
            y: (layout === "grouped" ? Math.min(labelBar.y, yAt(labelVal)) : labelBar.y) - 6,
            textAnchor: "middle",
            className: "fill-ink ease-(--poetic-ease) font-mono text-[10px] font-medium tabular-nums transition-opacity delay-700 duration-300 motion-reduce:transition-none starting:opacity-0",
            children: formatValue(labelVal)
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this);
    }
  }, undefined, false, undefined, this);
};
// src/components/heatmap.tsx
import { useEffect as useEffect2, useId as useId2, useLayoutEffect as useLayoutEffect2, useMemo as useMemo3, useRef as useRef2, useState as useState2 } from "react";
import { jsxDEV as jsxDEV3, Fragment as Fragment4 } from "react/jsx-dev-runtime";
"use client";
var DAY_MS = 86400000;
var SQUARE = 4;
var PITCH = 5;
var TOP = 20;
var DIMMED2 = 0.18;
var REVEAL_SECONDS = (MOTION2.slow + MOTION2.base * 2) / 1000;
var GLIDE2 = "transition-[transform,opacity] duration-200 ease-(--poetic-ease) motion-reduce:transition-none data-[glide=false]:transition-[opacity]";
var countFmt = new Intl.NumberFormat("en", { maximumFractionDigits: 1 });
var longDate = new Intl.DateTimeFormat("en", { day: "numeric", month: "short", timeZone: "UTC", weekday: "short", year: "numeric" });
var shortDate = new Intl.DateTimeFormat("en", { day: "numeric", month: "short", timeZone: "UTC", year: "numeric" });
var monthFmt = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });
var weekdayFmt = new Intl.DateTimeFormat("en", { timeZone: "UTC", weekday: "short" });
var withUnit = (v, unit) => {
  const t = countFmt.format(v);
  return unit === undefined ? t : typeof unit === "string" ? `${t} ${unit}` : `${t} ${v === 1 ? unit.one : unit.other}`;
};
var dayNumber = (d) => {
  if (typeof d !== "string")
    return Math.floor(d.getTime() / DAY_MS);
  const [y, m, day] = d.slice(0, 10).split("-").map(Number);
  return Math.floor(Date.UTC(y ?? 1970, (m ?? 1) - 1, day ?? 1) / DAY_MS);
};
var dateOf = (day) => new Date(day * DAY_MS);
var bucketOf = (v, max, steps) => v <= 0 ? 0 : Math.min(steps, Math.max(1, Math.ceil(v / max * steps)));
var indexSquares = (squares, rows) => {
  const map = new Map;
  for (const s of squares)
    map.set(s.column * rows + s.row, s);
  return (col, row) => row < 0 || row >= rows || col < 0 ? undefined : map.get(col * rows + row);
};
var buildModel = (props, steps) => {
  if (props.mode === "matrix") {
    const vals = props.data.flatMap((r) => r.filter(Number.isFinite));
    const peak = props.max ?? Math.max(1, ...vals);
    const squares = [];
    let busiest;
    for (let c = 0;c < props.columns.length; c++) {
      for (let r = 0;r < props.rows.length; r++) {
        const raw = props.data[r]?.[c];
        if (raw !== undefined && Number.isFinite(raw)) {
          const value = Math.max(0, raw);
          const sq = { bucket: bucketOf(value, peak, steps), column: c, label: `${props.rows[r] ?? ""} · ${props.columns[c] ?? ""}`, row: r, value };
          if (!busiest || value > busiest.value)
            busiest = sq;
          squares.push(sq);
        }
      }
    }
    const total = vals.reduce((s, v) => s + Math.max(0, v), 0);
    return {
      at: indexSquares(squares, props.rows.length),
      columnLabels: props.columns.map((text, column) => ({ column, text })),
      columns: props.columns.length,
      rowLabels: props.rows.map((text, row) => ({ row, text })),
      rows: props.rows.length,
      squares,
      summary: `Heatmap of ${props.rows.length} rows by ${props.columns.length} columns: ${withUnit(total, props.unit)} in total${busiest ? `, highest at ${busiest.label} with ${withUnit(busiest.value, props.unit)}` : ""}.`
    };
  }
  const weekStart = props.weekStart ?? 0;
  const columns = Math.max(1, props.weeks ?? 53);
  const totals = new Map;
  for (const d of props.data) {
    const day = dayNumber(d.date);
    totals.set(day, (totals.get(day) ?? 0) + (Number.isFinite(d.value) ? d.value : 0));
  }
  const lastDay = totals.size > 0 ? Math.max(...totals.keys()) : 0;
  const lastRow = ((lastDay + 4 - weekStart) % 7 + 7) % 7;
  const firstDay = lastDay - lastRow - (columns - 1) * 7;
  const peak = props.max ?? Math.max(1, ...totals.values());
  const squares = [];
  let total = 0, busiest;
  for (let day = firstDay;day <= lastDay; day++) {
    const value = Math.max(0, totals.get(day) ?? 0);
    const offset = day - firstDay;
    const sq = { bucket: bucketOf(value, peak, steps), column: Math.floor(offset / 7), label: longDate.format(dateOf(day)), row: offset % 7, value };
    total += value;
    if (!busiest || value > busiest.value)
      busiest = sq;
    squares.push(sq);
  }
  const colLabels = [];
  let prevM = dateOf(firstDay).getUTCMonth(), prevC = -10;
  for (let c = 0;c < columns; c++) {
    const date = dateOf(firstDay + c * 7 + 6);
    const m = date.getUTCMonth();
    if ((c === 0 ? date.getUTCDate() <= 7 : m !== prevM) && c - prevC >= 3 && c <= columns - 2) {
      colLabels.push({ column: c, text: monthFmt.format(date) });
      prevC = c;
    }
    prevM = m;
  }
  const rowLabels = [1, 3, 5].map((wd) => {
    const row = (wd - weekStart + 7) % 7;
    return { row, text: weekdayFmt.format(dateOf(firstDay + row)) };
  });
  const busy = !busiest || busiest.value <= 0 ? "" : `, busiest ${busiest.label} with ${withUnit(busiest.value, props.unit)}`;
  return {
    at: indexSquares(squares, 7),
    columnLabels: colLabels,
    columns,
    rowLabels,
    rows: 7,
    squares,
    summary: `Calendar heatmap, ${shortDate.format(dateOf(firstDay))} to ${shortDate.format(dateOf(lastDay))}: ${withUnit(total, props.unit)} in total${busy}.`
  };
};
var MASKS = {
  checker: ["#.#.", ".#.#", "#.#.", ".#.#"],
  dots: ["#.#.", "....", "#.#.", "...."],
  frame: ["####", "#..#", "#..#", "####"],
  pinhole: ["####", "#.##", "##.#", "####"],
  solid: ["####", "####", "####", "####"],
  sparse: ["....", ".#..", "..#.", "...."]
};
var STEP_MASKS = {
  2: ["checker", "solid"],
  3: ["dots", "checker", "solid"],
  4: ["dots", "checker", "frame", "solid"],
  5: ["sparse", "dots", "checker", "frame", "solid"],
  6: ["sparse", "dots", "checker", "frame", "pinhole", "solid"]
};
var squareInked = (x, y, bucket, steps) => {
  const name = STEP_MASKS[steps]?.[bucket - 1];
  return name !== undefined && MASKS[name][y]?.[x] === "#";
};
var ARROWS = { ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1] };
var Swatch2 = ({ bucket, steps, cell, color }) => {
  let path = "";
  for (let y = 0;y < SQUARE; y++)
    for (let x = 0;x < SQUARE; x++)
      if (squareInked(x, y, bucket, steps))
        path += `M${x} ${y}h1v1h-1z`;
  const side = SQUARE * cell;
  return /* @__PURE__ */ jsxDEV3("svg", {
    "aria-hidden": "true",
    width: side,
    height: side,
    className: "block",
    children: /* @__PURE__ */ jsxDEV3("g", {
      transform: `scale(${cell})`,
      shapeRendering: "crispEdges",
      children: [
        /* @__PURE__ */ jsxDEV3("rect", {
          width: SQUARE,
          height: SQUARE,
          className: "fill-well"
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV3("path", {
          d: path,
          fill: cssColor2(color)
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this)
  }, undefined, false, undefined, this);
};
var Heatmap = (allProps) => {
  const {
    steps: rawSteps = 4,
    max,
    unit,
    color = "ink",
    bloom = "off",
    cell,
    legend = true,
    interactive = true,
    animate = true,
    className,
    "aria-label": ariaLabel,
    ...rest
  } = allProps;
  const { mode: _m, data: _d, weeks: _w, weekStart: _ws, rows: _r, columns: _c, ...divProps } = rest;
  const steps = Math.min(6, Math.max(2, Math.round(rawSteps)));
  const ref = useRef2(null);
  const readoutRef = useRef2(null);
  const uid = useId2().replaceAll(":", "");
  const [box, setBox] = useState2({ base: cell ?? 3, width: 0 });
  useEffect2(() => {
    const el = ref.current;
    if (!el)
      return;
    const obs = new ResizeObserver(([e]) => setBox({ base: cell ?? readDitherCell2(el), width: Math.floor(e?.contentRect.width ?? 0) }));
    obs.observe(el);
    return () => obs.disconnect();
  }, [cell]);
  const [reveal, setReveal] = useState2(animate ? 0 : 1);
  useFrameLoop2((time) => {
    const lin = Math.min(1, time / REVEAL_SECONDS);
    setReveal(Math.round((1 - (1 - lin) ** 2) * 30) / 30);
  }, { enabled: animate && reveal < 1, stillTime: REVEAL_SECONDS, target: ref });
  const [hovered, setHovered] = useState2(null);
  const [locked, setLocked] = useState2(null);
  const focusBucket = interactive ? hovered ?? locked : null;
  const full = useMemo3(() => buildModel(allProps, steps), [allProps, steps]);
  const dpr = typeof window === "undefined" ? 1 : window.devicePixelRatio || 1;
  const left = Math.ceil(Math.max(0, ...full.rowLabels.map((l) => l.text.length)) * 6.1) + 8;
  const room = Math.max(0, box.width - left);
  const ideal = room / (full.columns * PITCH - 1);
  const fitCell = Math.max(2, Math.min(box.base, Math.max(1, Math.floor(ideal * dpr)) / dpr));
  const visibleCols = Math.min(full.columns, Math.max(1, Math.floor((room / fitCell + 1) / PITCH)));
  const colLabelTexts = allProps.mode === "matrix" ? full.columnLabels.map((l) => l.text) : [];
  const widestCol = Math.max(0, ...colLabelTexts.map((t) => t.length));
  const labelEvery = widestCol === 0 ? 1 : Math.max(1, Math.ceil((widestCol * 6.1 + 6) / (fitCell * PITCH)));
  const offset = full.columns - visibleCols;
  const model = useMemo3(() => {
    if (offset <= 0)
      return full;
    const squares = full.squares.filter((s) => s.column >= offset).map((s) => ({ ...s, column: s.column - offset }));
    return { ...full, at: indexSquares(squares, full.rows), columns: full.columns - offset, squares };
  }, [full, offset]);
  const paths = useMemo3(() => {
    const ink = Array.from({ length: steps + 1 }, () => "");
    let backing = "";
    const span = model.columns + model.rows * 0.8;
    for (const sq of model.squares) {
      if ((sq.column + sq.row * 0.8) / span <= reveal) {
        const lx = sq.column * PITCH, ty = sq.row * PITCH;
        backing += `M${lx} ${ty}h${SQUARE}v${SQUARE}h${-SQUARE}z`;
        for (let y = 0;y < SQUARE && sq.bucket > 0; y++) {
          for (let x = 0;x < SQUARE; x++)
            if (squareInked(x, y, sq.bucket, steps))
              ink[sq.bucket] += `M${lx + x} ${ty + y}h1v1h-1z`;
        }
      }
    }
    return { backing, ink };
  }, [model, reveal, steps]);
  const [active, setActive] = useState2(null);
  const rafRef = useRef2(0);
  const ptRef = useRef2(null);
  useEffect2(() => () => cancelAnimationFrame(rafRef.current), []);
  const pitch = fitCell * PITCH;
  const gridWidth = left + model.columns * pitch - fitCell;
  const gridHeight = TOP + model.rows * pitch - fitCell;
  const hide = () => setActive((c) => c ? { ...c, glide: false, visible: false } : null);
  const last = model.squares.at(-1);
  const onPointerMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    ptRef.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    if (rafRef.current)
      return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      if (!ptRef.current)
        return;
      const col = Math.floor((ptRef.current.x - left) / pitch);
      const row = Math.floor((ptRef.current.y - TOP) / pitch);
      if (!model.at(col, row)) {
        hide();
        return;
      }
      setActive((c) => c?.column === col && c.row === row && c.visible ? c : { column: col, glide: c?.visible === true, row, visible: true });
    });
  };
  const onPointerLeave = () => {
    ptRef.current = null;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = 0;
    hide();
  };
  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      hide();
      setLocked(null);
      return;
    }
    const from = active ?? { column: last?.column ?? 0, row: last?.row ?? 0 };
    const step = ARROWS[e.key];
    const target = step ? model.at(from.column + step[0], from.row + step[1]) : e.key === "Home" ? model.squares[0] : e.key === "End" ? last : undefined;
    if (!target)
      return;
    e.preventDefault();
    e.stopPropagation();
    setActive({ column: target.column, glide: false, row: target.row, visible: true });
  };
  const { column, row, glide, visible: shown } = active ?? { column: 0, glide: false, row: 0, visible: false };
  const square = model.at(column, row);
  const visible = interactive && shown && square !== undefined;
  const ink = cssColor2(color);
  const maxVal = max ?? Math.max(1, ...model.squares.map((s) => s.value));
  useLayoutEffect2(() => {
    const el = readoutRef.current;
    if (!el || !visible)
      return;
    const ax = left + column * pitch + SQUARE * fitCell / 2;
    const ay = TOP + row * pitch - 2;
    const lx = Math.min(Math.max(0, ax - el.offsetWidth / 2), Math.max(0, gridWidth - el.offsetWidth));
    el.style.transform = `translate3d(${Math.round(lx)}px, ${Math.round(ay - el.offsetHeight - 8)}px, 0)`;
  });
  const bucketLabel = (b) => b === 0 ? "None" : b === steps ? `More than ${withUnit(maxVal * (b - 1) / steps, unit)}` : `Up to ${withUnit(maxVal * b / steps, unit)}`;
  return /* @__PURE__ */ jsxDEV3("div", {
    ...divProps,
    className: cn2("relative w-full", className),
    children: [
      /* @__PURE__ */ jsxDEV3("div", {
        ref,
        className: "relative w-full",
        children: box.width === 0 ? /* @__PURE__ */ jsxDEV3("div", {
          style: { height: TOP + model.rows * pitch }
        }, undefined, false, undefined, this) : /* @__PURE__ */ jsxDEV3("div", {
          ...interactive ? {
            onBlur: hide,
            onFocus: () => setActive((c) => c?.visible ? c : { column: c?.column ?? last?.column ?? 0, glide: false, row: c?.row ?? last?.row ?? 0, visible: true }),
            onKeyDown,
            "aria-describedby": `${uid}-keys`,
            "aria-label": ariaLabel ?? model.summary,
            "aria-roledescription": "heatmap",
            role: "group",
            tabIndex: 0
          } : { "aria-label": ariaLabel ?? model.summary, role: "img" },
          className: "relative rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
          style: { height: gridHeight, width: gridWidth },
          children: [
            /* @__PURE__ */ jsxDEV3("svg", {
              "aria-hidden": "true",
              width: gridWidth,
              height: gridHeight,
              viewBox: `0 0 ${gridWidth} ${gridHeight}`,
              className: "block overflow-visible select-none",
              ...interactive ? { onPointerLeave, onPointerMove } : {},
              children: [
                /* @__PURE__ */ jsxDEV3("g", {
                  "aria-hidden": "true",
                  className: "fill-ink-muted font-mono text-[10px]",
                  children: [
                    model.columnLabels.map(({ column: c, text }) => {
                      const s = c - offset;
                      return s >= 0 && s < visibleCols && s % labelEvery === 0 ? /* @__PURE__ */ jsxDEV3("text", {
                        x: left + s * pitch,
                        y: TOP - 7,
                        children: text
                      }, c, false, undefined, this) : null;
                    }),
                    model.rowLabels.map(({ row: r, text }) => /* @__PURE__ */ jsxDEV3("text", {
                      x: 0,
                      y: TOP + r * pitch + SQUARE * fitCell / 2,
                      dy: "0.34em",
                      children: text
                    }, r, false, undefined, this))
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV3("g", {
                  transform: `translate(${left} ${TOP})`,
                  children: [
                    /* @__PURE__ */ jsxDEV3("g", {
                      transform: `scale(${fitCell})`,
                      shapeRendering: "crispEdges",
                      children: [
                        /* @__PURE__ */ jsxDEV3("path", {
                          d: paths.backing,
                          className: "fill-well"
                        }, undefined, false, undefined, this),
                        /* @__PURE__ */ jsxDEV3(BloomGroup2, {
                          bloom,
                          children: /* @__PURE__ */ jsxDEV3("path", {
                            d: `${paths.ink[steps] ?? ""}${paths.ink[steps - 1] ?? ""}`,
                            fill: ink
                          }, undefined, false, undefined, this)
                        }, undefined, false, undefined, this),
                        paths.ink.map((d, b) => b === 0 ? null : /* @__PURE__ */ jsxDEV3("path", {
                          d,
                          fill: ink,
                          className: "transition-opacity duration-150 ease-out motion-reduce:transition-none",
                          style: { opacity: focusBucket === null || focusBucket === b ? 1 : DIMMED2 }
                        }, b, false, undefined, this))
                      ]
                    }, undefined, true, undefined, this),
                    interactive && /* @__PURE__ */ jsxDEV3("rect", {
                      "data-glide": String(glide),
                      x: -1.5,
                      y: -1.5,
                      width: SQUARE * fitCell + 3,
                      height: SQUARE * fitCell + 3,
                      rx: 1,
                      fill: "none",
                      className: cn2("stroke-ink", GLIDE2),
                      strokeWidth: 1,
                      style: { opacity: visible ? 1 : 0, transform: `translate(${column * pitch}px, ${row * pitch}px)` }
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this),
            interactive && /* @__PURE__ */ jsxDEV3(Fragment4, {
              children: [
                /* @__PURE__ */ jsxDEV3("div", {
                  ref: readoutRef,
                  "aria-hidden": "true",
                  "data-glide": String(glide),
                  className: cn2("bg-primary text-primary-fg pointer-events-none absolute top-0 left-0 z-10 rounded-lg px-2.5 py-1.5 whitespace-nowrap [filter:var(--poetic-bubble-shadow-tooltip)]", GLIDE2),
                  style: { opacity: visible ? 1 : 0 },
                  children: square && /* @__PURE__ */ jsxDEV3(Fragment4, {
                    children: [
                      /* @__PURE__ */ jsxDEV3("div", {
                        className: "text-primary-fg/65 mb-1 font-mono text-[10px] tracking-wide uppercase",
                        children: square.label
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV3("div", {
                        className: "font-mono text-xs font-medium tabular-nums",
                        children: square.value > 0 ? withUnit(square.value, unit) : "None"
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this)
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV3("p", {
                  id: `${uid}-keys`,
                  className: "sr-only",
                  children: "Use the arrow keys to move between squares, Home and End to jump to the first and last, Escape to clear."
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV3("div", {
                  "aria-live": "polite",
                  "aria-atomic": "true",
                  className: "sr-only",
                  children: visible ? `${square.label}: ${square.value > 0 ? withUnit(square.value, unit) : "none"}` : ""
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this)
      }, undefined, false, undefined, this),
      legend && /* @__PURE__ */ jsxDEV3("div", {
        className: "text-ink-muted mt-3 flex items-center justify-end gap-1.5 font-mono text-[10px]",
        children: [
          /* @__PURE__ */ jsxDEV3("span", {
            className: "mr-0.5",
            children: "Less"
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV3("div", {
            className: "flex items-center gap-0.5",
            ...interactive ? { "aria-label": "Levels", role: "group" } : { "aria-hidden": true },
            children: Array.from({ length: steps + 1 }, (_, b) => {
              const sw = /* @__PURE__ */ jsxDEV3(Swatch2, {
                bucket: b,
                steps,
                cell: fitCell,
                color
              }, undefined, false, undefined, this);
              const dim = focusBucket !== null && focusBucket !== b && "opacity-35";
              return interactive ? /* @__PURE__ */ jsxDEV3("button", {
                type: "button",
                "aria-pressed": locked === b,
                "aria-label": bucketLabel(b),
                title: bucketLabel(b),
                onPointerEnter: () => setHovered(b),
                onPointerLeave: () => setHovered(null),
                onFocus: () => setHovered(b),
                onBlur: () => setHovered(null),
                onClick: () => setLocked(locked === b ? null : b),
                onKeyDown: (e) => {
                  if (e.key === "Escape")
                    setLocked(null);
                },
                className: cn2("aria-pressed:ring-ink/40 cursor-pointer rounded-[3px] p-1 transition-opacity duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus aria-pressed:ring-1", dim),
                children: sw
              }, b, false, undefined, this) : /* @__PURE__ */ jsxDEV3("span", {
                className: cn2("p-1", dim),
                children: sw
              }, b, false, undefined, this);
            })
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV3("span", {
            className: "ml-0.5",
            children: "More"
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this)
    ]
  }, undefined, true, undefined, this);
};
export {
  BarChart,
  Heatmap
};
