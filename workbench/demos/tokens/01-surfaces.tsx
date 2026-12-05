import { useState } from 'react'

const SWATCHES = [
  { name: 'Canvas', token: '--poetic-canvas', bg: 'bg-canvas' },
  { name: 'Surface', token: '--poetic-surface', bg: 'bg-surface' },
  { name: 'Raised', token: '--poetic-surface-raised', bg: 'bg-surface-raised' },
  { name: 'Well', token: '--poetic-well', bg: 'bg-well' },
  { name: 'Primary', token: '--poetic-primary-bg', bg: 'bg-primary', invert: true },
  { name: 'Accent', token: '--poetic-accent', bg: 'bg-accent', invert: true },
]

export default function Surfaces() {
  const [copied, setCopied] = useState<string | null>(null)

  async function copy(token: string) {
    await navigator.clipboard.writeText(`var(${token})`)
    setCopied(token)
    setTimeout(() => setCopied(null), 1200)
  }

  return (
    <div className="grid w-full grid-cols-3 gap-2 sm:grid-cols-6">
      {SWATCHES.map((swatch) => (
        <button
          key={swatch.token}
          type="button"
          aria-label={`Copy var(${swatch.token})`}
          onClick={() => copy(swatch.token)}
          className="group cursor-pointer text-left"
        >
          <div
            className={`flex h-12 items-end justify-between rounded-lg border border-transparent p-2 shadow-card transition-[box-shadow,scale] duration-150 ease-out group-hover:shadow-card-hover group-active:scale-(--poetic-press-scale) motion-reduce:group-active:scale-100 ${swatch.bg}`}
          >
            <span className={`font-mono text-[10px] ${swatch.invert ? 'text-primary-fg/85' : 'text-ink-subtle'}`}>
              {copied === swatch.token ? 'Copied' : swatch.name}
            </span>
            <span className={`h-1.5 w-1.5 rounded-full ${swatch.invert ? 'bg-primary-fg/80' : 'bg-ink/35'}`} />
          </div>
        </button>
      ))}
    </div>
  )
}
