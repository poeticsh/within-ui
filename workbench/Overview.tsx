import { Button, Icon, PoeticAppIcon, Toggle } from '@poetic/ui'
import { useState } from 'react'
import { entries, GROUPS } from './registry'

const WIDE_SLUGS = new Set([
  'rich-editor',
  'sortable-tree',
  'bar-chart',
  'heatmap',
  'settings-sidebar',
  'resizable',
  'top-bar',
  'stat-card',
  'toolbar',
])

const BLOCK_ARTWORKS: Record<string, string> = {
  'blocks-landing-preset': '/paintings/moret-bridge.jpg',
  'blocks-feature-carousel': '/paintings/warm-canyon.jpg',
  'blocks-interactive-stage': '/paintings/stormy-coast.jpg',
  'blocks-spotlight': '/paintings/poppy-meadow.jpg',
  'blocks-download-modal': '/paintings/moret-bridge.jpg',
  'blocks-compare-benchmarks': '/paintings/garden-blossoms.jpg',
}

const PRIMITIVE_GROUPS = GROUPS.filter((g) => g !== 'Blocks')

function ComponentGrid({
  compact,
  activeGroup,
}: {
  compact: boolean
  activeGroup: string
}) {
  const visibleGroups =
    activeGroup === 'All' ? PRIMITIVE_GROUPS : PRIMITIVE_GROUPS.filter((g) => g === activeGroup)

  return (
    <div className="space-y-16">
      {visibleGroups.map((group) => {
        const items = entries.filter((e) => e.meta.group === group)
        if (!items.length) return null
        return (
          <section key={group} className="space-y-5">
            <div className="flex items-baseline justify-between gap-4 border-b border-border pb-3">
              <div className="flex items-center gap-2.5">
                <h3 className="poetic-heading text-[18px] text-ink">{group}</h3>
                <span className="poetic-data rounded-full bg-well px-2 py-0.5 text-[11px] text-ink-subtle">
                  {items.length}
                </span>
              </div>
            </div>

            <div className={compact ? 'grid gap-4' : 'grid gap-4 lg:grid-cols-2'}>
              {items.map(({ slug, meta, examples }) => {
                const First = examples[0]?.Component
                const isWide = !compact && WIDE_SLUGS.has(slug)
                return (
                  <article
                    key={slug}
                    className={`flex min-w-0 flex-col overflow-hidden rounded-[18px] border border-border bg-surface ${
                      isWide ? 'lg:col-span-2' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 border-b border-border bg-surface-subtle/60 px-4 py-2.5">
                      <a
                        href={`#/${slug}`}
                        className="truncate text-[13px] font-medium tracking-[-0.01em] text-ink underline-offset-4 hover:underline"
                      >
                        {meta.title}
                      </a>
                      <a
                        href={`#/${slug}`}
                        className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-ink-subtle transition-colors hover:text-ink"
                      >
                        <span>
                          {examples.length} {examples.length === 1 ? 'demo' : 'demos'}
                        </span>
                        <Icon name="forward-chevron" size={11} />
                      </a>
                    </div>
                    <div className="relative flex min-h-44 flex-1 items-center justify-center overflow-hidden bg-surface p-5">
                      {First && <First />}
                    </div>
                  </article>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}

export function Overview() {
  const [split, setSplit] = useState(false)
  const [activeGroup, setActiveGroup] = useState<string>('All')

  const blockEntries = entries.filter((e) => e.meta.group === 'Blocks')
  const landingPreset = blockEntries.find((e) => e.slug === 'blocks-landing-preset')
  const individualBlocks = blockEntries.filter((e) => e.slug !== 'blocks-landing-preset')
  const primitiveCount = entries.length - blockEntries.length

  return (
    <div className="mx-auto max-w-[1200px] space-y-24">
      <section className="poetic-stage-enter space-y-8 pt-4">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
          <span className="poetic-kicker">
            <PoeticAppIcon className="h-3.5 w-3.5" />
            Poetic UI · Design System &amp; Premade Blocks
          </span>
          <h1 className="poetic-display text-4xl text-ink sm:text-6xl">
            Quiet primitives, gallery-grade blocks.
          </h1>
          <p className="max-w-lg text-[15.5px] leading-relaxed text-ink-muted">
            Paper &amp; Ink stationery components on <code className="font-mono text-[13.5px]">@ui-sdk/react</code>,
            paired with 10 mix-and-match editorial landing blocks you can drop into any project.
          </p>
          <div className="mt-1 flex flex-wrap items-center justify-center gap-2.5">
            <Button
              variant="primary"
              size="lg"
              className="rounded-full px-5"
              onClick={() => {
                window.location.hash = '#/blocks-landing-preset'
              }}
            >
              Open full landing preset
            </Button>
            <Button
              variant="pill"
              size="lg"
              className="px-5"
              onClick={() => {
                document.getElementById('components-gallery')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Browse {primitiveCount} primitives
            </Button>
          </div>
        </div>
      </section>

      {blockEntries.length > 0 && (
        <section id="blocks-gallery" className="space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
            <div className="space-y-2">
              <span className="poetic-kicker">@poetic/ui/blocks</span>
              <h2 className="poetic-editorial text-2xl text-ink sm:text-[32px]">
                Premade editorial blocks.
              </h2>
              <p className="max-w-xl text-[14.5px] text-ink-muted">
                Every layout from navigation and hero to feature carousels, interactive stages, spotlights, benchmarks, and download modals. Click any block to inspect it full-width.
              </p>
            </div>
          </div>

          {landingPreset && (
            <a
              href={`#/${landingPreset.slug}`}
              className="group relative block overflow-hidden rounded-[24px] border border-border bg-well transition-colors hover:border-border-strong"
            >
              <div className="grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-12">
                <div className="space-y-3 lg:col-span-5">
                  <span className="poetic-kicker bg-surface">Full Preset · 10 Blocks</span>
                  <h3 className="poetic-editorial text-2xl text-ink sm:text-[28px]">
                    {landingPreset.meta.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-ink-muted">
                    {landingPreset.meta.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 pt-1 text-[13.5px] font-medium text-ink">
                    <span>Launch live full-page preset</span>
                    <Icon
                      name="forward-chevron"
                      size={14}
                      className="transition-transform duration-200 ease-(--poetic-ease) group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
                <div className="relative h-56 overflow-hidden rounded-[18px] border border-border sm:h-64 lg:col-span-7">
                  <img
                    src={BLOCK_ARTWORKS[landingPreset.slug]}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-500 ease-(--poetic-ease) group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />
                  <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-full bg-white/92 px-4 py-2 text-[12.5px] font-medium text-[#141413] backdrop-blur-md">
                    <span>SiteNav · FramedHero · Carousel · Stage · Spotlight · Benchmarks · Modal</span>
                    <Icon name="forward-chevron" size={13} />
                  </div>
                </div>
              </div>
            </a>
          )}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {individualBlocks.map(({ slug, meta, examples }) => (
              <a
                key={slug}
                href={`#/${slug}`}
                className="group flex flex-col overflow-hidden rounded-[20px] border border-border bg-surface transition-colors hover:border-border-strong"
              >
                <div className="relative h-40 overflow-hidden bg-well">
                  {BLOCK_ARTWORKS[slug] && (
                    <img
                      src={BLOCK_ARTWORKS[slug]}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-(--poetic-ease) group-hover:scale-[1.03]"
                    />
                  )}
                  <div className="absolute top-3 left-3 rounded-full bg-white/92 px-2.5 py-1 text-[11.5px] font-medium text-[#141413] backdrop-blur-md">
                    {examples.length} {examples.length === 1 ? 'preset' : 'presets'}
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-2 p-4">
                  <div className="space-y-1">
                    <h3 className="text-[14.5px] font-semibold tracking-[-0.015em] text-ink">
                      {meta.title}
                    </h3>
                    <p className="text-[13px] leading-relaxed text-ink-muted">{meta.description}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 pt-2 text-[12.5px] font-medium text-ink-muted transition-colors group-hover:text-ink">
                    <span>Inspect block</span>
                    <Icon
                      name="forward-chevron"
                      size={12}
                      className="transition-transform duration-200 ease-(--poetic-ease) group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      <section id="components-gallery" className="space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
          <div className="space-y-2">
            <span className="poetic-kicker">Core primitives</span>
            <h2 className="poetic-editorial text-2xl text-ink sm:text-[32px]">
              Every component, in Paper and Ink.
            </h2>
          </div>
          <Toggle pressed={split} onPressedChange={setSplit}>
            Split Paper / Ink
          </Toggle>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {['All', ...PRIMITIVE_GROUPS].map((group) => {
            const active = activeGroup === group
            return (
              <button
                key={group}
                type="button"
                onClick={() => setActiveGroup(group)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                  active
                    ? 'bg-primary text-primary-fg'
                    : 'bg-well text-ink-muted hover:bg-well-focus hover:text-ink'
                }`}
              >
                {group}
              </button>
            )
          })}
        </div>

        {split ? (
          <div className="grid gap-6 xl:grid-cols-2">
            {(['paper', 'ink'] as const).map((t) => (
              <div
                key={t}
                data-theme={t}
                className="rounded-[22px] border border-border bg-canvas p-6 text-ink"
              >
                <ComponentGrid compact activeGroup={activeGroup} />
              </div>
            ))}
          </div>
        ) : (
          <ComponentGrid compact={false} activeGroup={activeGroup} />
        )}
      </section>
    </div>
  )
}
