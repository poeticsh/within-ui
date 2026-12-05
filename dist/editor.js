'use client';
import {
  cn2
} from "./chunk-8f5m16cv.js";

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
  COMMAND_PRIORITY_LOW,
  FORMAT_TEXT_COMMAND,
  SELECTION_CHANGE_COMMAND
} from "lexical";
import {
  useCallback as useCallback2,
  useEffect as useEffect3,
  useImperativeHandle,
  useMemo as useMemo2,
  useRef as useRef2,
  useState as useState2
} from "react";

// src/components/rich-editor/highlights-plugin.tsx
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { useEffect } from "react";
"use client";
var TONES = ["provenance", "cloze-hint", "cloze-active", "entity-a", "entity-b", "coach", "deck", "operator"];
var activeHighlights = new Map;
var BLOCK_TAGS = new Set(["P", "DIV", "LI", "H1", "H2", "H3", "BLOCKQUOTE", "TR"]);
function syncGlobalHighlights() {
  const css = globalThis.CSS;
  const HighlightCtor = globalThis.Highlight;
  if (!css?.highlights || !HighlightCtor)
    return;
  for (const tone of TONES) {
    const name = `poetic-hl-${tone}`;
    const merged = [];
    for (const buckets of activeHighlights.values()) {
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
  let offset = 0, firstBlock = true;
  const walk = (el) => {
    if (el.nodeType === Node.TEXT_NODE) {
      const len = el.textContent?.length ?? 0;
      if (len > 0) {
        segments.push({ node: el, start: offset, end: offset + len });
        offset += len;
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
    if (BLOCK_TAGS.has(htmlEl.tagName) && htmlEl !== root) {
      if (!firstBlock)
        offset += 1;
      firstBlock = false;
    }
    for (let i = 0;i < htmlEl.childNodes.length; i++)
      walk(htmlEl.childNodes[i]);
  };
  walk(root);
  return segments;
}
function buildRange(segments, start, end) {
  if (end <= start || !segments.length)
    return null;
  let sNode = null, sOff = 0, eNode = null, eOff = 0;
  for (const seg of segments) {
    if (!sNode && start >= seg.start && start < seg.end) {
      sNode = seg.node;
      sOff = start - seg.start;
    }
    if (end > seg.start && end <= seg.end) {
      eNode = seg.node;
      eOff = end - seg.start;
      break;
    }
  }
  if (!sNode || !eNode)
    return null;
  const range = document.createRange();
  range.setStart(sNode, sOff);
  range.setEnd(eNode, eOff);
  return range;
}
function getOffsetFromPoint(root, x, y) {
  const doc = document;
  const pos = doc.caretPositionFromPoint?.(x, y);
  const r = pos ? null : doc.caretRangeFromPoint?.(x, y);
  const targetNode = pos?.offsetNode ?? r?.startContainer ?? null;
  const targetOffset = pos?.offset ?? r?.startOffset ?? 0;
  if (!targetNode || targetNode.nodeType !== Node.TEXT_NODE)
    return null;
  const seg = collectTextSegments(root).find((s) => s.node === targetNode);
  return seg ? seg.start + targetOffset : null;
}
function HighlightsPlugin({
  highlights,
  onHighlightClick
}) {
  const [editor] = useLexicalComposerContext();
  useEffect(() => {
    const key = Symbol("hl");
    let rafId = 0;
    const apply = () => {
      rafId = 0;
      const root = editor.getRootElement();
      if (!root || !highlights?.length) {
        if (activeHighlights.delete(key))
          syncGlobalHighlights();
        return;
      }
      const buckets = new Map;
      const segs = collectTextSegments(root);
      for (const h of highlights) {
        const range = buildRange(segs, h.start, h.end);
        if (!range)
          continue;
        const name = `poetic-hl-${h.tone}`;
        const list = buckets.get(name);
        if (list)
          list.push(range);
        else
          buckets.set(name, [range]);
      }
      if (buckets.size)
        activeHighlights.set(key, buckets);
      else
        activeHighlights.delete(key);
      syncGlobalHighlights();
    };
    apply();
    const unreg = editor.registerUpdateListener(() => {
      if (!rafId)
        rafId = requestAnimationFrame(apply);
    });
    return () => {
      unreg();
      if (rafId)
        cancelAnimationFrame(rafId);
      if (activeHighlights.delete(key))
        syncGlobalHighlights();
    };
  }, [editor, highlights]);
  useEffect(() => {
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
  createContext,
  useCallback,
  useContext,
  useEffect as useEffect2,
  useLayoutEffect,
  useMemo,
  useRef,
  useState
} from "react";
import { createPortal } from "react-dom";
import { jsxDEV, Fragment } from "react/jsx-dev-runtime";
"use client";
var DEFAULT_MATH_DELIMITERS = { inline: ["$", "$"], display: ["$$", "$$"] };
var MathEditorContext = createContext({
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
    return { html: katex.renderToString(trimmed, { displayMode: display, output: "mathml", throwOnError: true, strict: "ignore" }), error: "" };
  } catch (err) {
    return { html: "", error: (err instanceof Error ? err.message : String(err)).replace(/^KaTeX parse error:\s*/i, "") };
  }
}
function renderTexToMathML(tex, display) {
  const res = renderTex(tex, display);
  if (res.html)
    return res.html;
  try {
    return katex.renderToString(tex, { displayMode: display, output: "mathml", throwOnError: false, strict: "ignore" });
  } catch {
    return tex;
  }
}
function placeCaretAroundMath(editor, nodeKey, side) {
  editor.update(() => {
    const node = $getNodeByKey(nodeKey);
    if (!node)
      return;
    if (side === "before")
      node.selectPrevious();
    else
      node.selectNext(0, 0);
  });
  editor.focus();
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
  const popRef = useRef(null);
  const cardRef = useRef(null);
  const inputRef = useRef(null);
  const position = useCallback(() => {
    const pop = popRef.current, anchor = anchorRef.current;
    if (!pop || !anchor)
      return;
    const r = anchor.getBoundingClientRect();
    if (!r.width && !r.height)
      return;
    const below = r.bottom + 6, above = r.top - 6 - pop.offsetHeight;
    const side = below + pop.offsetHeight <= window.innerHeight - 8 || above < 8 ? "bottom" : "top";
    const x = Math.min(Math.max(r.left, 8), Math.max(8, window.innerWidth - 8 - pop.offsetWidth));
    pop.dataset.side = side;
    pop.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(side === "bottom" ? below : above)}px, 0)`;
    pop.style.visibility = "visible";
  }, [anchorRef]);
  useLayoutEffect(() => {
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
      const reduced = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      card.animate(reduced ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: "translateY(12px) scale(0.96)", filter: "blur(3px)" }, { opacity: 1, transform: "translateY(0px) scale(1)", filter: "blur(0px)" }], { duration: reduced ? 100 : 240, easing: reduced ? "ease-out" : "cubic-bezier(0.22, 1, 0.36, 1)", fill: "both" });
    }
    const ro = new ResizeObserver(position);
    ro.observe(pop);
    if (anchorRef.current)
      ro.observe(anchorRef.current);
    window.addEventListener("scroll", position, true);
    window.addEventListener("resize", position);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", position, true);
      window.removeEventListener("resize", position);
    };
  }, [anchorRef, position]);
  useEffect2(() => {
    position();
  }, [draft, display, error, position]);
  useEffect2(() => {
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
  useLayoutEffect(() => {
    const el = inputRef.current;
    if (!el)
      return;
    el.style.height = "auto";
    el.style.height = `${Math.min(Math.max(el.scrollHeight, 24), 160)}px`;
  }, [draft]);
  if (typeof document === "undefined")
    return null;
  return createPortal(/* @__PURE__ */ jsxDEV("div", {
    ref: popRef,
    popover: "manual",
    "data-testid": "math-popover",
    className: "poetic-math-popover",
    style: { position: "fixed", inset: "0 auto auto 0", margin: 0, border: "none", padding: 0, background: "transparent", overflow: "visible", zIndex: 70, minWidth: 260, maxWidth: "min(460px, calc(100vw - 16px))" },
    onMouseDown: (e) => {
      if (e.target !== inputRef.current)
        e.preventDefault();
    },
    children: /* @__PURE__ */ jsxDEV("div", {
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
        /* @__PURE__ */ jsxDEV("textarea", {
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
            if (!popRef.current?.contains(e.relatedTarget))
              onCommit("after");
          },
          onKeyDown: (e) => {
            const stop = () => {
              e.preventDefault();
              e.stopPropagation();
            };
            if (e.key === "Enter" && !e.shiftKey) {
              stop();
              onCommit("after");
            } else if (e.key === "Escape") {
              stop();
              onCancel();
            } else if (e.key === "Backspace" && draft === "") {
              stop();
              onDeleteEmpty();
            } else if (e.key === "ArrowLeft" && e.currentTarget.selectionStart === 0 && e.currentTarget.selectionEnd === 0) {
              stop();
              onExitEdge("before");
            } else if (e.key === "ArrowRight" && e.currentTarget.selectionStart === draft.length && e.currentTarget.selectionEnd === draft.length) {
              stop();
              onExitEdge("after");
            } else if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === "e") {
              stop();
              onToggleDisplay();
            }
          },
          className: "block w-full resize-none bg-transparent font-mono text-[13px] leading-[1.45] text-ink outline-none placeholder:text-ink-subtle"
        }, undefined, false, undefined, this),
        error && /* @__PURE__ */ jsxDEV("div", {
          role: "status",
          "aria-live": "polite",
          "data-testid": "math-error",
          className: "mt-1.5 text-[11.5px] leading-snug text-danger-ink",
          children: error
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV("div", {
          className: "poetic-math-popover-footer mt-2 flex items-center justify-between gap-2 border-t border-border pt-1.5",
          children: [
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              tabIndex: -1,
              "data-testid": "math-toggle-display",
              "aria-label": display ? "Switch to inline equation" : "Switch to block equation",
              onMouseDown: (e) => e.preventDefault(),
              onClick: onToggleDisplay,
              className: "inline-flex h-6 cursor-pointer items-center rounded px-1.5 text-[11.5px] font-medium text-ink-muted transition-[background-color,color,scale] duration-150 hover:bg-surface-subtle hover:text-ink active:scale-[0.96]",
              children: display ? "Block" : "Inline"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              tabIndex: -1,
              "data-testid": "math-done",
              onMouseDown: (e) => e.preventDefault(),
              onClick: () => onCommit("after"),
              className: "inline-flex h-6 cursor-pointer items-center gap-1 rounded bg-ink px-2 text-[11.5px] font-medium text-surface transition-[opacity,scale] duration-150 hover:opacity-90 active:scale-[0.96]",
              children: [
                "Done ",
                /* @__PURE__ */ jsxDEV("span", {
                  className: "opacity-70",
                  children: "↵"
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this)
  }, undefined, false, undefined, this), document.body);
}
function MathComponent({ tex, display, nodeKey }) {
  const [editor] = useLexicalComposerContext2();
  const { activeKey, openOpts, openMath, closeMath, delimiters } = useContext(MathEditorContext);
  const editing = activeKey === nodeKey;
  const [draft, setDraft] = useState(tex);
  const [draftDisplay, setDraftDisplay] = useState(display);
  const nodeRef = useRef(null);
  const initialRef = useRef({ tex, display });
  const committedRef = useRef(false);
  useEffect2(() => {
    if (!editing) {
      setDraft(tex);
      setDraftDisplay(display);
    } else {
      initialRef.current = { tex, display };
      committedRef.current = false;
    }
  }, [editing, tex, display]);
  const previewTex = editing && openOpts.closeTrigger === "$$" && draft.endsWith("$") && !draft.endsWith("\\$") && !draft.endsWith("$$") ? draft.slice(0, -1) : editing ? draft : tex;
  const activeDisplay = editing ? draftDisplay : display;
  const rendered = useMemo(() => renderTex(previewTex, activeDisplay), [previewTex, activeDisplay]);
  const lastGoodRef = useRef(rendered.html);
  if (rendered.html)
    lastGoodRef.current = rendered.html;
  else if (!previewTex.trim())
    lastGoodRef.current = "";
  const displayHtml = rendered.html || lastGoodRef.current;
  const isStale = Boolean(editing && rendered.error && displayHtml);
  const removeNode = useCallback(() => {
    editor.update(() => {
      const node = $getNodeByKey(nodeKey);
      if (!node || !$isMathNode(node))
        return;
      node.selectPrevious();
      node.remove();
    });
    editor.focus();
  }, [editor, nodeKey]);
  const commit = useCallback((nextTex, nextDisplay, side = "after") => {
    if (committedRef.current)
      return;
    committedRef.current = true;
    const trimmed = nextTex.trim();
    closeMath(nodeKey);
    if (!trimmed) {
      removeNode();
      return;
    }
    editor.update(() => {
      const node = $getNodeByKey(nodeKey);
      if (!node || !$isMathNode(node))
        return;
      if (trimmed !== node.getTex())
        node.setTex(trimmed);
      if (nextDisplay !== node.isDisplay())
        node.setDisplay(nextDisplay);
    });
    placeCaretAroundMath(editor, nodeKey, side);
  }, [closeMath, editor, nodeKey, removeNode]);
  const cancel = useCallback(() => {
    if (committedRef.current)
      return;
    committedRef.current = true;
    closeMath(nodeKey);
    const { tex: origTex, display: origDisplay } = initialRef.current;
    if (openOpts.isNew && !origTex.trim()) {
      removeNode();
      return;
    }
    setDraft(origTex.trim());
    setDraftDisplay(origDisplay);
    placeCaretAroundMath(editor, nodeKey, "after");
  }, [closeMath, editor, nodeKey, openOpts.isNew, removeNode]);
  const deleteEmpty = useCallback(() => {
    if (committedRef.current)
      return;
    committedRef.current = true;
    closeMath(nodeKey);
    removeNode();
  }, [closeMath, nodeKey, removeNode]);
  const handleDraftChange = useCallback((next) => {
    const trig = openOpts.closeTrigger;
    if (trig && next.endsWith(trig)) {
      const before = next.slice(0, -trig.length);
      if (!(trig === "$$" && before.endsWith("\\")) && before.trim()) {
        commit(before, draftDisplay, "after");
        return;
      }
    }
    setDraft(next);
  }, [commit, draftDisplay, openOpts.closeTrigger]);
  const [openDelim, closeDelim] = activeDisplay ? delimiters.display : delimiters.inline;
  const trimmedPreview = previewTex.trim();
  return /* @__PURE__ */ jsxDEV(Fragment, {
    children: [
      /* @__PURE__ */ jsxDEV("span", {
        ref: nodeRef,
        role: "button",
        tabIndex: 0,
        "data-testid": activeDisplay ? "math-node-display" : "math-node-inline",
        "data-editing": editing ? "true" : undefined,
        "data-stale": isStale ? "true" : undefined,
        "data-tex": previewTex,
        "data-poetic-math-len": trimmedPreview ? openDelim.length + trimmedPreview.length + closeDelim.length : 0,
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
        className: `${activeDisplay ? "poetic-math-display my-1.5 block rounded-md px-2.5 py-2 text-center" : "poetic-math-inline inline-block rounded px-1 align-baseline"} cursor-pointer transition-colors ${editing ? "bg-surface-subtle ring-1 ring-border-strong" : "hover:bg-surface-subtle"}`,
        children: displayHtml ? /* @__PURE__ */ jsxDEV("span", {
          className: isStale ? "opacity-45" : undefined,
          dangerouslySetInnerHTML: { __html: displayHtml }
        }, undefined, false, undefined, this) : /* @__PURE__ */ jsxDEV("span", {
          className: "italic text-[0.92em] text-ink-subtle",
          children: "New equation"
        }, undefined, false, undefined, this)
      }, undefined, false, undefined, this),
      editing && /* @__PURE__ */ jsxDEV(MathEditPopover, {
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
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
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
  static importJSON(s) {
    return $createMathNode(s.tex, s.display);
  }
  static importDOM() {
    return {
      span: (el) => el.hasAttribute("data-poetic-math") ? { conversion: (n) => ({ node: $createMathNode(n.getAttribute("data-poetic-math") ?? "", n.getAttribute("data-poetic-math-display") === "true") }), priority: 2 } : null
    };
  }
  constructor(tex, display = false, key) {
    super(key);
    this.__tex = tex;
    this.__display = display;
  }
  exportJSON() {
    return { ...super.exportJSON(), type: "math", version: 1, tex: this.__tex, display: this.__display };
  }
  exportDOM() {
    const el = document.createElement("span");
    el.setAttribute("data-poetic-math", this.__tex);
    el.setAttribute("data-poetic-math-display", String(this.__display));
    el.textContent = this.__display ? `$$${this.__tex}$$` : `$${this.__tex}$`;
    return { element: el };
  }
  getTex() {
    return this.getLatest().__tex;
  }
  isDisplay() {
    return this.getLatest().__display;
  }
  setTex(tex) {
    this.getWritable().__tex = tex;
  }
  setDisplay(display) {
    this.getWritable().__display = display;
  }
  createDOM(_config) {
    const el = document.createElement(this.__display ? "div" : "span");
    el.className = this.__display ? "poetic-math-block-wrap" : "poetic-math-inline-wrap";
    return el;
  }
  updateDOM(prev) {
    return prev.__display !== this.__display;
  }
  getTextContent() {
    return this.__display ? `$$${this.__tex}$$` : `$${this.__tex}$`;
  }
  isInline() {
    return !this.__display;
  }
  decorate() {
    return /* @__PURE__ */ jsxDEV(MathComponent, {
      tex: this.__tex,
      display: this.__display,
      nodeKey: this.__key
    }, undefined, false, undefined, this);
  }
}
var $createMathNode = (tex, display = false) => new MathNode(tex, display);
var $isMathNode = (node) => node instanceof MathNode;
function findAdjacentMathNode(dir) {
  const sel = $getSelection();
  if (!$isRangeSelection(sel) || !sel.isCollapsed())
    return null;
  const { anchor } = sel;
  const node = anchor.getNode();
  if ($isTextNode(node)) {
    if (dir === "before" ? anchor.offset > 0 : anchor.offset < node.getTextContentSize())
      return null;
    const sib = dir === "before" ? node.getPreviousSibling() : node.getNextSibling();
    return $isMathNode(sib) ? sib : null;
  }
  if ($isElementNode(node)) {
    const idx = dir === "before" ? anchor.offset - 1 : anchor.offset;
    if (idx < 0)
      return null;
    const child = node.getChildAtIndex(idx);
    return $isMathNode(child) ? child : null;
  }
  return null;
}
function MathPlugin({ enabled }) {
  const [editor] = useLexicalComposerContext2();
  const { openMath, delimiters } = useContext(MathEditorContext);
  useEffect2(() => {
    if (!enabled)
      return;
    const openAdj = (dir, caret) => (e) => {
      if (!editor.isEditable())
        return false;
      const target = findAdjacentMathNode(dir);
      if (!target)
        return false;
      e?.preventDefault();
      openMath(target.getKey(), { caret });
      return true;
    };
    const cleanups = [
      editor.registerCommand(KEY_ARROW_LEFT_COMMAND, openAdj("before", "end"), COMMAND_PRIORITY_HIGH),
      editor.registerCommand(KEY_ARROW_RIGHT_COMMAND, openAdj("after", "start"), COMMAND_PRIORITY_HIGH),
      editor.registerCommand(KEY_BACKSPACE_COMMAND, openAdj("before", "end"), COMMAND_PRIORITY_HIGH),
      editor.registerNodeTransform(TextNode, (textNode) => {
        if (!editor.isEditable() || !textNode.isSimpleText())
          return;
        const sel = $getSelection();
        if (!$isRangeSelection(sel) || !sel.isCollapsed() || sel.anchor.key !== textNode.getKey() || sel.anchor.offset < 2)
          return;
        const offset = sel.anchor.offset, text = textNode.getTextContent(), pair = text.slice(offset - 2, offset);
        if (pair !== "$$" && pair !== "\\[" && pair !== "\\(")
          return;
        if (pair === "$$" && offset >= 3 && text[offset - 3] === "\\")
          return;
        const after = text.slice(offset);
        const closeTrigger = pair === "\\[" ? "\\]" : pair === "\\(" ? "\\)" : "$$";
        if (after.includes(closeTrigger))
          return;
        const mathNode = $createMathNode("", pair === "\\[" || pair === "$$" && delimiters.inline[0] !== "$$");
        const nodeKey = mathNode.getKey(), before = text.slice(0, offset - 2);
        if (before && after)
          textNode.splitText(offset - 2, offset)[1]?.replace(mathNode);
        else if (before)
          textNode.splitText(offset - 2)[1]?.replace(mathNode);
        else if (after)
          textNode.splitText(offset)[0]?.replace(mathNode);
        else
          textNode.replace(mathNode);
        queueMicrotask(() => openMath(nodeKey, { caret: "end", closeTrigger, isNew: true }));
      })
    ];
    return () => cleanups.forEach((fn) => fn());
  }, [editor, enabled, openMath, delimiters]);
  return null;
}
var mathMatcher = (importRegExp, regExp, trigger, display, exporter = () => null, skipNumeric = false) => ({
  dependencies: [MathNode],
  export: exporter,
  importRegExp,
  regExp,
  replace: (textNode, match) => {
    const tex = match[1]?.trim();
    if (!tex || skipNumeric && /^\d[\d,.]*$/.test(tex))
      return;
    textNode.replace($createMathNode(tex, display));
  },
  trigger,
  type: "text-match"
});
function createMathTransformers(delimiters = DEFAULT_MATH_DELIMITERS) {
  const doubleIsInline = delimiters.inline[0] === "$$";
  const list = [
    mathMatcher(/\\\[([\s\S]+?)\\\]/, /\\\[([^\n]+?)\\\]$/, "]", true, (n) => {
      if (!$isMathNode(n) || !n.isDisplay())
        return null;
      const t = n.getTex().trim();
      return t ? `${delimiters.display[0]}${t}${delimiters.display[1]}` : "";
    }),
    mathMatcher(/\\\(([\s\S]+?)\\\)/, /\\\(([^\n]+?)\\\)$/, ")", false, (n) => {
      if (!$isMathNode(n) || n.isDisplay())
        return null;
      const t = n.getTex().trim();
      return t ? `${delimiters.inline[0]}${t}${delimiters.inline[1]}` : "";
    }),
    mathMatcher(/(?<!\\)\$\$([^$\n]+?)\$\$/, /(?<!\\)\$\$([^$\n]+?)\$\$$/, "$", !doubleIsInline)
  ];
  if (!doubleIsInline) {
    list.push(mathMatcher(/(?<!\\)(?<!\$)\$(?!\$)(?!\s)([^$\n]+?)(?<!\s)(?<!\\)(?<!\$)\$(?!\$)/, /(?<!\\)(?<!\$)\$(?!\$)(?!\s)([^$\n]+?)(?<!\s)(?<!\\)(?<!\$)\$(?!\$)$/, "$", false, () => null, true));
  }
  return list;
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
import { jsxDEV as jsxDEV2 } from "react/jsx-dev-runtime";
"use client";
var POETIC_EDITOR_THEME = {
  paragraph: "poetic-ed-p",
  quote: "poetic-ed-quote",
  heading: { h1: "poetic-ed-h1", h2: "poetic-ed-h2", h3: "poetic-ed-h3" },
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
  text: { bold: "font-semibold", italic: "italic", underline: "underline underline-offset-2", strikethrough: "line-through", code: "poetic-ed-inline-code" }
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
function writeContent(text, format, delimiters) {
  if (format !== "plain") {
    importPoeticMarkdown(text, delimiters);
    return;
  }
  const root = $getRoot();
  root.clear();
  for (const line of text.split(`
`)) {
    const p = $createParagraphNode2();
    if (line)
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
  return $isElementNode2(node) ? node.getChildren().map((c) => readNodePlainText(c, delimiters)).join("") : node.getTextContent();
}
var readPlainTextFromRoot = (delimiters = DEFAULT_MATH_DELIMITERS) => $getRoot().getChildren().map((n) => readNodePlainText(n, delimiters)).join(`
`);
function getCursorOffsetInRoot(delimiters = DEFAULT_MATH_DELIMITERS) {
  const sel = $getSelection2();
  if (!$isRangeSelection2(sel))
    return null;
  const root = $getRoot(), blocks = root.getChildren();
  const findIn = (node, key, off) => {
    if (node.getKey() === key) {
      if (!$isElementNode2(node))
        return { found: true, size: off };
      const ch = node.getChildren();
      let before = 0;
      for (let i = 0;i < Math.min(off, ch.length); i++)
        before += readNodePlainText(ch[i], delimiters).length;
      return { found: true, size: before };
    }
    if ($isElementNode2(node)) {
      let acc = 0;
      for (const c of node.getChildren()) {
        const res = findIn(c, key, off);
        if (res.found)
          return { found: true, size: acc + res.size };
        acc += res.size;
      }
      return { found: false, size: acc };
    }
    return { found: false, size: readNodePlainText(node, delimiters).length };
  };
  const findOff = (key, off) => {
    let acc = 0;
    if (root.getKey() === key) {
      for (let i = 0;i < Math.min(off, blocks.length); i++)
        acc += (i > 0 ? 1 : 0) + readNodePlainText(blocks[i], delimiters).length;
      return acc;
    }
    for (let i = 0;i < blocks.length; i++) {
      if (i > 0)
        acc += 1;
      const res = findIn(blocks[i], key, off);
      if (res.found)
        return acc + res.size;
      acc += res.size;
    }
    return acc;
  };
  const a = findOff(sel.anchor.key, sel.anchor.offset), b = findOff(sel.focus.key, sel.focus.offset);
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
  useEffect3(() => {
    editor.setEditable(!disabled && !readOnly);
  }, [editor, disabled, readOnly]);
  useEffect3(() => {
    if (autoFocus)
      editor.focus();
  }, [editor, autoFocus]);
  useEffect3(() => {
    if (value === undefined || value === lastEmittedRef.current)
      return;
    lastEmittedRef.current = value;
    editor.update(() => writeContent(value, format, mathDelimiters));
  }, [editor, value, format, lastEmittedRef, mathDelimiters]);
  useEffect3(() => {
    if (!onSelectionOffsetChange)
      return;
    return editor.registerCommand(SELECTION_CHANGE_COMMAND, () => {
      const r = getCursorOffsetInRoot(mathDelimiters);
      if (r)
        onSelectionOffsetChange(r.start);
      return false;
    }, COMMAND_PRIORITY_LOW);
  }, [editor, onSelectionOffsetChange, mathDelimiters]);
  useImperativeHandle(editorRef, () => ({
    focus: () => editor.focus(),
    getText: () => editor.getEditorState().read(() => readPlainTextFromRoot(mathDelimiters)),
    getMarkdown: () => editor.getEditorState().read(() => format === "plain" ? readPlainTextFromRoot(mathDelimiters) : exportPoeticMarkdown(mathDelimiters)),
    setValue: (next) => {
      lastEmittedRef.current = next;
      editor.update(() => writeContent(next, format, mathDelimiters));
    },
    insertText: (text) => {
      editor.update(() => {
        const sel = $getSelection2();
        if ($isRangeSelection2(sel))
          sel.insertText(text);
        else {
          const p = $createParagraphNode2();
          p.append($createTextNode2(text));
          $getRoot().append(p);
        }
      });
    },
    wrapSelection: (before, after) => {
      editor.update(() => {
        const sel = $getSelection2();
        if ($isRangeSelection2(sel))
          sel.insertText(`${before}${sel.getTextContent()}${after}`);
      });
    },
    replaceRange: (start, end, replacement = "") => {
      editor.update(() => {
        const cur = readPlainTextFromRoot(mathDelimiters);
        const s = Math.max(0, Math.min(start, cur.length)), e = Math.max(s, Math.min(end, cur.length));
        writeContent((cur.slice(0, s) + replacement + cur.slice(e)).replace(/\n{3,}/g, `

`).replace(/^\n+/, ""), format, mathDelimiters);
      });
    },
    insertTable: (rows = 3, columns = 3) => {
      editor.dispatchCommand(INSERT_TABLE_COMMAND, { rows: String(rows), columns: String(columns), includeHeaders: true });
    },
    insertMath: (tex, display = false) => {
      let key = "", isNew = false;
      editor.update(() => {
        const sel = $getSelection2();
        const resolved = tex !== undefined ? tex : $isRangeSelection2(sel) ? sel.getTextContent().trim() : "";
        isNew = !resolved;
        const node = $createMathNode(resolved, display);
        key = node.getKey();
        if ($isRangeSelection2(sel))
          sel.insertNodes([node]);
        else {
          const last = $getRoot().getLastChild();
          if ($isElementNode2(last))
            last.append(node);
          else {
            const p = $createParagraphNode2();
            p.append(node);
            $getRoot().append(p);
          }
        }
      });
      if (key)
        queueMicrotask(() => openMath(key, { caret: "end", isNew }));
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
  const lastEmittedRef = useRef2(initialValue);
  const [activeMathKey, setActiveMathKey] = useState2(null);
  const [mathOpenOpts, setMathOpenOpts] = useState2({});
  const openMath = useCallback2((key, opts = {}) => {
    setMathOpenOpts(opts);
    setActiveMathKey(key);
  }, []);
  const closeMath = useCallback2((key) => {
    setActiveMathKey((cur) => cur === key ? null : cur);
  }, []);
  const mathCtx = useMemo2(() => ({ activeKey: activeMathKey, openOpts: mathOpenOpts, openMath, closeMath, delimiters: mathDelimiters }), [activeMathKey, mathOpenOpts, openMath, closeMath, mathDelimiters]);
  const markdownTransformers = useMemo2(() => createPoeticMarkdownTransformers(mathDelimiters), [mathDelimiters]);
  const initialConfig = useMemo2(() => ({
    namespace: "PoeticRichEditor",
    theme: POETIC_EDITOR_THEME,
    editable: !disabled && !readOnly,
    nodes: [...CORE_NODES, ...extraNodes ?? []],
    editorState: () => {
      if (initialValue)
        writeContent(initialValue, format, mathDelimiters);
    },
    onError: (err) => console.error("[PoeticRichEditor]", err)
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
    if (!onPasteImage || !e.clipboardData?.items)
      return;
    for (const item of e.clipboardData.items) {
      if (item.type.startsWith("image/")) {
        const file = item.getAsFile();
        if (file) {
          e.preventDefault();
          onPasteImage(file);
          return;
        }
      }
    }
  };
  const isCanvas = variant === "canvas";
  return /* @__PURE__ */ jsxDEV2(MathEditorContext.Provider, {
    value: mathCtx,
    children: /* @__PURE__ */ jsxDEV2(LexicalComposer, {
      initialConfig,
      children: /* @__PURE__ */ jsxDEV2("div", {
        className: cn2("poetic-editor relative w-full text-ink", !isCanvas && "rounded-lg border border-border bg-well transition-[background-color,border-color,box-shadow] duration-150 focus-within:border-border-strong focus-within:bg-well-focus", (variant === "mono" || variant === "code") && "font-mono text-[12.5px] leading-[1.55] tabular-nums", variant === "code" && "bg-surface-subtle tracking-[-0.01em]", disabled && "cursor-not-allowed opacity-50", className),
        "data-disabled": disabled || undefined,
        "data-variant": variant,
        onKeyDown,
        onPaste: handlePaste,
        onFocus,
        onBlur,
        children: [
          /* @__PURE__ */ jsxDEV2(RichTextPlugin, {
            contentEditable: /* @__PURE__ */ jsxDEV2(ContentEditable, {
              id,
              "data-testid": dataTestId,
              "aria-label": ariaLabel,
              "aria-labelledby": ariaLabelledBy,
              "aria-placeholder": placeholder ?? "",
              placeholder: placeholder ? /* @__PURE__ */ jsxDEV2("div", {
                className: cn2("pointer-events-none absolute inset-x-0 top-0 select-none text-ink-subtle", isCanvas ? "text-[15px] leading-[1.7]" : "px-3.5 py-2.5 text-[13px] leading-relaxed"),
                children: placeholder
              }, undefined, false, undefined, this) : () => null,
              className: cn2("poetic-ed-content outline-none", isCanvas ? "min-h-[240px] w-full text-[15px] leading-[1.7]" : "min-h-[84px] w-full px-3.5 py-2.5 text-[13px] leading-relaxed", contentClassName)
            }, undefined, false, undefined, this),
            ErrorBoundary: LexicalErrorBoundary
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV2(HistoryPlugin, {}, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV2(ListPlugin, {}, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV2(CheckListPlugin, {}, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV2(LinkPlugin, {}, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV2(TabIndentationPlugin, {}, undefined, false, undefined, this),
          enableTables && /* @__PURE__ */ jsxDEV2(TablePlugin, {
            hasCellMerge: false,
            hasCellBackgroundColor: false
          }, undefined, false, undefined, this),
          enableMarkdown && format === "markdown" && /* @__PURE__ */ jsxDEV2(MarkdownShortcutPlugin, {
            transformers: markdownTransformers
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV2(MathPlugin, {
            enabled: !disabled && !readOnly
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV2(OnChangePlugin, {
            onChange: handleChange,
            ignoreSelectionChange: true
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV2(HighlightsPlugin, {
            highlights,
            onHighlightClick
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV2(EditorControllerPlugin, {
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
          }, undefined, false, undefined, this),
          children
        ]
      }, undefined, true, undefined, this)
    }, undefined, false, undefined, this)
  }, undefined, false, undefined, this);
}
export {
  $createMathNode,
  $isMathNode,
  DEFAULT_MATH_DELIMITERS,
  MathNode,
  POETIC_MARKDOWN_TRANSFORMERS,
  RichEditor,
  TABLE_TRANSFORMER,
  createMathTransformers,
  createPoeticMarkdownTransformers,
  exportPoeticMarkdown,
  importPoeticMarkdown,
  renderTex,
  renderTexToMathML
};
