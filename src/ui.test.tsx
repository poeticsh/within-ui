import { afterAll, afterEach, describe, expect, test } from 'bun:test'
import { JSDOM } from 'jsdom'
import { useState } from 'react'

declare global {
  var __UI_SDK_STRICT__: boolean | undefined
}

const dom = new JSDOM('<!doctype html><html><body></body></html>', {
  url: 'http://localhost/',
})

const savedGlobals = new Map<string, PropertyDescriptor | undefined>()
function setGlobal(key: string, value: unknown) {
  if (!savedGlobals.has(key)) {
    savedGlobals.set(key, Object.getOwnPropertyDescriptor(globalThis, key))
  }
  Object.defineProperty(globalThis, key, { value, configurable: true, writable: true })
}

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
  AbortController: dom.window.AbortController,
  AbortSignal: dom.window.AbortSignal,
  InputEvent: dom.window.InputEvent,
  MouseEvent: dom.window.MouseEvent,
  KeyboardEvent: dom.window.KeyboardEvent,
  FocusEvent: dom.window.FocusEvent,
  UIEvent: dom.window.UIEvent,
  getComputedStyle: dom.window.getComputedStyle.bind(dom.window),
  requestAnimationFrame: (cb: FrameRequestCallback) => setTimeout(() => cb(performance.now()), 0),
  cancelAnimationFrame: (id: number) => clearTimeout(id),
})) {
  setGlobal(key, value)
}

globalThis.__UI_SDK_STRICT__ = true

dom.window.HTMLElement.prototype.showPopover = function () {}
dom.window.HTMLElement.prototype.hidePopover = function () {}
dom.window.requestAnimationFrame = (cb: FrameRequestCallback) =>
  setTimeout(() => cb(performance.now()), 0) as unknown as number
dom.window.cancelAnimationFrame = (id: number) => clearTimeout(id)
dom.window.Element.prototype.getAnimations = () => []
dom.window.Element.prototype.scrollIntoView = function () {}
dom.window.Element.prototype.checkVisibility = () => true
dom.window.Element.prototype.getClientRects = () => [] as unknown as DOMRectList
dom.window.document.elementFromPoint = () => null
dom.window.document.elementsFromPoint = () => []
globalThis.ResizeObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
}
// The dither engine behind ProgressIndicator reads these; jsdom ships neither.
globalThis.IntersectionObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
} as unknown as typeof IntersectionObserver
dom.window.matchMedia = ((query: string) => ({
  matches: false,
  media: query,
  addEventListener() {},
  removeEventListener() {},
})) as unknown as typeof dom.window.matchMedia
dom.window.document.head.append(
  Object.assign(dom.window.document.createElement('style'), {
    textContent: '[popover] { display: block !important }',
  }),
)

const { act, cleanup, fireEvent, render, screen } = await import('@testing-library/react')
const { default: userEvent } = await import('@testing-library/user-event')
const { createAgent } = await import('./agent')
const { BarChart, Heatmap } = await import('./charts')
const { reorderTreeItems, SortableTree } = await import('./tree')
const {
  AccountMenu,
  applyPoeticSeed,
  Avatar,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  CardStack,
  Checkbox,
  CheckboxGroup,
  CheckboxRow,
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
  ConfirmDialog,
  createToaster,
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  EmptyState,
  Field,
  Flow,
  FieldDescription,
  FieldLabel,
  FileUpload,
  FormattingBar,
  FormRow,
  Icon,
  ICON_NAMES,
  IconButton,
  LayeredCard,
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
  ProgressBar,
  ProgressRing,
  ResizableSidebar,
  SearchInput,
  SegmentedControl,
  SegmentedControlItem,
  Select,
  SelectContent,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
  Separator,
  SettingsSidebar,
  SettingsSidebarGroup,
  SettingsSidebarItem,
  SettingsSidebarNav,
  SettingsSidebarPanel,
  StackedProgressBar,
  StatBar,
  StatCard,
  StatusBanner,
  Switch,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  Textarea,
  readPoeticSeed,
  ThemeToggle,
  Toast,
  ToastRegion,
  ToastTitle,
  Toggle,
  ToggleGroup,
  Toolbar,
  ToolbarAction,
  ToolbarButton,
  ToolbarHandle,
  ToolbarSeparator,
  Tooltip,
  TooltipContent,
  TooltipGroup,
  TooltipGroupTrigger,
  TooltipShortcut,
  TooltipTrigger,
  TopBar,
} = await import('./index')

const agent = createAgent()

afterEach(() => {
  cleanup()
})

afterAll(() => {
  for (const [key, desc] of savedGlobals) {
    if (desc) {
      Object.defineProperty(globalThis, key, desc)
    } else {
      delete (globalThis as Record<string, unknown>)[key]
    }
  }
})

