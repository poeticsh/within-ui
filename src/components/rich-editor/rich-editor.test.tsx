import { afterAll, afterEach, beforeAll, describe, expect, test } from 'bun:test'
import { JSDOM } from 'jsdom'
import { createRef } from 'react'
import { type MathDelimiters, renderTex, renderTexToMathML } from './math-node'
import { RichEditor, type RichEditorHandle } from './rich-editor'
import { TABLE_TRANSFORMER, POETIC_MARKDOWN_TRANSFORMERS } from './transformers'

let dom: JSDOM
const savedGlobals = new Map<string, PropertyDescriptor | undefined>()

function setGlobal(key: string, value: unknown) {
  if (!savedGlobals.has(key)) {
    savedGlobals.set(key, Object.getOwnPropertyDescriptor(globalThis, key))
  }
  Object.defineProperty(globalThis, key, { value, configurable: true, writable: true })
}

let rtl: typeof import('@testing-library/react')

beforeAll(async () => {
  dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'http://localhost/' })
  for (const key of Object.getOwnPropertyNames(dom.window)) {
    if (key in globalThis) continue
    setGlobal(key, (dom.window as unknown as Record<string, unknown>)[key])
  }
  for (const [key, value] of Object.entries({
    window: dom.window,
    document: dom.window.document,
    navigator: dom.window.navigator,
    Event: dom.window.Event,
    CustomEvent: dom.window.CustomEvent,
    InputEvent: dom.window.InputEvent,
    MouseEvent: dom.window.MouseEvent,
    KeyboardEvent: dom.window.KeyboardEvent,
    FocusEvent: dom.window.FocusEvent,
    UIEvent: dom.window.UIEvent,
    Node: dom.window.Node,
    HTMLElement: dom.window.HTMLElement,
    Element: dom.window.Element,
    Range: dom.window.Range,
    getComputedStyle: dom.window.getComputedStyle.bind(dom.window),
    requestAnimationFrame: (cb: FrameRequestCallback) => setTimeout(() => cb(performance.now()), 0),
    cancelAnimationFrame: (id: number) => clearTimeout(id),
    ResizeObserver: class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  })) {
    setGlobal(key, value)
  }
  dom.window.HTMLElement.prototype.showPopover = function () {}
  dom.window.HTMLElement.prototype.hidePopover = function () {}
  dom.window.Element.prototype.scrollIntoView = function () {}
  rtl = await import('@testing-library/react')
})

afterEach(() => {
  rtl?.cleanup()
})

afterAll(() => {
  for (const [key, desc] of savedGlobals) {
    if (desc) Object.defineProperty(globalThis, key, desc)
    else delete (globalThis as Record<string, unknown>)[key]
  }
  dom?.window.close()
})

const MILO_DELIMS: MathDelimiters = {
  inline: ['$$', '$$'],
  display: ['\\[', '\\]'],
}

