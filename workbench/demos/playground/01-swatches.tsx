const HUES = ['clay', 'vermilion', 'moss', 'ochre'] as const
const STEPS = ['shade', 'base', 'light'] as const

export default function Swatches() {
  return (
    <div className="grid w-full grid-cols-4 gap-3">
      {HUES.map((hue) => (
        <div key={hue} className="flex flex-col gap-1.5">
          <div className="flex h-20 overflow-hidden rounded-lg shadow-card">
            {STEPS.map((step) => (
              <div key={step} className="flex-1" style={{ background: `var(--poetic-play-${hue}-${step})` }} title={`--poetic-play-${hue}-${step}`} />
            ))}
          </div>
          <span className="font-mono text-[10px] text-ink-subtle">play-{hue}</span>
        </div>
      ))}
    </div>
  )
}