describe('@poetic/ui', () => {
  test('Button runs click handler, supports focusableWhenDisabled, and renders links', async () => {
    const user = userEvent.setup({ document: dom.window.document })
    let clicks = 0
    render(
      <div>
        <Button onClick={() => { clicks += 1 }}>Save</Button>
        <Button disabled focusableWhenDisabled onClick={() => { clicks += 10 }}>
          Locked
        </Button>
        <Button render={<a href="/catalog" />}>Browse</Button>
      </div>,
    )

    await user.click(screen.getByRole('button', { name: 'Save' }))
    expect(clicks).toBe(1)

    const locked = screen.getByRole('button', { name: 'Locked' })
    expect(locked.getAttribute('aria-disabled')).toBe('true')
    await user.click(locked)
    expect(clicks).toBe(1)

    const link = screen.getByRole('link', { name: 'Browse' })
    expect(link.getAttribute('href')).toBe('/catalog')
  })

  test('SearchInput updates value and clears with InputClear', async () => {
    const user = userEvent.setup({ document: dom.window.document })
    function Harness() {
      const [q, setQ] = useState('')
      return (
        <SearchInput
          aria-label="Search catalog"
          value={q}
          onValueChange={setQ}
          shortcut="⌘K"
        />
      )
    }

    render(<Harness />)
    const input = screen.getByRole('searchbox', { name: 'Search catalog' }) as HTMLInputElement
    await user.type(input, 'pricing')
    expect(input.value).toBe('pricing')

    await user.click(screen.getByRole('button', { name: 'Clear search' }))
    expect(input.value).toBe('')
  })

  test('SegmentedControl switches selection via click and skips disabled items', async () => {
    const user = userEvent.setup({ document: dom.window.document })
    function Harness() {
      const [mode, setMode] = useState('full')
      return (
        <SegmentedControl
          aria-label="Playback mode"
          value={mode}
          onValueChange={(next) => next && setMode(next)}
        >
          <SegmentedControlItem value="full">Full</SegmentedControlItem>
          <SegmentedControlItem value="clip" disabled>
            Clip
          </SegmentedControlItem>
          <SegmentedControlItem value="loop">Loop</SegmentedControlItem>
        </SegmentedControl>
      )
    }

    render(<Harness />)
    expect(screen.getByRole('radio', { name: 'Full' }).getAttribute('aria-checked')).toBe('true')

    await user.click(screen.getByRole('radio', { name: 'Clip' }))
    expect(screen.getByRole('radio', { name: 'Full' }).getAttribute('aria-checked')).toBe('true')

    await user.click(screen.getByRole('radio', { name: 'Loop' }))
    expect(screen.getByRole('radio', { name: 'Loop' }).getAttribute('aria-checked')).toBe('true')
  })

  test('Tabs switches visible panel', async () => {
    const user = userEvent.setup({ document: dom.window.document })
    render(
      <Tabs defaultValue="review">
        <TabsList aria-label="Queue filters">
          <TabsTab value="review">Needs review</TabsTab>
          <TabsTab value="published">Published</TabsTab>
        </TabsList>
        <TabsPanel value="review">Pending items</TabsPanel>
        <TabsPanel value="published">Live items</TabsPanel>
      </Tabs>,
    )

    expect(screen.getByText('Pending items')).toBeTruthy()
    await user.click(screen.getByRole('tab', { name: 'Published' }))
    expect(screen.getByText('Live items')).toBeTruthy()
  })

  test('Collapsible toggles panel content and Dialog opens and closes', async () => {
    const user = userEvent.setup({ document: dom.window.document })
    render(
      <div>
        <Collapsible>
          <CollapsibleTrigger>Section transcript</CollapsibleTrigger>
          <CollapsiblePanel>Hero headline copy</CollapsiblePanel>
        </Collapsible>
        <Dialog>
          <DialogTrigger>Open details</DialogTrigger>
          <DialogBackdrop />
          <DialogContent>
            <DialogTitle>Capture details</DialogTitle>
            <DialogDescription>Recorded at 60fps.</DialogDescription>
            <DialogClose>Close details</DialogClose>
          </DialogContent>
        </Dialog>
      </div>,
    )

    await user.click(screen.getByRole('button', { name: 'Section transcript' }))
    const panelCopy = screen.getByText('Hero headline copy')
    expect(panelCopy).toBeTruthy()
    const panelSlot = panelCopy.closest('[data-slot="collapsible-panel"]')
    expect(panelSlot).toBeTruthy()
    expect(panelSlot?.className).toBe('')

    await user.click(screen.getByRole('button', { name: 'Open details' }))
    expect(screen.getByText('Capture details')).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Close details' }))
  })

  test('agent bridge discovers and operates @poetic/ui controls', async () => {
    let published = false

    function AgentHarness() {
      const [query, setQuery] = useState('')
      const [scheme, setScheme] = useState('all')
      const [capture, setCapture] = useState('cap-1')
      return (
        <div>
          <SearchInput
            aria-label="Catalog search"
            value={query}
            onValueChange={setQuery}
          />
          <SegmentedControl
            aria-label="Color scheme"
            value={scheme}
            onValueChange={(next) => next && setScheme(next)}
          >
            <SegmentedControlItem value="all">All</SegmentedControlItem>
            <SegmentedControlItem value="dark">Dark</SegmentedControlItem>
            <SegmentedControlItem value="light">Light</SegmentedControlItem>
          </SegmentedControl>
          <Select
            items={[
              { value: 'cap-1', label: 'Landing scroll' },
              { value: 'cap-2', label: 'Checkout flow' },
            ]}
            value={capture}
            onValueChange={(next) => typeof next === 'string' && setCapture(next)}
          >
            <SelectLabel>Active capture</SelectLabel>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="cap-1">Landing scroll</SelectItem>
              <SelectItem value="cap-2">Checkout flow</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={() => { published = true }}>Publish capture</Button>
        </div>
      )
    }

    render(<AgentHarness />)

    const snapshot = agent
      .snapshot()
      .filter((entry) => !entry.offPage && entry.component !== 'more')
    for (const entry of snapshot) {
      expect(entry.label).toBeTruthy()
    }
    const labels = snapshot.map((entry) => entry.label)
    expect(labels).toContain('Catalog search')
    expect(labels).toContain('Color scheme')
    expect(labels).toContain('Active capture')
    expect(labels).toContain('Publish capture')

    const g = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean | undefined }
    const prevActEnv = g.IS_REACT_ACT_ENVIRONMENT
    g.IS_REACT_ACT_ENVIRONMENT = false
    let result: Awaited<ReturnType<typeof agent.act>>
    try {
      result = await agent.act({
        steps: [
          { ref: 'Catalog search', action: 'setValue', args: ['linear'] },
          { ref: 'Color scheme', action: 'setValue', args: ['Dark'] },
          { ref: 'Active capture', action: 'setValue', args: ['Checkout flow'] },
          { ref: 'Publish capture', action: 'press' },
        ],
      })
    } finally {
      g.IS_REACT_ACT_ENVIRONMENT = prevActEnv
    }
    expect(result.ok, result.error?.message).toBe(true)
    expect(
      (screen.getByRole('searchbox', { name: 'Catalog search' }) as HTMLInputElement).value,
    ).toBe('linear')
    expect(screen.getByRole('radio', { name: 'Dark' }).getAttribute('aria-checked')).toBe('true')
    expect(published).toBe(true)
  })

  test('applyPoeticSeed re-tints, caps chroma, persists across a reload and resets', () => {
    const style = document.documentElement.style
    applyPoeticSeed(555, { chroma: 0.4 })
    expect(style.getPropertyValue('--poetic-hue-accent')).toBe('195')
    expect(style.getPropertyValue('--poetic-seed-chroma')).toBe('0.4')
    expect(Number(style.getPropertyValue('--poetic-seed-max-clay-solid'))).toBeLessThan(0.1)
    expect(readPoeticSeed()).toEqual({ hue: 195, hue2: 345, chroma: 0.4 })
    expect(document.documentElement.hasAttribute('data-poetic-seed')).toBe(true)

    applyPoeticSeed(40, { hue2: 200 })
    expect(style.getPropertyValue('--poetic-hue-accent-2')).toBe('200')

    style.cssText = ''
    render(<ThemeToggle />)
    expect(style.getPropertyValue('--poetic-hue-stock')).toBe('40')
    expect(style.getPropertyValue('--poetic-hue-accent-2')).toBe('200')

    applyPoeticSeed(null)
    expect(style.getPropertyValue('--poetic-hue-accent')).toBe('')
    expect(style.getPropertyValue('--poetic-hue-accent-2')).toBe('')
    expect(document.documentElement.hasAttribute('data-poetic-seed')).toBe(false)
    expect(style.getPropertyValue('--poetic-seed-max-ink-clay-solid')).toBe('')
    expect(readPoeticSeed()).toBeNull()

    window.localStorage.setItem('poetic-seed', '{"hue":"red"}')
    expect(readPoeticSeed()).toBeNull()
    window.localStorage.removeItem('poetic-seed')
  })

  test('Switch, ToggleGroup, Popover, Separator, and ThemeToggle work interactively and via agent bridge', async () => {
    const user = userEvent.setup({ document: dom.window.document })

    function ExtendedHarness() {
      const [localOnly, setLocalOnly] = useState(false)
      const [tags, setTags] = useState<string[]>(['editorial'])
      return (
        <div>
          <label>
            Local only
            <Switch checked={localOnly} onCheckedChange={setLocalOnly} />
          </label>
          <Separator />
          <ToggleGroup
            multiple
            aria-label="Filter tags"
            value={tags}
            onValueChange={setTags}
          >
            <Toggle value="editorial">Editorial</Toggle>
            <Toggle value="tactile">Tactile</Toggle>
          </ToggleGroup>
          <Popover>
            <PopoverTrigger>Inspect tokens</PopoverTrigger>
            <PopoverContent>
              <PopoverTitle>Warm Atelier</PopoverTitle>
              <PopoverDescription>Cotton paper and sumi ink.</PopoverDescription>
              <PopoverClose>Done</PopoverClose>
            </PopoverContent>
          </Popover>
          <ThemeToggle />
          <ThemeToggle />
        </div>
      )
    }

    render(<ExtendedHarness />)

    const sw = screen.getByRole('switch', { name: 'Local only' })
    expect(sw.getAttribute('aria-checked')).toBe('false')
    await user.click(sw)
    expect(sw.getAttribute('aria-checked')).toBe('true')

    const tactile = screen.getByRole('button', { name: 'Tactile' })
    expect(tactile.getAttribute('aria-pressed')).toBe('false')
    await user.click(tactile)
    expect(tactile.getAttribute('aria-pressed')).toBe('true')

    await user.click(screen.getByRole('button', { name: 'Inspect tokens' }))
    const popoverContent = screen.getByText('Warm Atelier').closest('[data-slot="popover-content"]')
    expect(popoverContent?.querySelector('[data-slot="popup-bubble"][data-arrow]')).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Done' }))

    const inkRadios = screen.getAllByRole('radio', { name: 'Ink' })
    const paperRadios = screen.getAllByRole('radio', { name: 'Paper' })
    await user.click(inkRadios[0]!)
    expect(dom.window.document.documentElement.getAttribute('data-theme')).toBe('ink')
    expect(inkRadios[1]!.getAttribute('aria-checked')).toBe('true')
    await user.click(paperRadios[1]!)
    expect(dom.window.document.documentElement.getAttribute('data-theme')).toBeNull()
    expect(paperRadios[0]!.getAttribute('aria-checked')).toBe('true')

    const result = await act(() =>
      agent.act({
        steps: [{ ref: 'Local only', action: 'toggle' }],
      }),
    )
    expect(result.ok, result.error?.message).toBe(true)
    expect(sw.getAttribute('aria-checked')).toBe('false')
  })

  test('AccountMenu switches workspace and triggers actions', async () => {
    const user = userEvent.setup({ document: dom.window.document })
    const actions: string[] = []

    render(
      <AccountMenu
        initial="J"
        onAction={(action) => {
          actions.push(action)
        }}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Account menu' }))
    const accountPanel = screen.getByRole('button', { name: 'Personal' }).closest('[data-account-menu]')
    expect(accountPanel?.querySelector('[data-slot="popup-bubble"][data-arrow]')).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Personal' }).getAttribute('aria-pressed')).toBe('true')

    await user.click(screen.getByRole('button', { name: 'Studio' }))
    expect(screen.getByRole('button', { name: 'Studio' }).getAttribute('aria-pressed')).toBe('true')
    expect(screen.getByRole('button', { name: 'Personal' }).getAttribute('aria-pressed')).toBe('false')

    expect(screen.queryByText('Grid size')).toBeNull()
    expect(screen.queryByText('Socials')).toBeNull()
    expect(screen.queryByRole('radio', { name: 'Dark theme' })).toBeNull()

    await user.click(screen.getByRole('button', { name: 'Preferences' }))
    expect(actions).toEqual(['preferences'])
  })

  test('AccountMenu renders custom sections and trigger', async () => {
    const user = userEvent.setup({ document: dom.window.document })
    const selected: string[] = []

    render(
      <AccountMenu
        userLabel="Account menu for Local"
        triggerTestId="user-menu"
        trigger={<span>LO</span>}
        sections={[
          {
            id: 'workspace',
            items: [
              {
                id: 'profile',
                label: 'Local',
                description: 'Local workspace',
                checked: true,
                testId: 'menu-profile',
                onSelect: () => selected.push('profile'),
              },
            ],
          },
          {
            id: 'actions',
            items: [
              {
                id: 'settings',
                label: 'Settings',
                testId: 'open-settings',
                onSelect: () => selected.push('settings'),
              },
            ],
          },
        ]}
      />,
    )

    await user.click(screen.getByTestId('user-menu'))
    expect(screen.getByTestId('menu-profile').getAttribute('aria-pressed')).toBe('true')
    expect(screen.getByText('Local workspace')).toBeTruthy()
    expect(screen.queryByRole('button', { name: 'Personal' })).toBeNull()

    await user.click(screen.getByTestId('open-settings'))
    expect(selected).toEqual(['settings'])
  })

  test('Tooltip renders directional arrow and TooltipGroup reuses one panel across adjacent triggers', async () => {
    const user = userEvent.setup({ document: dom.window.document })

    render(
      <div>
        <Tooltip defaultOpen>
          <TooltipTrigger>Inspect</TooltipTrigger>
          <TooltipContent side="bottom">
            <span>Quick inspect</span>
            <TooltipShortcut>⌘I</TooltipShortcut>
          </TooltipContent>
        </Tooltip>

        <TooltipGroup anchor="group" side="top" delay={0}>
          <TooltipGroupTrigger tooltip="Open Calendar" id="cal">
            Calendar
          </TooltipGroupTrigger>
          <TooltipGroupTrigger tooltip="Open Mail" id="mail">
            Mail
          </TooltipGroupTrigger>
        </TooltipGroup>
      </div>,
    )

    const singleContent = screen.getByText('Quick inspect').closest('[data-slot="tooltip-content"]')
    expect(singleContent).toBeTruthy()
    const singleBubble = singleContent?.querySelector('[data-slot="popup-bubble"][data-tone="tooltip"][data-arrow]')
    expect(singleBubble).toBeTruthy()

    const calBtn = screen.getByRole('button', { name: 'Calendar' })
    const mailBtn = screen.getByRole('button', { name: 'Mail' })

    await user.hover(calBtn)
    await act(async () => {
      await new Promise((r) => setTimeout(r, 20))
    })

    const calText = screen.getByText('Open Calendar')
    const sharedPanel = calText.closest('[data-slot="tooltip-content"]')
    expect(sharedPanel).toBeTruthy()
    expect(sharedPanel?.hasAttribute('data-open')).toBe(true)
    expect(sharedPanel?.hasAttribute('data-group-arrow')).toBe(true)
    expect(sharedPanel?.querySelector('[data-slot="popup-bubble"][data-tone="tooltip"][data-arrow]')).toBeTruthy()

    await user.hover(mailBtn)
    await act(async () => {
      await new Promise((r) => setTimeout(r, 20))
    })

    const mailText = screen.getByText('Open Mail')
    const samePanel = mailText.closest('[data-slot="tooltip-content"]')
    expect(samePanel).toBe(sharedPanel)
    expect(samePanel?.hasAttribute('data-open')).toBe(true)

    await user.keyboard('{Escape}')
    await act(async () => {
      await new Promise((r) => setTimeout(r, 20))
    })
    expect(sharedPanel?.hasAttribute('data-open')).toBe(false)
  })

  test('SelectItem renders highlight indicator dot for hovered option alongside selected indicator', async () => {
    const user = userEvent.setup({ document: dom.window.document })

    render(
      <Select
        items={[
          { value: 'paper', label: 'Paper Monochrome' },
          { value: 'ink', label: 'Ink High-Contrast' },
          { value: 'split', label: 'Dual Polarity' },
        ]}
        defaultValue="ink"
      >
        <SelectLabel>Palette mode</SelectLabel>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="paper">Paper Monochrome</SelectItem>
          <SelectItem value="ink">Ink High-Contrast</SelectItem>
          <SelectItem value="split">Dual Polarity</SelectItem>
        </SelectContent>
      </Select>,
    )

    await user.click(screen.getByRole('combobox', { name: 'Palette mode' }))

    const paper = screen.getByRole('option', { name: 'Paper Monochrome' })
    const ink = screen.getByRole('option', { name: 'Ink High-Contrast' })

    expect(ink.hasAttribute('data-selected')).toBe(true)
    expect(ink.querySelector('[data-slot="select-item-indicator"]')).toBeTruthy()
    expect(paper.querySelector('[data-slot="select-item-indicator"]')).toBeNull()
    expect(paper.querySelector('[data-highlight-indicator]')).toBeTruthy()

    await user.hover(paper)
    expect(paper.hasAttribute('data-highlighted')).toBe(true)
    expect(paper.hasAttribute('data-selected')).toBe(false)
    expect(paper.querySelector('[data-highlight-indicator]')?.getAttribute('aria-hidden')).toBe('true')

    await user.click(paper)
    expect(screen.getByRole('combobox', { name: 'Palette mode' }).textContent).toContain('Paper Monochrome')
  })

  test('Menu handles actions, danger tone, checkbox, and radio items', async () => {
    const user = userEvent.setup({ document: dom.window.document })
    const actions: string[] = []

    function Harness() {
      const [pinned, setPinned] = useState(false)
      const [sort, setSort] = useState('due')
      return (
        <Menu onAction={(v) => actions.push(v)}>
          <MenuTrigger>Deck actions</MenuTrigger>
          <MenuContent>
            <MenuGroup>
              <MenuGroupLabel>Actions</MenuGroupLabel>
              <MenuItem value="rename" shortcut="mod+r">
                Rename
              </MenuItem>
              <MenuCheckboxItem
                value="pin"
                checked={pinned}
                onCheckedChange={setPinned}
                closeOnSelect={false}
              >
                Pin deck
              </MenuCheckboxItem>
            </MenuGroup>
            <MenuSeparator />
            <MenuRadioGroup value={sort} onValueChange={setSort}>
              <MenuGroupLabel>Sort order</MenuGroupLabel>
              <MenuRadioItem value="due" closeOnSelect={false}>Due first</MenuRadioItem>
              <MenuRadioItem value="alpha" closeOnSelect={false}>Alphabetical</MenuRadioItem>
            </MenuRadioGroup>
            <MenuSeparator />
            <MenuItem value="delete" tone="danger">
              Delete deck
            </MenuItem>
          </MenuContent>
        </Menu>
      )
    }

    render(<Harness />)
    await user.click(screen.getByRole('button', { name: 'Deck actions' }))
    const rename = screen.getByRole('menuitem', { name: 'Rename' })
    expect(rename.getAttribute('aria-keyshortcuts')).toBeTruthy()
    expect(rename.querySelector('kbd[data-slot="menu-shortcut"]')).toBeTruthy()
    const pin = screen.getByRole('menuitemcheckbox', { name: 'Pin deck' })
    expect(pin.getAttribute('aria-checked')).toBe('false')
    await user.click(pin)
    expect(pin.getAttribute('aria-checked')).toBe('true')

    const alpha = screen.getByRole('menuitemradio', { name: 'Alphabetical' })
    await user.click(alpha)
    expect(alpha.getAttribute('aria-checked')).toBe('true')

    const del = screen.getByRole('menuitem', { name: 'Delete deck' })
    expect(del.hasAttribute('data-destructive')).toBe(true)
    await user.click(del)
    expect(actions).toContain('delete')
  })

  test('MenuRadioGroup isolates duplicate item values across separate groups in the same menu', async () => {
    const user = userEvent.setup({ document: dom.window.document })

    function Harness() {
      const [status, setStatus] = useState<'all' | 'due' | 'new'>('all')
      const [sort, setSort] = useState<'alpha' | 'due'>('alpha')
      return (
        <Menu>
          <MenuTrigger>Filter</MenuTrigger>
          <MenuContent>
            <MenuRadioGroup value={status} onValueChange={setStatus}>
              <MenuGroupLabel>Status</MenuGroupLabel>
              <MenuRadioItem value="all" closeOnSelect={false}>All</MenuRadioItem>
              <MenuRadioItem value="due" closeOnSelect={false}>Due</MenuRadioItem>
              <MenuRadioItem value="new" closeOnSelect={false}>New</MenuRadioItem>
            </MenuRadioGroup>
            <MenuSeparator />
            <MenuRadioGroup value={sort} onValueChange={setSort}>
              <MenuGroupLabel>Sort by</MenuGroupLabel>
              <MenuRadioItem value="alpha" closeOnSelect={false}>A-Z</MenuRadioItem>
              <MenuRadioItem value="due" closeOnSelect={false}>Due soonest</MenuRadioItem>
            </MenuRadioGroup>
          </MenuContent>
        </Menu>
      )
    }

    render(<Harness />)
    await user.click(screen.getByRole('button', { name: 'Filter' }))

    const statusDue = screen.getByRole('menuitemradio', { name: 'Due' })
    const sortDue = screen.getByRole('menuitemradio', { name: 'Due soonest' })
    const statusNew = screen.getByRole('menuitemradio', { name: 'New' })

    expect(statusDue.getAttribute('aria-checked')).toBe('false')
    expect(sortDue.getAttribute('aria-checked')).toBe('false')

    await user.click(statusDue)
    expect(statusDue.getAttribute('aria-checked')).toBe('true')
    expect(sortDue.getAttribute('aria-checked')).toBe('false')

    await user.click(statusNew)
    expect(statusNew.getAttribute('aria-checked')).toBe('true')
    expect(statusDue.getAttribute('aria-checked')).toBe('false')
    expect(sortDue.getAttribute('aria-checked')).toBe('false')

    await user.click(sortDue)
    expect(sortDue.getAttribute('aria-checked')).toBe('true')
    expect(statusNew.getAttribute('aria-checked')).toBe('true')
  })

  test('Textarea, Checkbox, CheckboxRow, Field, FormRow, and IconButton work together', async () => {
    const user = userEvent.setup({ document: dom.window.document })
    let iconClicks = 0

    function Harness() {
      const [code, setCode] = useState('')
      const [flags, setFlags] = useState<string[]>(['bury'])
      return (
        <div>
          <Field name="template">
            <FieldLabel>Card CSS</FieldLabel>
            <Textarea variant="code" value={code} onValueChange={setCode} />
            <FieldDescription>Applied to both sides.</FieldDescription>
          </Field>
          <CheckboxGroup aria-label="Deck options" value={flags} onValueChange={setFlags}>
            <CheckboxRow value="bury" label="Bury siblings" description="Hold related cards until tomorrow" />
            <CheckboxRow value="fuzz" label="Fuzz intervals" />
          </CheckboxGroup>
          <FormRow
            label="Daily limit"
            description="Max new cards per day"
            control={<Checkbox aria-label="Enable daily limit" defaultChecked />}
          />
          <IconButton aria-label="Add item" onClick={() => { iconClicks += 1 }}>
            +
          </IconButton>
        </div>
      )
    }

    render(<Harness />)
    const ta = screen.getByRole('textbox', { name: 'Card CSS' }) as HTMLTextAreaElement
    expect(ta.getAttribute('spellcheck')).toBe('false')
    await user.type(ta, '.card {{ color: red; }}')
    expect(ta.value).toContain('.card')

    const fuzz = screen.getByRole('checkbox', { name: 'Fuzz intervals' })
    expect(fuzz.getAttribute('aria-checked')).toBe('false')
    await user.click(fuzz)
    expect(fuzz.getAttribute('aria-checked')).toBe('true')

    await user.click(screen.getByRole('button', { name: 'Add item' }))
    expect(iconClicks).toBe(1)
  })

  test('ConfirmDialog runs onConfirm and cancels cleanly', async () => {
    const user = userEvent.setup({ document: dom.window.document })
    let confirmed = 0

    render(
      <ConfirmDialog
        trigger={<Button variant="danger">Delete note</Button>}
        title="Delete this note?"
        description="This permanently removes all cards from this note."
        confirmLabel="Delete"
        onConfirm={() => {
          confirmed += 1
        }}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Delete note' }))
    expect(screen.getByRole('alertdialog', { name: 'Delete this note?' })).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Delete' }))
    expect(confirmed).toBe(1)
  })

  test('ToastRegion, StatusBanner, ProgressBar, StackedProgressBar, ProgressRing, Avatar, Breadcrumb, FileUpload, and FormattingBar render and function', async () => {
    const user = userEvent.setup({ document: dom.window.document })
    const toaster = createToaster()
    let boldPressed = false
    let crumbsClicked = 0

    render(
      <div>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asButton onPress={() => { crumbsClicked += 1 }}>
                Decks
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Organic Chemistry</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <Avatar name="Ada Lovelace" />
        <ProgressBar label="Daily goal" value={75} showValue />
        <StackedProgressBar
          aria-label="Memory breakdown"
          segments={[
            { value: 40, tone: 'success', label: 'Mastered' },
            { value: 20, tone: 'warning', label: 'Learning' },
          ]}
        />
        <ProgressRing aria-label="Recall" value={82} />
        <FileUpload prompt="Drop .apkg file" />
        <FormattingBar>
          <Toggle aria-label="Bold" onPressedChange={(p) => { boldPressed = p }}>
            B
          </Toggle>
          <ToolbarSeparator />
          <ToolbarButton>Attach</ToolbarButton>
        </FormattingBar>
        <StatusBanner>Card undone</StatusBanner>
        <Button onClick={() => toaster('Copied question')}>Notify</Button>
        <ToastRegion toaster={toaster}>
          {() => (
            <Toast>
              <ToastTitle />
            </Toast>
          )}
        </ToastRegion>
      </div>,
    )

    expect(screen.getByText('AL')).toBeTruthy()
    expect(screen.getByRole('progressbar', { name: 'Daily goal' }).getAttribute('aria-valuenow')).toBe('75')
    expect(screen.getByRole('progressbar', { name: 'Recall' }).getAttribute('aria-valuenow')).toBe('82')
    expect(screen.getByText('Card undone').closest('[role="status"]')).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Browse files' })).toBeTruthy()

    await user.click(screen.getByRole('button', { name: 'Decks' }))
    expect(crumbsClicked).toBe(1)

    await user.click(screen.getByRole('button', { name: 'Bold' }))
    expect(boldPressed).toBe(true)

    await user.click(screen.getByRole('button', { name: 'Notify' }))
    expect(screen.getByText('Copied question')).toBeTruthy()
    act(() => {
      toaster.dismiss()
    })
  })

  test('SettingsSidebar and ResizableSidebar work with keyboard navigation', async () => {
    const user = userEvent.setup({ document: dom.window.document })

    render(
      <ResizableSidebar
        sidebar={<div>Deck tree</div>}
        handleLabel="Resize workspace sidebar"
      >
        <SettingsSidebar defaultValue="general">
          <SettingsSidebarNav aria-label="Settings sections">
            <SettingsSidebarGroup label="Workspace">
              <SettingsSidebarItem value="general">General</SettingsSidebarItem>
              <SettingsSidebarItem value="scheduling">Scheduling</SettingsSidebarItem>
            </SettingsSidebarGroup>
            <SettingsSidebarGroup label="Account" divided>
              <SettingsSidebarItem value="profile">Profile</SettingsSidebarItem>
            </SettingsSidebarGroup>
          </SettingsSidebarNav>
          <SettingsSidebarPanel value="general">General settings panel</SettingsSidebarPanel>
          <SettingsSidebarPanel value="scheduling">Scheduling panel</SettingsSidebarPanel>
          <SettingsSidebarPanel value="profile">Profile panel</SettingsSidebarPanel>
        </SettingsSidebar>
      </ResizableSidebar>,
    )

    expect(screen.getByRole('separator', { name: 'Resize workspace sidebar' })).toBeTruthy()
    expect(screen.getByText('General settings panel')).toBeTruthy()

    await user.click(screen.getByRole('tab', { name: 'Scheduling' }))
    expect(screen.getByText('Scheduling panel')).toBeTruthy()

    const list = screen.getByRole('tablist', { name: 'Settings sections' })
    const pill = list.querySelector('[data-tabs-hover-pill]') as HTMLElement
    expect(pill).toBeTruthy()

    const generalTab = screen.getByRole('tab', { name: 'General' })
    const schedulingTab = screen.getByRole('tab', { name: 'Scheduling' })
    const profileTab = screen.getByRole('tab', { name: 'Profile' })

    list.getBoundingClientRect = () => new DOMRect(0, 100, 200, 180)
    generalTab.getBoundingClientRect = () => new DOMRect(0, 120, 200, 32)
    schedulingTab.getBoundingClientRect = () => new DOMRect(0, 154, 200, 32)
    profileTab.getBoundingClientRect = () => new DOMRect(0, 220, 200, 32)

    fireEvent.pointerLeave(list)
    expect(pill.hasAttribute('data-visible')).toBe(false)

    fireEvent.pointerOver(generalTab)
    expect(pill.hasAttribute('data-visible')).toBe(true)
    expect(pill.hasAttribute('data-instant')).toBe(true)
    expect(pill.style.transform).toBe('translateY(20px)')
    expect(pill.style.height).toBe('32px')

    fireEvent.pointerOver(schedulingTab)
    expect(pill.hasAttribute('data-visible')).toBe(true)
    expect(pill.hasAttribute('data-instant')).toBe(false)
    expect(pill.style.transform).toBe('translateY(54px)')

    fireEvent.pointerOver(profileTab)
    expect(pill.hasAttribute('data-visible')).toBe(true)
    expect(pill.hasAttribute('data-instant')).toBe(false)
    expect(pill.style.transform).toBe('translateY(120px)')

    fireEvent.pointerLeave(list)
    expect(pill.hasAttribute('data-visible')).toBe(false)
  })

  test('SortableTree reorders and nests items via keyboard, and CardStack + LayeredCard cycle and drag', async () => {
    const user = userEvent.setup({ document: dom.window.document })

    const reordered = reorderTreeItems(
      [
        { id: 'a', label: 'Algorithms', depth: 0 },
        { id: 'b', label: 'Biology', depth: 0 },
        { id: 'c', label: 'Chemistry', depth: 0 },
      ],
      'c',
      'a',
      'inside',
    )
    expect(reordered.map((x) => `${x.id}:${x.depth}`)).toEqual(['a:0', 'c:1', 'b:0'])

    const swipes: string[] = []
    function DndHarness() {
      const [tree, setTree] = useState([
        { id: 'd1', label: 'Math', depth: 0 },
        { id: 'd2', label: 'Physics', depth: 0 },
      ])
      const [cards, setCards] = useState([
        { id: 'c1', front: 'What is F = ma?' },
        { id: 'c2', front: 'What is E = mc²?' },
      ])

      return (
        <div>
          <SortableTree
            aria-label="Decks"
            items={tree}
            onMove={({ nextItems }) => setTree(nextItems)}
            renderItem={(item, { handleProps }) => (
              <div>
                <span {...handleProps}>⋮⋮</span>
                <span>{item.label}</span>
              </div>
            )}
          />
          <LayeredCard draggablePayload={{ id: 'tile-1' }} footer={<span>Preview footer</span>}>
            <div>Layered preview content</div>
          </LayeredCard>
          <CardStack
            aria-label="Flashcard stack"
            items={cards}
            getKey={(c) => c.id}
            getLabel={(c) => c.front}
            onSwipe={(item, dir) => swipes.push(`${item.id}:${dir}`)}
            onCycle={(_item, next) => setCards(next)}
            renderItem={(item) => <div>{item.front}</div>}
          />
        </div>
      )
    }

    render(<DndHarness />)

    const physicsHandle = screen.getByRole('button', { name: 'Reorder Physics' })
    physicsHandle.focus()
    await user.keyboard(' ')
    expect(physicsHandle.getAttribute('aria-pressed')).toBe('true')
    await user.keyboard('{ArrowUp}')
    await user.keyboard(' ')
    expect(physicsHandle.getAttribute('aria-pressed')).toBe('false')
    const listItems = screen.getAllByRole('listitem')
    expect(listItems[0]?.textContent).toContain('Physics')

    const topCard = screen.getByText('What is F = ma?').closest('[data-slot="card-stack-item"]') as HTMLElement
    topCard.focus()
    await user.keyboard('{ArrowRight}')
    expect(swipes).toEqual(['c1:right'])
    const newTop = screen.getByText('What is E = mc²?').closest('[data-slot="card-stack-item"]')
    expect(newTop?.hasAttribute('data-top')).toBe(true)
  })

  test('SortableTree pointer drag follows x/y via portal overlay and indents drop indicator when dragged right', async () => {
    const moves: { sourceId: string; targetId: string; position: string; depths: string[] }[] = []

    function PointerTreeHarness() {
      const [tree, setTree] = useState([
        { id: 'algorithms', label: 'Algorithms', depth: 0 },
        { id: 'graphs', label: 'Graph Theory', depth: 1 },
        { id: 'systems', label: 'Distributed Systems', depth: 0 },
        { id: 'chemistry', label: 'Organic Chemistry', depth: 0 },
      ])

      return (
        <SortableTree
          aria-label="Pointer decks"
          indentPx={16}
          items={tree}
          onMove={({ sourceId, targetId, position, nextItems }) => {
            setTree(nextItems)
            moves.push({
              sourceId,
              targetId,
              position,
              depths: nextItems.map((it) => `${it.id}:${it.depth ?? 0}`),
            })
          }}
          renderItem={(item, { handleProps }) => (
            <div>
              <span {...handleProps}>⋮⋮</span>
              <span>{item.label}</span>
            </div>
          )}
        />
      )
    }

    const { container } = render(<PointerTreeHarness />)
    const list = container.querySelector('[data-slot="sortable-tree"]') as HTMLElement
    list.getBoundingClientRect = () =>
      ({ top: 100, left: 20, right: 240, bottom: 260, width: 220, height: 160, x: 20, y: 100, toJSON() {} }) as DOMRect

    const listItems = screen.getAllByRole('listitem')
    listItems.forEach((el, index) => {
      const top = 100 + index * 40
      el.getBoundingClientRect = () =>
        ({ top, left: 20, right: 240, bottom: top + 36, width: 220, height: 36, x: 20, y: top, toJSON() {} }) as DOMRect
    })

    const PointerEventCtor = dom.window.PointerEvent ?? dom.window.MouseEvent
    const chemHandle = screen.getByRole('button', { name: 'Reorder Organic Chemistry' })

    fireEvent(
      chemHandle,
      new PointerEventCtor('pointerdown', {
        bubbles: true,
        button: 0,
        clientX: 30,
        clientY: 238,
        pointerId: 1,
      } as PointerEventInit),
    )

    const overlay = document.body.querySelector('[data-slot="sortable-tree-overlay"]') as HTMLElement
    expect(overlay).toBeTruthy()
    expect(overlay.style.position).toBe('fixed')

    // Drag up onto Distributed Systems (top=180..216) and 40px to the right to nest it
    fireEvent(
      document,
      new PointerEventCtor('pointermove', {
        bubbles: true,
        clientX: 70,
        clientY: 196,
        pointerId: 1,
      } as PointerEventInit),
    )

    expect(overlay.style.transform).toContain('translate3d(40px, -42px, 0)')

    const indicator = container.querySelector('[data-slot="sortable-tree-indicator"]') as HTMLElement
    expect(indicator).toBeTruthy()
    expect(indicator.getAttribute('data-depth')).toBe('1')
    expect(indicator.style.left).toBe('20px')

    fireEvent(
      document,
      new PointerEventCtor('pointerup', {
        bubbles: true,
        clientX: 70,
        clientY: 196,
        pointerId: 1,
      } as PointerEventInit),
    )

    expect(document.body.querySelector('[data-slot="sortable-tree-overlay"]')).toBeNull()
    expect(moves).toHaveLength(1)
    expect(moves[0]?.position).toBe('inside')
    expect(moves[0]?.targetId).toBe('systems')
    expect(moves[0]?.depths).toEqual(['algorithms:0', 'graphs:1', 'systems:0', 'chemistry:1'])

    await act(async () => {
      await Promise.resolve()
    })
  })

  test('MenuContent and SelectContent animate a sliding highlight pill across highlighted items', async () => {
    const user = userEvent.setup({ document: dom.window.document })

    render(
      <div>
        <Menu>
          <MenuTrigger>More</MenuTrigger>
          <MenuContent>
            <MenuItem value="custom">Custom study</MenuItem>
            <MenuItem value="options">Options</MenuItem>
            <MenuItem value="delete" tone="danger">
              Delete deck
            </MenuItem>
          </MenuContent>
        </Menu>
        <Select
          items={[
            { value: 'all', label: 'All' },
            { value: 'due', label: 'Due' },
            { value: 'new', label: 'New' },
          ]}
          defaultValue="all"
        >
          <SelectLabel>Status</SelectLabel>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="due">Due</SelectItem>
            <SelectItem value="new">New</SelectItem>
          </SelectContent>
        </Select>
      </div>,
    )

    await user.click(screen.getByRole('button', { name: 'More' }))
    const menu = screen.getByRole('menu')
    const menuPill = menu.querySelector('[data-highlight-pill]') as HTMLElement
    expect(menuPill).toBeTruthy()

    const custom = screen.getByRole('menuitem', { name: 'Custom study' })
    const options = screen.getByRole('menuitem', { name: 'Options' })
    const del = screen.getByRole('menuitem', { name: 'Delete deck' })

    menu.getBoundingClientRect = () => new DOMRect(0, 100, 200, 140)
    custom.getBoundingClientRect = () => new DOMRect(0, 104, 192, 32)
    options.getBoundingClientRect = () => new DOMRect(0, 136, 192, 32)
    del.getBoundingClientRect = () => new DOMRect(0, 176, 192, 32)

    await user.hover(custom)
    await act(async () => {
      await Promise.resolve()
    })
    expect(menuPill.hasAttribute('data-visible')).toBe(true)
    expect(menuPill.hasAttribute('data-instant')).toBe(true)
    expect(menuPill.getAttribute('data-tone')).toBeNull()
    expect(menuPill.style.transform).toBe('translateY(4px)')
    expect(menuPill.style.height).toBe('32px')

    fireEvent.pointerMove(options, { clientX: 40, clientY: 150, pointerType: 'mouse' })
    await act(async () => {
      await Promise.resolve()
    })
    expect(options.hasAttribute('data-highlighted')).toBe(true)
    expect(menuPill.style.transform).toBe('translateY(36px)')
    expect(menuPill.hasAttribute('data-visible')).toBe(true)
    expect(menuPill.hasAttribute('data-instant')).toBe(false)

    await user.keyboard('{ArrowDown}')
    await act(async () => {
      await Promise.resolve()
    })
    expect(del.hasAttribute('data-highlighted')).toBe(true)
    expect(menuPill.getAttribute('data-tone')).toBe('danger')
    expect(menuPill.hasAttribute('data-instant')).toBe(false)
    expect(menuPill.style.transform).toBe('translateY(76px)')

    await user.unhover(del)
    fireEvent.pointerLeave(menu)
    await act(async () => {
      await Promise.resolve()
    })
    expect(menuPill.hasAttribute('data-visible')).toBe(false)

    await user.keyboard('{Escape}')

    await user.click(screen.getByRole('combobox', { name: 'Status' }))
    const listbox = screen.getByRole('listbox')
    const selectPill = listbox.querySelector('[data-highlight-pill]') as HTMLElement
    expect(selectPill).toBeTruthy()

    const allOpt = screen.getByRole('option', { name: 'All' })
    const dueOpt = screen.getByRole('option', { name: 'Due' })
    listbox.getBoundingClientRect = () => new DOMRect(0, 200, 180, 120)
    allOpt.getBoundingClientRect = () => new DOMRect(0, 204, 172, 30)
    dueOpt.getBoundingClientRect = () => new DOMRect(0, 234, 172, 30)

    await user.hover(dueOpt)
    await act(async () => {
      await Promise.resolve()
    })
    expect(selectPill.hasAttribute('data-visible')).toBe(true)
    expect(selectPill.style.transform).toBe('translateY(34px)')
    expect(selectPill.style.height).toBe('30px')
  })

  test('Icon renders Poetic Layered Soft and Line SVGs for every registered icon', () => {
    const { container } = render(
      <div>
        {ICON_NAMES.map((name) => (
          <Icon key={name} name={name} size={16} />
        ))}
      </div>,
    )
    const svgs = container.querySelectorAll('svg.poetic-icon')
    expect(svgs.length).toBe(ICON_NAMES.length)
    expect(container.querySelectorAll('svg.poetic-icon-layered').length).toBeGreaterThan(25)
    expect(container.querySelectorAll('svg.poetic-icon-line').length).toBeGreaterThan(5)
    for (const svg of svgs) {
      expect(svg.getAttribute('aria-hidden')).toBe('true')
    }
  })

  test('TopBar renders progressive blur backdrop and omits it when blur={false}', () => {
    const { container, rerender } = render(
      <TopBar>
        <span>Default header</span>
      </TopBar>,
    )

    const header = container.querySelector('header[data-slot="top-bar"]')
    expect(header).toBeTruthy()
    expect(header?.hasAttribute('data-scrolled')).toBe(false)
    expect(header?.querySelector('[data-slot="top-bar-backdrop"]')).toBeTruthy()
    expect(screen.getByText('Default header')).toBeTruthy()

    rerender(
      <TopBar blur={false}>
        <span>No blur</span>
      </TopBar>,
    )
    expect(header?.querySelector('[data-slot="top-bar-backdrop"]')).toBeNull()
  })

  test('TopBar toggles data-scrolled and swaps inert/aria-hidden between default and scrolledContent', () => {
    const { container, rerender } = render(
      <TopBar scrolled={false} scrolledContent={<button type="button">Compact action</button>}>
        <button type="button">Default action</button>
      </TopBar>,
    )

    const header = container.querySelector('header[data-slot="top-bar"]')!
    const defaultLayer = header.querySelector('[data-slot="top-bar-default"]')!
    const scrolledLayer = header.querySelector('[data-slot="top-bar-scrolled"]')!

    expect(header.hasAttribute('data-scrolled')).toBe(false)
    expect(defaultLayer.hasAttribute('inert')).toBe(false)
    expect(defaultLayer.getAttribute('aria-hidden')).toBeNull()
    expect(scrolledLayer.hasAttribute('inert')).toBe(true)
    expect(scrolledLayer.getAttribute('aria-hidden')).toBe('true')

    rerender(
      <TopBar scrolled={true} scrolledContent={<button type="button">Compact action</button>}>
        <button type="button">Default action</button>
      </TopBar>,
    )

    expect(header.hasAttribute('data-scrolled')).toBe(true)
    expect(defaultLayer.hasAttribute('inert')).toBe(true)
    expect(defaultLayer.getAttribute('aria-hidden')).toBe('true')
    expect(scrolledLayer.hasAttribute('inert')).toBe(false)
    expect(scrolledLayer.getAttribute('aria-hidden')).toBeNull()
  })

  test('BarChart gives screen readers every value and Heatmap renders its level scale', () => {
    render(
      <div>
        <BarChart
          data={[{ day: 'Mon', n: 3 }, { day: 'Today', n: 7 }]}
          x="day"
          series={[{ label: 'Reviews', value: 'n' }]}
          guide={{ value: 20, label: 'Goal' }}
        />
        <Heatmap data={[{ date: '2026-12-04', value: 2 }, { date: '2026-12-05', value: 5 }]} weeks={2} />
      </div>,
    )
    const table = screen.getByRole('table')
    expect(table.textContent).toContain('Today')
    expect(table.textContent).toContain('7')
    expect(screen.getByRole('group', { name: 'Levels' })).toBeTruthy()
  })

  test('Flow rolls digits in the direction of change and keeps accessible text intact', () => {
    const { container, rerender } = render(<Flow value={140} format={(n) => `${n} ms`} />)
    expect(screen.getByText('140 ms')).toBeTruthy()
    expect(container.querySelector('[data-dir]')).toBeNull()

    rerender(<Flow value={152} format={(n) => `${n} ms`} />)
    expect(screen.getByText('152 ms')).toBeTruthy()
    expect(container.querySelectorAll('.poetic-flow-digit[data-dir="up"]').length).toBeGreaterThan(0)

    rerender(<Flow value={98} format={(n) => `${n} ms`} />)
    expect(screen.getByText('98 ms')).toBeTruthy()
    expect(container.querySelectorAll('.poetic-flow-digit[data-dir="down"]').length).toBeGreaterThan(0)
  })

  test('Toplight Toolbar supports cap/open ends, dashed zone separators, selected chip, action pill, and unlit handle', async () => {
    const user = userEvent.setup({ document: dom.window.document })
    let committed = 0
    const { container } = render(
      <div>
        <ToolbarHandle size="lg" />
        <Toolbar aria-label="Studio dock" size="lg" start="cap" end="open">
          <ToolbarButton icon selected aria-label="Draw">
            D
          </ToolbarButton>
          <ToolbarSeparator dashed />
          <ToolbarAction onClick={() => { committed += 1 }}>Record</ToolbarAction>
        </Toolbar>
      </div>,
    )

    expect(container.querySelector('[data-slot="toolbar-handle"]')?.className).toContain('poetic-bar-handle')
    const toolbar = screen.getByRole('toolbar', { name: 'Studio dock' })
    expect(toolbar.className).toContain('rounded-s-[16px]')
    expect(toolbar.className).toContain('rounded-e-[24px]')
    expect(screen.getByRole('button', { name: 'Draw' }).getAttribute('aria-pressed')).toBe('true')
    expect(screen.getByRole('button', { name: 'Draw' }).hasAttribute('data-selected')).toBe(true)
    expect(container.querySelector('.poetic-divider-dashed')).toBeTruthy()

    const action = screen.getByRole('button', { name: 'Record' })
    expect(action.className).toContain('rounded-full')
    await user.click(action)
    expect(committed).toBe(1)
  })

  test('2D controls render flat surfaces without decorative bead layers, StatBar renders flush metrics with Flow, and EmptyState has no dashed border', () => {
    const { container } = render(
      <div>
        <Button variant="accent">Ship</Button>
        <Button variant="primary">Primary</Button>
        <EmptyState>Start your first deck</EmptyState>
        <StatCard label="Latency" value={140} format={(n) => `${n} ms`} delta="-62%" deltaTone="good" />
        <StatBar
          caption="This week against last week"
          items={[
            { label: 'Reviewed', value: 418, delta: '+14%', deltaTone: 'good' },
            { label: 'Retention', value: 93, format: (n) => `${n}%` },
          ]}
        />
      </div>,
    )

    const ship = screen.getByRole('button', { name: 'Ship' })
    expect(ship.className).toContain('bg-accent')
    expect(ship.querySelectorAll('.poetic-dew-l').length).toBe(0)

    const primary = screen.getByRole('button', { name: 'Primary' })
    expect(primary.className).toContain('bg-primary')

    const empty = screen.getByText('Start your first deck')
    expect(empty.className).not.toContain('border-dashed')

    expect(screen.getByText('140 ms')).toBeTruthy()
    expect(screen.getByText('-62%')).toBeTruthy()
    expect(screen.getByText('This week against last week')).toBeTruthy()
    expect(screen.getByText('418')).toBeTruthy()
    expect(container.querySelectorAll('.poetic-dew-face').length).toBe(0)
  })

  test('ProgressBar surges with a single SVG Bayer mask, StatusBanner uses Poetic banner motion without dither, and ToastRegion stacks and expands on hover', async () => {
    const toaster = createToaster()
    const { container, rerender } = render(
      <div>
        <ProgressBar label="Importing deck" value={20} />
        <StatusBanner floating={false}>Card undone</StatusBanner>
        <ToastRegion toaster={toaster} />
      </div>,
    )

    const banner = screen.getByText('Card undone').closest('[role="status"]') as HTMLElement
    expect(banner.className).toContain('poetic-banner-enter')
    expect(banner.className).not.toContain('poetic-enter')
    expect(banner.className).toContain('shadow-banner-neutral')
    expect(banner.className).not.toContain('shadow-overlay')

    rerender(
      <div>
        <ProgressBar label="Importing deck" value={45} />
        <StatusBanner floating={false}>Card undone</StatusBanner>
        <ToastRegion toaster={toaster} />
      </div>,
    )

    const indicator = container.querySelector('[data-slot="progress-indicator"]') as HTMLElement
    expect(indicator.querySelector('canvas')).toBeNull()
    expect(indicator.querySelector('mask')).toBeTruthy()
    expect(indicator.querySelector('[data-surging]')).toBeTruthy()

    act(() => {
      toaster('First toast', { description: 'Older item' })
      toaster.success('Second toast')
    })
    const region = container.querySelector('[data-slot="toast-region"]') as HTMLElement
    expect(region.querySelectorAll('[data-slot="toast"]').length).toBe(2)
    expect(region.hasAttribute('data-expanded')).toBe(false)

    fireEvent.pointerEnter(region)
    expect(region.hasAttribute('data-expanded')).toBe(true)

    act(() => {
      toaster.dismiss()
    })
  })

  test('Glass subpath renders static refractive Glass and asChild host with cursor interaction disabled', async () => {
    const { DEFAULT_GLASS_OPTICS, Glass, GlassLayer } = await import('./glass')
    const user = userEvent.setup()
    let clicks = 0

    expect(DEFAULT_GLASS_OPTICS.cursorLight).toBe(false)
    expect(DEFAULT_GLASS_OPTICS.pointerLight).toBe(false)
    expect(DEFAULT_GLASS_OPTICS.bendMode).toBe('bezel')

    render(
      <div>
        <Glass className="rounded-[14px] px-4 py-2">
          <span>Make it yours</span>
        </Glass>
        <Glass asChild>
          <button
            type="button"
            onClick={() => {
              clicks += 1
            }}
          >
            A colour per space
          </button>
        </Glass>
        <div data-glass-host="">
          <GlassLayer blur={8} tint={0.18} />
          <span>Raw layer</span>
        </div>
      </div>,
    )

    const pill = screen.getByText('Make it yours').closest('[data-glass-host]')
    expect(pill).toBeTruthy()
    expect(pill?.querySelector('canvas')).toBeTruthy()

    const button = screen.getByRole('button', { name: 'A colour per space' })
    expect(button.hasAttribute('data-glass-host')).toBe(true)
    await user.click(button)
    expect(clicks).toBe(1)

    expect(screen.getByText('Raw layer')).toBeTruthy()
  })
})
