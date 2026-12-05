'use client';
import {
  cn2
} from "./chunk-8f5m16cv.js";

// src/components/sortable-tree.tsx
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState
} from "react";
import { createPortal } from "react-dom";
import { jsxDEV } from "react/jsx-dev-runtime";
"use client";
var HANDLE_STYLE = { touchAction: "none", WebkitUserSelect: "none", userSelect: "none" };
var reducedMotion = () => typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function getSubtreeRange(items, start) {
  const rootDepth = items[start]?.depth ?? 0;
  let end = start + 1;
  while (end < items.length && (items[end]?.depth ?? 0) > rootDepth)
    end++;
  return [start, end];
}
function spliceSubtree(items, srcIdx, getInsert, maxDepth) {
  const [subStart, subEnd] = getSubtreeRange(items, srcIdx);
  const subtree = items.slice(subStart, subEnd);
  const rest = [...items.slice(0, subStart), ...items.slice(subEnd)];
  const baseDepth = subtree[0]?.depth ?? 0;
  const plan = getInsert(rest, baseDepth);
  if (!plan)
    return [...items];
  const maxSub = subtree.reduce((m, it) => Math.max(m, it.depth ?? 0), baseDepth);
  const delta = Math.max(-baseDepth, Math.min(maxDepth - maxSub, plan.depth - baseDepth));
  rest.splice(Math.max(0, Math.min(rest.length, plan.index)), 0, ...subtree.map((it) => ({ ...it, depth: Math.max(0, (it.depth ?? 0) + delta) })));
  return rest;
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
  return spliceSubtree(items, srcIdx, (rest) => {
    const idx = rest.findIndex((it) => it.id === targetId);
    if (idx === -1)
      return null;
    const td = rest[idx].depth ?? 0;
    if (position === "before")
      return { index: idx, depth: td };
    const [, end] = getSubtreeRange(rest, idx);
    return { index: end, depth: position === "inside" ? Math.min(maxDepth, td + 1) : td };
  }, maxDepth);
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
  const listRef = useRef(null);
  const itemRefs = useRef(new Map);
  const overlayRef = useRef(null);
  const dragRef = useRef(null);
  const prevRectsRef = useRef(null);
  const settlingIdRef = useRef(null);
  const dropTargetRef = useRef(null);
  const indicatorMountedRef = useRef(false);
  const [draggingId, setDraggingId] = useState(null);
  const [draggingSubtreeIds, setDraggingSubtreeIds] = useState(null);
  const [overlay, setOverlay] = useState(null);
  const [dropTarget, setDropTarget] = useState(null);
  const [grabbedId, setGrabbedId] = useState(null);
  const [grabbedSnapshot, setGrabbedSnapshot] = useState(null);
  const [announcement, setAnnouncement] = useState("");
  const announce = useCallback((msg) => {
    setAnnouncement("");
    queueMicrotask(() => setAnnouncement(msg));
  }, []);
  const snapshotRects = useCallback(() => {
    const rects = new Map;
    for (const [id, el] of itemRefs.current)
      rects.set(id, el.getBoundingClientRect());
    prevRectsRef.current = rects;
  }, []);
  const computeDropProjection = useCallback((clientX, clientY, sourceId, originX, initialDepth) => {
    const listEl = listRef.current;
    const srcIdx = items.findIndex((it) => it.id === sourceId);
    if (!listEl || srcIdx === -1)
      return null;
    const [subStart, subEnd] = getSubtreeRange(items, srcIdx);
    const subtree = items.slice(subStart, subEnd);
    const rest = [...items.slice(0, subStart), ...items.slice(subEnd)];
    const entries = rest.flatMap((item) => {
      const el = itemRefs.current.get(item.id);
      return el ? [{ item, rect: el.getBoundingClientRect() }] : [];
    });
    if (!entries.length)
      return null;
    const listRect = listEl.getBoundingClientRect();
    const desiredDepth = allowNesting ? initialDepth + Math.round((clientX - originX) / Math.max(1, indentPx)) : 0;
    let insertIndex = entries.length;
    for (let i = 0;i < entries.length; i++) {
      const { item, rect } = entries[i];
      const split = allowNesting && desiredDepth > (item.depth ?? 0) ? 0.25 : 0.5;
      if (clientY < rect.top + rect.height * split) {
        insertIndex = i;
        break;
      }
    }
    const prev = insertIndex > 0 ? entries[insertIndex - 1] : null;
    const next = insertIndex < entries.length ? entries[insertIndex] : null;
    const baseDepth = subtree[0]?.depth ?? 0;
    const span = subtree.reduce((m, it) => Math.max(m, it.depth ?? 0), baseDepth) - baseDepth;
    const maxAllowed = allowNesting && prev ? Math.min(Math.max(0, maxDepth - span), (prev.item.depth ?? 0) + 1) : 0;
    const minAllowed = next ? Math.min(next.item.depth ?? 0, maxAllowed) : 0;
    const projectedDepth = Math.max(minAllowed, Math.min(maxAllowed, desiredDepth));
    const indicatorY = !prev ? next.rect.top - listRect.top - 1 : !next ? prev.rect.bottom - listRect.top + 1 : next.rect.top - prev.rect.bottom <= 12 ? (prev.rect.bottom + next.rect.top) / 2 - listRect.top : prev.rect.bottom - listRect.top + 1;
    let targetId, position;
    if (prev && projectedDepth > (prev.item.depth ?? 0)) {
      targetId = prev.item.id;
      position = "inside";
    } else if (prev) {
      let sibling = prev.item;
      for (let i = insertIndex - 1;i >= 0; i--) {
        if ((entries[i].item.depth ?? 0) <= projectedDepth) {
          sibling = entries[i].item;
          break;
        }
      }
      targetId = sibling.id;
      position = "after";
    } else {
      targetId = next.item.id;
      position = "before";
    }
    return { insertIndex, projectedDepth, indicatorY, targetId, position };
  }, [allowNesting, indentPx, items, maxDepth]);
  const finishDrag = useCallback((canceled) => {
    const drag = dragRef.current;
    if (!drag)
      return;
    const proj = canceled ? null : dropTargetRef.current;
    dragRef.current = null;
    dropTargetRef.current = null;
    indicatorMountedRef.current = false;
    document.documentElement.removeAttribute("data-poetic-dragging");
    const src = items.find((it) => it.id === drag.id);
    const canSettle = !reducedMotion() && typeof HTMLElement !== "undefined" && typeof HTMLElement.prototype.animate === "function";
    if (proj && src) {
      const srcIdx = items.findIndex((it) => it.id === drag.id);
      const nextItems = srcIdx === -1 ? [...items] : spliceSubtree(items, srcIdx, () => ({ index: proj.insertIndex, depth: proj.projectedDepth }), maxDepth);
      if (nextItems.length !== items.length || nextItems.some((it, i) => it.id !== items[i]?.id || (it.depth ?? 0) !== (items[i]?.depth ?? 0))) {
        snapshotRects();
        if (canSettle)
          settlingIdRef.current = drag.id;
        onMove({ sourceId: drag.id, targetId: proj.targetId, position: proj.position, nextItems });
        const tgt = items.find((it) => it.id === proj.targetId);
        if (tgt)
          announce(`Moved ${src.label} ${proj.position} ${tgt.label}`);
      }
    }
    setDraggingId(null);
    setDraggingSubtreeIds(null);
    setDropTarget(null);
    if (src && canSettle) {
      settlingIdRef.current = drag.id;
      setOverlay({ item: src, originRect: drag.originRect, x: drag.dx, y: drag.dy, tilt: drag.tilt, phase: "settling" });
    } else {
      settlingIdRef.current = null;
      setOverlay(null);
    }
  }, [announce, items, maxDepth, onMove, snapshotRects]);
  useLayoutEffect(() => {
    const prevRects = prevRectsRef.current;
    if (!prevRects)
      return;
    prevRectsRef.current = null;
    if (reducedMotion())
      return;
    for (const item of items) {
      if (item.id === settlingIdRef.current)
        continue;
      const prev = prevRects.get(item.id), el = itemRefs.current.get(item.id);
      if (!prev || !el || typeof el.animate !== "function")
        continue;
      const next = el.getBoundingClientRect();
      const dx = prev.left - next.left, dy = prev.top - next.top;
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5)
        continue;
      el.animate([{ transform: `translate3d(${dx}px, ${dy}px, 0)` }, { transform: "translate3d(0, 0, 0)" }], { duration: 220, easing: "cubic-bezier(0.23, 1, 0.32, 1)" });
    }
  }, [items]);
  useLayoutEffect(() => {
    if (!overlay || overlay.phase !== "settling")
      return;
    const overlayEl = overlayRef.current, landedEl = itemRefs.current.get(overlay.item.id);
    const landedItem = items.find((it) => it.id === overlay.item.id);
    if (!overlayEl || !landedEl || !landedItem || typeof overlayEl.animate !== "function") {
      settlingIdRef.current = null;
      setOverlay(null);
      return;
    }
    const d = landedItem.depth ?? 0, lr = landedEl.getBoundingClientRect();
    let done = false;
    const cleanup = () => {
      if (!done) {
        done = true;
        settlingIdRef.current = null;
        setOverlay(null);
      }
    };
    const anim = overlayEl.animate([
      { transform: `translate3d(${overlay.x}px, ${overlay.y}px, 0) scale(1.02) rotate(${overlay.tilt}deg)`, width: `${overlay.originRect.width}px` },
      { transform: `translate3d(${lr.left + d * indentPx - overlay.originRect.left}px, ${lr.top - overlay.originRect.top}px, 0) scale(1) rotate(0deg)`, width: `${Math.max(40, lr.width - d * indentPx)}px` }
    ], { duration: 200, easing: "cubic-bezier(0.23, 1, 0.32, 1)", fill: "forwards" });
    anim.onfinish = anim.oncancel = cleanup;
    const timer = window.setTimeout(cleanup, 260);
    return () => {
      window.clearTimeout(timer);
      anim.cancel();
    };
  }, [indentPx, items, overlay]);
  useEffect(() => {
    if (!draggingId)
      return;
    const reduced = reducedMotion();
    let rafId = 0;
    const applyTransform = (now) => {
      const drag = dragRef.current, el = overlayRef.current;
      if (!drag || !el)
        return;
      const scale = reduced ? 1 : 1 + 0.02 * (1 - (1 - Math.min(1, (now - drag.startTime) / 130)) ** 3);
      if (!reduced) {
        drag.tilt += (Math.max(-1.8, Math.min(1.8, drag.vx * 0.14)) - drag.tilt) * 0.22;
        drag.vx *= 0.8;
        if (Math.abs(drag.tilt) < 0.02)
          drag.tilt = 0;
      } else
        drag.tilt = 0;
      el.style.transform = `translate3d(${drag.dx}px, ${drag.dy}px, 0) scale(${scale}) rotate(${drag.tilt}deg)`;
    };
    const tick = (now) => {
      if (!dragRef.current)
        return;
      applyTransform(now);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    const onMovePtr = (e) => {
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
      if (prev !== next && (!prev || !next || prev.insertIndex !== next.insertIndex || prev.projectedDepth !== next.projectedDepth || Math.abs(prev.indicatorY - next.indicatorY) >= 0.5 || prev.targetId !== next.targetId || prev.position !== next.position)) {
        dropTargetRef.current = next;
        setDropTarget(next);
      }
    };
    const onUpPtr = (e) => {
      const drag = dragRef.current;
      if (!drag || drag.pointerId !== e.pointerId)
        return;
      drag.dx = e.clientX - drag.originX;
      drag.dy = e.clientY - drag.originY;
      dropTargetRef.current = computeDropProjection(e.clientX, e.clientY, drag.id, drag.originX, drag.initialDepth);
      finishDrag(false);
    };
    const onCancel = () => finishDrag(true);
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        finishDrag(true);
        announce("Reordering canceled");
      }
    };
    document.addEventListener("pointermove", onMovePtr);
    document.addEventListener("pointerup", onUpPtr);
    document.addEventListener("pointercancel", onCancel);
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("pointermove", onMovePtr);
      document.removeEventListener("pointerup", onUpPtr);
      document.removeEventListener("pointercancel", onCancel);
      window.removeEventListener("keydown", onKey);
    };
  }, [announce, computeDropProjection, draggingId, finishDrag]);
  const startPointerDrag = useCallback((e, item) => {
    if (item.disabled || e.button !== 0)
      return;
    e.preventDefault();
    const idx = items.findIndex((it) => it.id === item.id);
    if (idx === -1)
      return;
    const [s, end] = getSubtreeRange(items, idx);
    const subtreeIds = new Set(items.slice(s, end).map((it) => it.id));
    const depth = item.depth ?? 0;
    const r = itemRefs.current.get(item.id)?.getBoundingClientRect();
    const originRect = r ? { left: r.left + depth * indentPx, top: r.top, width: Math.max(40, r.width - depth * indentPx), height: r.height } : { left: e.clientX, top: e.clientY, width: 200, height: 32 };
    settlingIdRef.current = null;
    indicatorMountedRef.current = false;
    dropTargetRef.current = null;
    dragRef.current = { id: item.id, pointerId: e.pointerId, originX: e.clientX, originY: e.clientY, originRect, initialDepth: depth, dx: 0, dy: 0, lastX: e.clientX, vx: 0, tilt: 0, startTime: performance.now() };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
    document.documentElement.setAttribute("data-poetic-dragging", "");
    setDraggingId(item.id);
    setDraggingSubtreeIds(subtreeIds);
    setDropTarget(null);
    setOverlay({ item, originRect, x: 0, y: 0, tilt: 0, phase: "dragging" });
  }, [indentPx, items]);
  const handleKeyDown = useCallback((e, item) => {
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
        onMove({ sourceId: item.id, targetId: item.id, position: "before", nextItems: [...grabbedSnapshot] });
      }
      setGrabbedId(null);
      setGrabbedSnapshot(null);
      announce(`Canceled moving ${item.label}`);
    } else if (e.key === "ArrowUp" && idx > 0) {
      e.preventDefault();
      const prev = items[idx - 1];
      snapshotRects();
      onMove({ sourceId: item.id, targetId: prev.id, position: "before", nextItems: reorderTreeItems(items, item.id, prev.id, "before", maxDepth) });
      announce(`Moved ${item.label} before ${prev.label}`);
    } else if (e.key === "ArrowDown" && idx < items.length - 1) {
      e.preventDefault();
      const [, subEnd] = getSubtreeRange(items, idx);
      if (subEnd < items.length) {
        const next = items[subEnd];
        snapshotRects();
        onMove({ sourceId: item.id, targetId: next.id, position: "after", nextItems: reorderTreeItems(items, item.id, next.id, "after", maxDepth) });
        announce(`Moved ${item.label} after ${next.label}`);
      }
    } else if (allowNesting && e.key === "ArrowRight" && idx > 0) {
      e.preventDefault();
      const prev = items[idx - 1];
      snapshotRects();
      onMove({ sourceId: item.id, targetId: prev.id, position: "inside", nextItems: reorderTreeItems(items, item.id, prev.id, "inside", maxDepth) });
      announce(`Nested ${item.label} inside ${prev.label}`);
    } else if (allowNesting && e.key === "ArrowLeft" && (item.depth ?? 0) > 0) {
      e.preventDefault();
      const [s, end] = getSubtreeRange(items, idx);
      snapshotRects();
      onMove({ sourceId: item.id, targetId: item.id, position: "after", nextItems: items.map((it, i) => i >= s && i < end ? { ...it, depth: Math.max(0, (it.depth ?? 0) - 1) } : it) });
      announce(`Outdented ${item.label}`);
    }
  }, [allowNesting, announce, grabbedId, grabbedSnapshot, items, maxDepth, onMove, snapshotRects]);
  useEffect(() => {
    if (dropTarget)
      indicatorMountedRef.current = true;
  }, [dropTarget]);
  const activeDrag = dragRef.current;
  const ox = overlay?.phase === "dragging" && activeDrag ? activeDrag.dx : overlay?.x ?? 0;
  const oy = overlay?.phase === "dragging" && activeDrag ? activeDrag.dy : overlay?.y ?? 0;
  const ot = overlay?.phase === "dragging" && activeDrag ? activeDrag.tilt : overlay?.tilt ?? 0;
  return /* @__PURE__ */ jsxDEV("div", {
    ref: listRef,
    role: "list",
    "aria-label": ariaLabel,
    "data-slot": "sortable-tree",
    className: cn2("relative flex flex-col gap-0.5", className),
    children: [
      /* @__PURE__ */ jsxDEV("div", {
        role: "status",
        "aria-live": "polite",
        className: "sr-only",
        children: announcement
      }, undefined, false, undefined, this),
      dropTarget && /* @__PURE__ */ jsxDEV("div", {
        "aria-hidden": "true",
        "data-slot": "sortable-tree-indicator",
        "data-depth": dropTarget.projectedDepth,
        style: { transform: `translate3d(0, ${dropTarget.indicatorY}px, 0)`, left: `${dropTarget.projectedDepth * indentPx + 4}px`, right: "4px" },
        className: cn2("pointer-events-none absolute top-0 z-20 -mt-[1px] flex items-center", indicatorMountedRef.current && "transition-[transform,left,opacity] duration-150 ease-(--poetic-ease) motion-reduce:transition-none"),
        children: [
          /* @__PURE__ */ jsxDEV("span", {
            className: "-ml-[3px] h-[6px] w-[6px] shrink-0 rounded-full border-[1.5px] border-ink bg-canvas"
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV("span", {
            className: "h-[2px] flex-1 rounded-full bg-ink"
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this),
      items.map((item) => {
        const isDragging = draggingId === item.id;
        const isInSubtree = draggingSubtreeIds?.has(item.id) ?? false;
        const isSettling = overlay?.phase === "settling" && overlay.item.id === item.id;
        const isGrabbed = grabbedId === item.id;
        const dropPosition = dropTarget?.targetId === item.id && dropTarget.position === "inside" ? "inside" : null;
        const depth = item.depth ?? 0;
        return /* @__PURE__ */ jsxDEV("div", {
          role: "listitem",
          ref: (n) => {
            if (n)
              itemRefs.current.set(item.id, n);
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
          onDragLeave: onExternalDrop ? (e) => e.currentTarget.removeAttribute("data-drop-active") : undefined,
          onDrop: onExternalDrop ? (e) => {
            e.preventDefault();
            e.currentTarget.removeAttribute("data-drop-active");
            const raw = e.dataTransfer?.getData("application/x-poetic-card");
            let payload = raw;
            if (raw)
              try {
                payload = JSON.parse(raw);
              } catch {}
            onExternalDrop(item.id, payload);
          } : undefined,
          style: { paddingLeft: depth > 0 ? `${depth * indentPx}px` : undefined, opacity: isSettling ? 0 : isInSubtree ? 0.3 : undefined },
          className: cn2("relative rounded-lg transition-[padding-left,background-color,box-shadow,opacity] duration-150 ease-(--poetic-ease) motion-reduce:transition-none data-grabbed:bg-surface-raised data-grabbed:shadow-control data-drop-active:bg-accent-soft data-drop-active:ring-1 data-drop-active:ring-accent-edge data-[drop-position=inside]:bg-well/65", itemClassName),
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
              style: HANDLE_STYLE
            }
          })
        }, item.id, false, undefined, this);
      }),
      overlay && typeof document !== "undefined" && createPortal(/* @__PURE__ */ jsxDEV("div", {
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
          transform: `translate3d(${ox}px, ${oy}px, 0) scale(${overlay.phase === "dragging" ? 1.02 : 1}) rotate(${ot}deg)`,
          willChange: "transform"
        },
        className: cn2("pointer-events-none z-50 rounded-lg bg-surface-raised shadow-overlay ring-1 ring-border-strong/60", itemClassName),
        children: renderItem(overlay.item, {
          isDragging: true,
          isGrabbed: false,
          dropPosition: null,
          depth: 0,
          handleProps: { role: "button", tabIndex: -1, "aria-label": `Reorder ${overlay.item.label}`, "aria-pressed": false, onPointerDown: () => {}, onKeyDown: () => {}, style: HANDLE_STYLE }
        })
      }, undefined, false, undefined, this), document.body)
    ]
  }, undefined, true, undefined, this);
}
export {
  SortableTree,
  reorderTreeItems
};