describe('RichEditor math and transformers', () => {
  test('renderTex renders valid inline/display math and returns calm errors for invalid TeX', () => {
    const inline = renderTex('E = mc^2', false)
    expect(inline.error).toBe('')
    expect(inline.html).toContain('<math')
    expect(inline.html).toContain('mc')

    const display = renderTex('\\frac{a}{b}', true)
    expect(display.error).toBe('')
    expect(display.html).toContain('<mfrac>')

    const empty = renderTex('   ', false)
    expect(empty).toEqual({ html: '', error: '' })

    const invalid = renderTex('\\frac{1}{', false)
    expect(invalid.html).toBe('')
    expect(invalid.error.length).toBeGreaterThan(0)
    expect(invalid.error.startsWith('KaTeX parse error:')).toBe(false)

    expect(renderTexToMathML('x^2', false)).toContain('<math')
  })

  test('POETIC_MARKDOWN_TRANSFORMERS includes table and math transformers', () => {
    expect(POETIC_MARKDOWN_TRANSFORMERS).toContain(TABLE_TRANSFORMER)
    expect(POETIC_MARKDOWN_TRANSFORMERS.length).toBeGreaterThan(8)
  })

  test('round-trips standard markdown math while preserving currency and cloze syntax', () => {
    const ref = createRef<RichEditorHandle>()
    const view = rtl.render(
      <RichEditor
        editorRef={ref}
        defaultValue={'Cost is $5 and $10.50. Inline $E=mc^2$ and {{c1::answer}}.'}
      />,
    )
    const md = ref.current!.getMarkdown()
    expect(md).toContain('$5 and $10.50')
    expect(md).toContain('$E=mc^2$')
    expect(md).toContain('{{c1::answer}}')
    expect(view.getByTestId('math-node-inline')).toBeTruthy()
  })

  test('round-trips Milo delimiters ($$ inline, \\[ \\] display) byte-for-byte', () => {
    const ref = createRef<RichEditorHandle>()
    const src = 'Inline $$x^2 + 1$$ and display \\[\\sum_{i=1}^n i\\] with $5'
    const view = rtl.render(<RichEditor editorRef={ref} mathDelimiters={MILO_DELIMS} defaultValue={src} />)
    expect(view.getByTestId('math-node-inline').getAttribute('data-tex')).toBe('x^2 + 1')
    expect(view.getByTestId('math-node-display').getAttribute('data-tex')).toBe('\\sum_{i=1}^n i')
    expect(ref.current!.getMarkdown()).toBe(src)
  })

  test('clicking a math node opens the Notion-style popover, renders live, handles errors calmly, toggles display, and commits', async () => {
    const ref = createRef<RichEditorHandle>()
    let latest = ''
    const view = rtl.render(
      <RichEditor
        editorRef={ref}
        mathDelimiters={MILO_DELIMS}
        defaultValue={'Value $$x^2$$'}
        onChange={(v) => {
          latest = v
        }}
      />,
    )

    const node = view.getByTestId('math-node-inline')
    rtl.fireEvent.click(node)

    const input = await rtl.within(document.body).findByTestId('math-input')
    expect((input as HTMLTextAreaElement).value).toBe('x^2')

    // Invalid incomplete TeX keeps last-good render dimmed and shows calm error
    rtl.fireEvent.change(input, { target: { value: '\\frac{1}{' } })
    expect(rtl.within(document.body).getByTestId('math-error').textContent?.length).toBeGreaterThan(0)
    expect(view.getByTestId('math-node-inline').getAttribute('data-stale')).toBe('true')

    // Valid TeX clears error and updates live
    rtl.fireEvent.change(input, { target: { value: '\\frac{1}{2}' } })
    expect(rtl.within(document.body).queryByTestId('math-error')).toBeNull()
    expect(view.getByTestId('math-node-inline').getAttribute('data-tex')).toBe('\\frac{1}{2}')

    // Toggle Inline -> Block
    rtl.fireEvent.click(rtl.within(document.body).getByTestId('math-toggle-display'))
    expect(view.getByTestId('math-node-display')).toBeTruthy()

    // Commit with Enter
    rtl.fireEvent.keyDown(input, { key: 'Enter' })
    await rtl.waitFor(() => {
      expect(rtl.within(document.body).queryByTestId('math-popover')).toBeNull()
    })
    expect(ref.current!.getMarkdown()).toBe('Value \\[\\frac{1}{2}\\]')
    expect(latest).toBe('Value \\[\\frac{1}{2}\\]')
  })

  test('insertMath opens an empty equation ready to type and Escape cancels a brand-new empty equation', async () => {
    const ref = createRef<RichEditorHandle>()
    const view = rtl.render(<RichEditor editorRef={ref} mathDelimiters={MILO_DELIMS} defaultValue="Hello " />)

    await rtl.act(async () => {
      ref.current!.insertMath()
      await Promise.resolve()
    })

    const input = await rtl.within(document.body).findByTestId('math-input')
    expect((input as HTMLTextAreaElement).value).toBe('')
    expect(view.getByTestId('math-node-inline').textContent).toContain('New equation')

    // Escape removes brand-new empty equation
    rtl.fireEvent.keyDown(input, { key: 'Escape' })
    await rtl.waitFor(() => {
      expect(rtl.within(document.body).queryByTestId('math-popover')).toBeNull()
      expect(view.queryByTestId('math-node-inline')).toBeNull()
    })
  })

  test('table transformer round-trips escaped pipes without splitting columns', () => {
    const ref = createRef<RichEditorHandle>()
    const md = '| Expr | Meaning |\n| --- | --- |\n| a \\| b | bitwise or |'
    rtl.render(<RichEditor editorRef={ref} enableTables={false} defaultValue={md} />)
    expect(ref.current!.getMarkdown()).toBe(md)
  })

  test('mounting and unmounting a sibling RichEditor does not wipe another editor’s CSS highlights', async () => {
    const fakeHighlights = new Map<string, Set<Range>>()
    class FakeHighlight extends Set<Range> {
      constructor(...ranges: Range[]) {
        super(ranges)
      }
    }
    const prevCss = (globalThis as { CSS?: unknown }).CSS
    const prevHl = (globalThis as { Highlight?: unknown }).Highlight
    ;(globalThis as { CSS?: unknown }).CSS = { highlights: fakeHighlights }
    ;(globalThis as { Highlight?: unknown }).Highlight = FakeHighlight
    try {
      const a = rtl.render(
        <RichEditor
          defaultValue="Alpha beta"
          highlights={[{ id: 'h1', start: 0, end: 5, tone: 'cloze-active' }]}
        />,
      )
      expect(fakeHighlights.get('poetic-hl-cloze-active')?.size).toBe(1)

      const b = rtl.render(<RichEditor defaultValue="Sibling without highlights" />)
      expect(fakeHighlights.get('poetic-hl-cloze-active')?.size).toBe(1)

      await rtl.act(async () => {
        b.unmount()
      })
      expect(fakeHighlights.get('poetic-hl-cloze-active')?.size).toBe(1)

      await rtl.act(async () => {
        a.unmount()
      })
      expect(fakeHighlights.has('poetic-hl-cloze-active')).toBe(false)
    } finally {
      ;(globalThis as { CSS?: unknown }).CSS = prevCss
      ;(globalThis as { Highlight?: unknown }).Highlight = prevHl
    }
  })
})
