import { Button, Icon, PoeticAppIcon } from '@poetic/ui'
import {
  BenchmarkGrid,
  DownloadModal,
  FeatureCarousel,
  FramedHero,
  InteractiveStage,
  ReleaseBand,
  SiteFooter,
  SiteNav,
  SpotlightSection,
  WindowMockup,
} from '@poetic/ui/blocks'
import { useState } from 'react'

export default function LandingPresetDemo() {
  const [downloadOpen, setDownloadOpen] = useState(false)

  return (
    <div className="w-full overflow-hidden rounded-[20px] border border-border bg-canvas">
      <SiteNav
        sticky={false}
        brand={
          <>
            <PoeticAppIcon className="h-6 w-6" />
            <span>Poetic</span>
          </>
        }
        links={[
          { label: 'Features', href: '#preset-features' },
          { label: 'Make it yours', href: '#preset-stage' },
          { label: 'Measured', href: '#preset-measured' },
          { label: 'iPhone', href: '#preset-beta', badge: 'Beta' },
        ]}
        action={
          <Button
            variant="primary"
            size="sm"
            className="rounded-full px-4"
            onClick={() => setDownloadOpen(true)}
          >
            <Icon name="download" size={14} />
            Download
          </Button>
        }
      />

      <FramedHero
        announcement={{
          badge: 'New',
          label: 'Try the iPhone beta',
          href: '#preset-beta',
        }}
        title="A small, fast, quiet workspace for the Mac."
        subtitle="Built on native primitives so it launches in a blink, rests at 42 MB of memory, and stays out of your way."
        actions={
          <>
            <Button
              variant="primary"
              size="lg"
              className="rounded-full px-6"
              onClick={() => setDownloadOpen(true)}
            >
              <Icon name="download" size={15} />
              Download for macOS
            </Button>
            <Button
              variant="secondary"
              size="lg"
              className="rounded-full px-5"
              onClick={() => setDownloadOpen(true)}
            >
              Intel Mac
            </Button>
          </>
        }
        meta="Version 1.0.26 · 14.9 MB · macOS 14 or later"
        backdrop="harbor"
        imageSrc="/paintings/moret-bridge.jpg"
        media={<WindowMockup layout="sidebar" title="Field journal" subtitle="Paper & Ink" lines={6} />}
      />

      <FeatureCarousel
        id="preset-features"
        kicker={
          <>
            <Icon name="sparkles" size={13} />
            Features
          </>
        }
        title="Built in, so there is nothing to install."
        subtitle="Everything you reach for daily, already composed."
        items={[
          {
            id: 'fold',
            title: 'A column that folds',
            icon: <Icon name="sidebar" size={13} />,
            backdrop: 'harbor',
            imageSrc: '/paintings/moret-bridge.jpg',
            bleed: true,
            visual: (
              <WindowMockup
                layout="sidebar"
                bleed
                showSpaceDots={false}
                title="Typography"
                lines={5}
                className="h-full w-full"
              />
            ),
            captionLead: 'Fold the column',
            captionBody: 'to its icons with',
            shortcut: '⌘S',
          },
          {
            id: 'split',
            title: 'Split View',
            icon: <Icon name="field" size={13} />,
            backdrop: 'canyon',
            imageSrc: '/paintings/warm-canyon.jpg',
            visual: (
              <WindowMockup
                layout="split"
                title="The article"
                secondaryTitle="Notes"
                lines={4}
                className="w-full"
              />
            ),
            captionLead: 'Two pages side by side,',
            shortcut: '⌥⌘N',
          },
          {
            id: 'reader',
            title: 'Reading mode',
            icon: <Icon name="book" size={13} />,
            backdrop: 'twilight',
            imageSrc: '/paintings/garden-blossoms.jpg',
            visual: (
              <WindowMockup
                layout="reader"
                title="Bauhaus"
                subtitle="en.wikipedia.org"
                lines={4}
                className="w-full"
              />
            ),
            captionLead: 'Just the article,',
            shortcut: '⇧⌘R',
          },
        ]}
      />

      <InteractiveStage
        id="preset-stage"
        kicker={
          <>
            <Icon name="sliders" size={13} />
            Make it yours
          </>
        }
        title="The window bends to how you work."
        backdrop="coast"
        imageSrc="/paintings/stormy-coast.jpg"
        defaultModeId="icons"
        modes={[
          {
            id: 'icons',
            label: 'Icons only',
            icon: <Icon name="sidebar" size={13} />,
            stage: <WindowMockup layout="icons" title="Typography" lines={5} />,
          },
          {
            id: 'top',
            label: 'Tabs across the top',
            icon: <Icon name="field" size={13} />,
            stage: <WindowMockup layout="top-tabs" title="Typography" lines={5} />,
          },
          {
            id: 'split',
            label: 'Split workspace',
            icon: <Icon name="deck" size={13} />,
            stage: <WindowMockup layout="split" title="Draft" secondaryTitle="References" lines={4} />,
          },
        ]}
      />

      <SpotlightSection
        id="preset-beta"
        kicker={
          <>
            <Icon name="moon" size={13} />
            Sleeping tabs
          </>
        }
        title="Nineteen tabs asleep. 88% lighter."
        body="Idle pages step aside and keep their scroll position. Pick any tab and it wakes back up in a fifth of a second."
        link={{ label: 'How it was measured', href: '#preset-measured' }}
        backdrop="meadow"
        imageSrc="/paintings/poppy-meadow.jpg"
        media={<WindowMockup layout="sidebar" title="Web browser" lines={5} />}
        metric={{ value: '3.2 GB', label: 'saved', delta: '-88%', deltaTone: 'success' }}
      />

      <BenchmarkGrid
        id="preset-measured"
        kicker="Measured"
        title="Weighed on the same Mac. Shorter is lighter."
        methodology="M3 Pro · fresh profile · median of three runs"
        backdrop="meadow"
        imageSrc="/paintings/poppy-meadow.jpg"
        series={[
          {
            id: 'mem',
            title: 'Memory at rest',
            unit: 'MB',
            entries: [
              { label: 'Poetic', value: 42, highlight: true },
              { label: 'Chrome', value: 356 },
              { label: 'Zen', value: 590 },
            ],
          },
          {
            id: 'disk',
            title: 'The app on disk',
            unit: 'MB',
            entries: [
              { label: 'Poetic', value: 14.9, highlight: true },
              { label: 'Safari', value: 36.1 },
              { label: 'Arc', value: 897 },
            ],
          },
        ]}
      />

      <ReleaseBand
        kicker="Open source"
        title="Open source, under the MIT licence."
        body="Every component is composable, typed, and themeable with Paper, Ink, and custom palette seeds."
        actions={
          <>
            <Button variant="primary" size="sm" className="rounded-full px-4">
              GitHub
            </Button>
            <Button variant="secondary" size="sm" className="rounded-full px-4">
              Changelog
            </Button>
          </>
        }
        releases={[
          { version: '1.0.26', date: '6 Dec', title: 'Modular landing blocks preset', added: 10, fixed: 4 },
          { version: '1.0.25', date: '5 Dec', title: 'Menu bar over the page in full screen', added: 14, fixed: 12 },
          { version: '1.0.24', date: '1 Dec', title: 'Folded column link indicator', added: 8, fixed: 9 },
        ]}
      />

      <SiteFooter
        brand={
          <div className="inline-flex items-center gap-2 font-semibold">
            <PoeticAppIcon className="h-5 w-5" />
            <span>Poetic</span>
          </div>
        }
        tagline="Quiet, composable UI blocks for Paper & Ink."
        meta="MIT licence · Version 1.0.26"
        columns={[
          {
            heading: 'Product',
            links: [
              { label: 'Features', href: '#preset-features' },
              { label: 'Make it yours', href: '#preset-stage' },
              { label: 'Measured', href: '#preset-measured' },
            ],
          },
          {
            heading: 'Open source',
            links: [
              { label: 'GitHub', href: '#top' },
              { label: 'Changelog', href: '#top' },
              { label: 'MIT licence', href: '#top' },
            ],
          },
        ]}
        copyright="© 2026 Poetic UI"
        bottomEnd="hello@poetic.ui"
      />

      <DownloadModal
        open={downloadOpen}
        onOpenChange={setDownloadOpen}
        backdrop="harbor"
        imageSrc="/paintings/moret-bridge.jpg"
        appIcon={<PoeticAppIcon className="h-9 w-9" />}
        lead="Download for macOS."
        description="Leave your email to hear when there’s a new version, or download without it."
        finePrint="Optional · release notes only. Unsubscribe anytime."
        onDownload={() => setDownloadOpen(false)}
      />
    </div>
  )
}
